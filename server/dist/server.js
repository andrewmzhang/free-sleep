import express from 'express';
import schedule from 'node-schedule';
import logger from './logger.js';
import { FrankenServer } from './8sleep/frankenServer.js';
import { FrankenMonitor } from './8sleep/frankenMonitor.js';
import { startJobScheduler, stopJobScheduler } from './jobs/jobScheduler.js';
// Setup code
import setupMiddleware from './setup/middleware.js';
import registerRoutes from './setup/routes.js';
import config from './config.js';
import serverStatus from './serverStatus.js';
import { prisma } from './db/prisma.js';
import { loadWifiSignalStrength } from './8sleep/wifiSignalStrength.js';
import { initMemoryDB } from './db/memoryDB.js';
import { initSettingsDB } from './db/settings.js';
import { initSchedulesDB } from './db/schedules.js';
import { initServicesDB } from './db/services.js';
import { initTrimixBase } from './8sleep/trimixBaseControl.js';
const port = 3000;
const app = express();
let server;
let frankenMonitor;
let wifiSignalTimer;
let shuttingDown = false;
async function disconnectPrisma() {
    try {
        logger.debug('Flushing SQLite');
        // Flush WAL into main DB and truncate WAL file (no-op if not in WAL mode)
        await prisma.$queryRawUnsafe('PRAGMA wal_checkpoint(TRUNCATE)');
        logger.debug('Flushed SQLite');
    }
    catch (error) {
        logger.error('Error flushing SQLite');
        const message = error instanceof Error ? error.message : String(error);
        logger.error(message);
    }
    try {
        logger.debug('Disconnecting Prisma');
        await prisma.$disconnect();
        logger.debug('Disconnected Prisma');
    }
    catch (error) {
        logger.error('Error disconnecting from Prisma');
        const message = error instanceof Error ? error.message : String(error);
        logger.error(message);
    }
}
// Graceful Shutdown Function. exitCode is 0 for a requested stop and 1 for a crash.
async function gracefulShutdown(signal, exitCode = 0) {
    if (shuttingDown) {
        logger.debug(`Received ${signal} while already shutting down; ignoring.`);
        return;
    }
    shuttingDown = true;
    logger.debug(`\nReceived ${signal}. Initiating graceful shutdown...`);
    // Force exit if the steps below hang. unref() stops this timer from keeping the process alive by itself.
    const forceExitTimer = setTimeout(() => {
        logger.error('Forced shutdown: could not close connections in time.');
        process.exit(1);
    }, 15_000);
    forceExitTimer.unref();
    clearInterval(wifiSignalTimer);
    try {
        logger.debug('Stopping node-schedule');
        await schedule.gracefulShutdown();
        await stopJobScheduler();
    }
    catch (err) {
        logger.error(`Error stopping schedulers: ${err}`);
    }
    await disconnectPrisma();
    try {
        if (server) {
            // Stop accepting new connections
            server.close(() => {
                logger.debug('Closed out remaining HTTP connections.');
            });
        }
        if (!config.remoteDevMode) {
            frankenMonitor?.stop();
            await FrankenServer.disconnect();
            logger.debug('Successfully closed Franken components.');
        }
    }
    catch (err) {
        logger.error(`Error during shutdown: ${err}`);
    }
    clearTimeout(forceExitTimer);
    logger.debug('Exiting now...');
    process.exit(exitCode);
}
// Registered at module load, so the handlers also cover startup failures.
process.on('SIGTERM', () => void gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => void gracefulShutdown('SIGINT'));
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    logger.error(err);
    void gracefulShutdown('uncaughtException', 1);
});
process.on('unhandledRejection', (reason, promise) => {
    logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
    void gracefulShutdown('unhandledRejection', 1);
});
// Initialize Franken on server startup
async function initFranken() {
    logger.info('Initializing Franken on startup...');
    serverStatus.status.franken.status = 'started';
    // Force creation of the Franken and FrankenServer so it’s ready before we listen
    await FrankenServer.init();
    serverStatus.status.franken.status = 'healthy';
    logger.info('Franken has been initialized successfully.');
}
const initFrankenMonitor = () => {
    logger.info('Starting franken monitor...');
    serverStatus.status.frankenMonitor.status = 'started';
    frankenMonitor = new FrankenMonitor();
    void frankenMonitor.start();
    logger.info('Frank monitor started!');
};
// Main startup function
async function startServer() {
    // Data and lowdb folders must exist before any DB file is read or written
    config.ensureDataFolders();
    // In-memory state must be ready before routes and jobs can read it
    await initMemoryDB();
    // Settings must be loaded before routes and jobs read them
    await initSettingsDB();
    await initSchedulesDB();
    await initServicesDB();
    // Base control reads memoryDB when it starts, so it must come after initMemoryDB.
    if (config.initBase)
        initTrimixBase();
    setupMiddleware(app);
    registerRoutes(app);
    startJobScheduler();
    // Listen on desired port
    server = app.listen(port, () => {
        logger.debug(`Server running on http://localhost:${port}`);
    });
    serverStatus.status.express.status = 'healthy';
    serverStatus.status.logger.status = 'healthy';
    // Initialize Franken once before listening
    if (!config.remoteDevMode) {
        void initFranken()
            .then(() => {
            initFrankenMonitor();
        })
            .catch(error => {
            serverStatus.status.franken.status = 'failed';
            serverStatus.status.franken.message = error instanceof Error ? error.message : String(error);
            logger.error(error);
        });
    }
    void loadWifiSignalStrength();
    wifiSignalTimer = setInterval(() => void loadWifiSignalStrength(), 10_000);
}
// Actually start the server
startServer().catch((err) => {
    logger.error('Failed to start server:', err);
    process.exit(1);
});
