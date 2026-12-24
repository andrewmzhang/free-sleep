import express from 'express';
import path from 'path';
import fs from 'fs';
import logger from '../../logger.js';
import { getLogDir } from '../../paths.js';
const router = express.Router();
// LOG_DIRS (colon-separated) overrides the default directories. Read per request, so tests can set it after import.
function getLogDirs() {
    const override = process.env.LOG_DIRS?.split(path.delimiter).filter(Boolean);
    return override ?? [getLogDir(), '/var/log'];
}
// A bare file name only: no path separators, no leading dots, must end in .log.
const LOG_FILENAME_PATTERN = /^[A-Za-z0-9_][A-Za-z0-9._-]*\.log$/;
const TAIL_LINES = 1000;
const POLL_INTERVAL_MS = 1000;
const NEWLINE = 0x0a;
const { promises: fsPromises } = fs;
// Reads bytes [start, end) from a file.
async function readBytes(file, start, end) {
    const length = end - start;
    if (length <= 0)
        return Buffer.alloc(0);
    const handle = await fsPromises.open(file, 'r');
    try {
        const buffer = Buffer.alloc(length);
        const { bytesRead } = await handle.read(buffer, 0, length, start);
        return buffer.subarray(0, bytesRead);
    }
    finally {
        await handle.close();
    }
}
// Endpoint to list all log files as clickable links
router.get('/', async (req, res) => {
    try {
        const logFilesPerDir = await Promise.all(getLogDirs().map(async (dir) => {
            try {
                await fsPromises.access(dir, fs.constants.R_OK);
            }
            catch {
                return [];
            }
            let files;
            try {
                files = await fsPromises.readdir(dir);
            }
            catch (error) {
                logger.error(`Error reading logs from ${dir}:`, error);
                return [];
            }
            const fileStats = await Promise.all(files.map(async (file) => {
                if (!file.endsWith('log')) {
                    return null;
                }
                const fullPath = path.join(dir, file);
                try {
                    const stat = await fsPromises.lstat(fullPath);
                    if (!stat.isFile()) {
                        return null;
                    }
                    return { name: file, path: fullPath, mtime: stat.mtime.getTime() };
                }
                catch (error) {
                    logger.warn(`Skipping invalid file: ${fullPath}`);
                    return null;
                }
            }));
            return fileStats.filter((fileStat) => fileStat !== null);
        }));
        const allLogFiles = logFilesPerDir.flat().sort((a, b) => b.mtime - a.mtime);
        res.json({
            logs: allLogFiles.map(log => log.name),
        });
    }
    catch (error) {
        logger.error('Unexpected error while listing log files', error);
        res.status(500).json({ message: 'Unable to list log files' });
    }
});
// Streams the last TAIL_LINES lines, then only the lines appended afterwards.
router.get('/:filename', async (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    const filename = req.params.filename;
    // Reject anything that is not a plain log file name, so the value cannot escape the log directories.
    let logFilePath = null;
    if (LOG_FILENAME_PATTERN.test(filename)) {
        for (const dir of getLogDirs()) {
            const fullPath = path.join(dir, filename);
            try {
                await fsPromises.access(fullPath, fs.constants.R_OK);
                logFilePath = fullPath;
                break;
            }
            catch { /* empty */
            }
        }
    }
    if (!logFilePath) {
        res.write(`data: ${JSON.stringify({ message: 'Log file not found' })}\n\n`);
        return res.end();
    }
    const file = logFilePath;
    const sendMessage = (lines) => {
        res.write(`data: ${JSON.stringify({ message: lines.join('\n') })}\n\n`);
    };
    // Initial snapshot: the last complete lines in the file. `offset` is the byte position after the last newline sent.
    const initialStat = await fsPromises.stat(file);
    const initialData = await readBytes(file, 0, initialStat.size);
    const lastNewline = initialData.lastIndexOf(NEWLINE);
    const initialLines = lastNewline === -1
        ? []
        : initialData.subarray(0, lastNewline).toString('utf8').split('\n');
    sendMessage(initialLines.slice(-TAIL_LINES));
    let offset = lastNewline + 1;
    let inode = initialStat.ino;
    let reading = false;
    // Sends only the bytes appended since the last update. Rotation (new inode) or truncation (smaller file) restarts from the top.
    const pumpAppendedLines = async () => {
        if (reading)
            return;
        reading = true;
        try {
            const stat = await fsPromises.stat(file);
            if (stat.ino !== inode || stat.size < offset) {
                inode = stat.ino;
                offset = 0;
            }
            const chunk = await readBytes(file, offset, stat.size);
            const newline = chunk.lastIndexOf(NEWLINE);
            if (newline === -1)
                return; // Wait for a complete line before sending anything.
            offset += newline + 1;
            sendMessage(chunk.subarray(0, newline).toString('utf8').split('\n'));
        }
        catch (error) {
            // The file can be missing for a moment during rotation; the next poll retries.
            logger.debug(`Log stream skipped an update for ${file}: ${error}`);
        }
        finally {
            reading = false;
        }
    };
    const onChange = () => {
        void pumpAppendedLines();
    };
    // watchFile polls at the given interval, and unlike fs.watch it keeps working across rename-based rotation.
    fs.watchFile(file, { interval: POLL_INTERVAL_MS }, onChange);
    req.on('close', () => {
        fs.unwatchFile(file, onChange);
        res.end();
    });
});
export default router;
