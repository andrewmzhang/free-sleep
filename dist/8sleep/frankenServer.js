import { once } from 'events';
import { unlinkSync } from 'fs';
import { createServer } from 'net';
import { SequentialQueue } from './sequentialQueue.js';
import { MessageReadTimeoutError, MessageStream } from './messageStream.js';
import logger from '../logger.js';
import { loadDeviceStatus } from './loadDeviceStatus.js';
import config from '../config.js';
import { toPromise, wait } from './promises.js';
import _ from 'lodash';
const FRANKEN_CONNECTION_TIMEOUT_MS = 25_000;
const FRANKEN_CONNECTION_MAX_ATTEMPTS = 10;
const FRANKEN_RESPONSE_TIMEOUT_MS = 10_000;
class FrankenConnectionTimeoutError extends Error {
    constructor() {
        super('Timed out waiting for Franken hardware connection');
        this.name = 'FrankenConnectionTimeoutError';
    }
}
class FrankenConnectionFailedError extends Error {
    lastError;
    constructor(attempts, lastError) {
        super(`Unable to connect to Franken hardware after ${attempts} attempts`);
        this.lastError = lastError;
        this.name = 'FrankenConnectionFailedError';
    }
}
class FrankenAlreadyInitializedError extends Error {
    dacSockPath;
    constructor(dacSockPath) {
        super(`FrankenServer.init called more than once for socket path: ${dacSockPath}`);
        this.dacSockPath = dacSockPath;
        this.name = 'FrankenAlreadyInitializedError';
    }
}
export const FRANKEN_COMMANDS = {
    HELLO: '0',
    SET_TEMP: '1',
    SET_ALARM: '2',
    // RESET: '3',
    // FORCE_RESET: '4',
    ALARM_LEFT: '5',
    ALARM_RIGHT: '6',
    // FORMAT: '7',
    SET_SETTINGS: '8',
    LEFT_TEMP_DURATION: '9',
    RIGHT_TEMP_DURATION: '10',
    TEMP_LEVEL_LEFT: '11',
    TEMP_LEVEL_RIGHT: '12',
    PRIME: '13',
    DEVICE_STATUS: '14',
    ALARM_CLEAR: '16',
    // ALARM_SOLO: "17",
    // STOP_PRIME: "18",
};
export const INVERTED_FRANKEN_COMMANDS = _.invert(FRANKEN_COMMANDS);
/**
 * Client for a single Franken (dac.sock) hardware connection. Client will
 * write into and read out of the socket.
 *
 * Wraps one connected Unix socket and provides the protocol helpers for
 * talking to the Pod's hardware over the Franken interface.
 */
export class Franken {
    socket;
    messageStream;
    sequentialQueue;
    static responseDelayMs = 10;
    /**
     * Creates a Franken client bound to an already-connected socket.
     *
     * Prefer the {@link fromSocket} factory, which wires up the matching
     * {@link MessageStream} and {@link SequentialQueue} for the socket.
     *
     * @param socket - The connected Unix socket to the hardware.
     * @param messageStream - Stream that reads newline-delimited messages from the socket.
     * @param sequentialQueue - Queue that serializes request/response round trips.
     */
    constructor(socket, messageStream, sequentialQueue) {
        this.socket = socket;
        this.messageStream = messageStream;
        this.sequentialQueue = sequentialQueue;
    }
    /**
     * Builds a Franken client around a unix socket.
     *
     * @param socket - A connected Unix socket to the hardware.
     * @returns A new Franken client bound to the socket.
     */
    static fromSocket(socket) {
        // NOTE I think Franken should own the socket. If we request multiple Frankens with the same socket, we should return the same instance.
        const messageStream = new MessageStream(socket, Franken.separator);
        return new Franken(socket, messageStream, new SequentialQueue());
    }
    /**
     * Message terminator sent after each request and used by the
     * {@link MessageStream} to split incoming bytes into individual messages.
     */
    static separator = Buffer.from('\n\n');
    /**
     * Writes a raw message to the socket and returns the hardware's response.
     *
     * The message is appended with the {@link separator}, written, and then a
     * single response is read with a response timeout. If the read times out
     * the socket is considered stale and {@link close}d. Requests are
     * serialized through the sequential queue so callers do not have to worry
     * about interleaving.
     *
     * @param message - The full message payload to send (already formatted).
     * @returns The response text read from the socket.
     * @throws Re-throws the underlying error after closing the socket on
     *   `MessageReadTimeoutError`; any other error is thrown unchanged.
     */
    async sendMessage(message) {
        logger.debug(`Sending message to sock | message: ${message}`);
        let responseBytes;
        try {
            responseBytes = await this.sequentialQueue.exec(async () => {
                const requestBytes = Buffer.concat([Buffer.from(message), Franken.separator]);
                await this.write(requestBytes);
                const resp = await this.messageStream.readMessage(FRANKEN_RESPONSE_TIMEOUT_MS);
                if (Franken.responseDelayMs > 0) {
                    await wait(10);
                }
                return resp;
            });
        }
        catch (error) {
            if (error instanceof MessageReadTimeoutError) {
                logger.warn(`Timed out waiting for Franken response. Closing stale socket. message: ${message}`);
                this.close();
            }
            throw error;
        }
        const response = responseBytes.toString();
        logger.debug(`Message sent successfully to sock | message: ${message}`);
        return response;
    }
    tryStripNewlines(arg) {
        const containsNewline = arg.indexOf('\n') >= 0;
        if (!containsNewline)
            return arg;
        return arg.replace(/\n/gm, '');
    }
    /**
     * Invokes a named hardware function with an argument.
     *
     * Resolves the human-readable {@link FrankenCommand} to its numeric
     * code, strips newlines from the argument, and sends a framed
     * message
     *
     * @param command - The named command to dispatch. See {@link FRANKEN_COMMANDS}
     * @param arg - The argument payload for the command.
     */
    async callFunction(command, arg) {
        logger.debug(`Calling function | command: ${command} | arg: ${arg}`);
        const commandNumber = FRANKEN_COMMANDS[command];
        const cleanedArg = this.tryStripNewlines(arg);
        logger.debug(`commandNumber: ${commandNumber}`);
        logger.debug(`cleanedArg: ${cleanedArg}`);
        await this.sendMessage(`${commandNumber}\n${cleanedArg}`);
    }
    /**
     * Requests and parses the current device status from the hardware.
     *
     * Sends the `DEVICE_STATUS` command and parses the raw response into a
     * typed {@link DeviceStatus} object.
     *
     * @param getGestures - When true, also parse gesture data from the response.
     * @returns The parsed device status.
     */
    async getDeviceStatus(getGestures = false) {
        const response = await this.sendMessage(FRANKEN_COMMANDS.DEVICE_STATUS);
        return await loadDeviceStatus(response, getGestures);
    }
    /**
     * Destroys the underlying socket if it is still open.
     *
     * Safe to call multiple times; it is a no-op once the socket is already
     * destroyed.
     */
    close() {
        const socket = this.socket;
        if (!socket.destroyed)
            socket.destroy();
    }
    /**
     * Whether the underlying socket has been destroyed.
     */
    get isClosed() {
        return this.socket.destroyed;
    }
    /**
     * Writes raw bytes to the underlying socket.
     *
     * Promisifies the callback-based socket write.
     *
     * @param data - The bytes to write.
     */
    async write(data) {
        // @ts-ignore
        await toPromise(cb => this.socket.write(data, cb));
    }
}
function promiseWithTimeout(promise, onTimeout) {
    let timeout;
    return new Promise((resolve, reject) => {
        timeout = setTimeout(() => {
            reject(onTimeout());
        }, FRANKEN_CONNECTION_TIMEOUT_MS);
        promise
            .then(value => {
            if (timeout)
                clearTimeout(timeout);
            resolve(value);
        })
            .catch(error => {
            if (timeout)
                clearTimeout(timeout);
            reject(error);
        });
    });
}
const socketToFrankenServer = new Map();
/**
 * Listens on the dac.sock Unix socket and hands out one {@link Franken} per hardware connection.
 *
 * Holds at most one unclaimed connection. If the hardware connects while
 * nobody is waiting, older unclaimed sockets are destroyed and the newest is kept.
 */
export class FrankenServer {
    dacSockPath;
    /**
     * If a socket connects before a caller requests a Franken instance, it is queued in unclaimedSockets until
     * a Franken is created from it.
     */
    unclaimedSockets = [];
    /**
     * If a user requests a Franken instance before a socket connects, a promise is given to the caller and the
     * promise's resolve function is stored in socketWaiter
     */
    socketWaiter;
    openSockets = new Set();
    /**
     * Memoized connection attempt, so repeated calls share one Franken instead of each claiming the
     * socket. Cleared once the attempt fails or its socket closes, so the next caller reconnects.
     */
    frankenConnection;
    /** The socket the memoized Franken is built on, used to recognize its close. */
    connectedSocket;
    /**
     * Server instance for listening on dacSockPath. FrankenFirmware, running on the pod, will attempt to connect
     * to dacSockPath and will periodically retry if connection fails.
     */
    server;
    /** Resolves once the server is listening; rejects (and unregisters the path) if listening fails. */
    listening;
    /**
     * Removes any stale socket file, starts listening on dacSockPath, and registers this instance for that path.
     *
     * Listening is asynchronous, so the instance is not ready when the constructor returns. Callers
     * must await {@link listening} (done by {@link start}) before relying on it.
     *
     * @param dacSockPath - The Unix socket path to listen on.
     */
    constructor(dacSockPath) {
        this.dacSockPath = dacSockPath;
        logger.info(`Creating franken server around socket path: ${dacSockPath}`);
        // Remove any stale socket file left over from a previous run. Ignore the
        // case where it does not exist (ENOENT); re-throw any other error.
        try {
            unlinkSync(dacSockPath);
        }
        catch (err) {
            if (err?.code !== 'ENOENT')
                throw err;
        }
        this.server = createServer();
        this.server.on('error', (error) => logger.error({ error, message: 'server error' }));
        this.server.on('connection', (socket) => {
            logger.info(`FrankenServer has received a connection from socket path: ${dacSockPath}`);
            socket.on('error', (error) => logger.error({ error, message: 'Unix socket connection error' }));
            this.openSockets.add(socket);
            socket.on('close', () => this.openSockets.delete(socket));
            // Once server is connected to the Unix socket, resolve promises waiting for the socket, if any
            if (this.socketWaiter) {
                const resolve = this.socketWaiter;
                this.socketWaiter = undefined;
                resolve(socket);
                return;
            }
            // Destroy any unclaimed sockets and add the new one to the pending list
            while (this.unclaimedSockets.length > 0) {
                const stale = this.unclaimedSockets.shift();
                stale?.destroy();
            }
            this.unclaimedSockets.push(socket);
        });
        // Attach the listening waiter before calling listen() so the event cannot be missed.
        this.listening = once(this.server, 'listening').then(() => undefined, (error) => {
            socketToFrankenServer.delete(dacSockPath);
            throw error;
        });
        socketToFrankenServer.set(dacSockPath, this);
        this.server.listen(dacSockPath);
    }
    /**
     * Waits for the Pod's hardware to connect to this dac.sock and returns a Franken client for it.
     *
     * Calling this twice returns the same promise, so concurrent callers share one Franken instead of each
     * claiming the socket and building their own client from it. The memo is dropped once the attempt fails
     * or its socket closes, so the next caller reconnects.
     *
     * @returns The shared promise for the Franken bound to the socket the hardware connects with.
     * @throws FrankenConnectionFailedError if no connection arrives within the attempts.
     */
    waitForFrankenFirmwareConnection() {
        if (!this.frankenConnection) {
            this.frankenConnection = this.connectToFrankenFirmware().catch((error) => {
                // Don't memoize a failure; the monitor and status route retry after transient dropouts.
                this.frankenConnection = undefined;
                throw error;
            });
        }
        return this.frankenConnection;
    }
    /**
     * Remembers the socket behind the memoized Franken and drops that memo when the socket closes, so a
     * disconnected Franken is never handed out again.
     */
    rememberConnection(socket) {
        this.connectedSocket = socket;
        socket.once('close', () => {
            // Ignore the close of a superseded connection, so a newer one is not invalidated.
            if (this.connectedSocket !== socket)
                return;
            this.connectedSocket = undefined;
            this.frankenConnection = undefined;
        });
    }
    /**
     * Runs the connect loop behind {@link waitForFrankenFirmwareConnection}.
     *
     * Each attempt waits up to FRANKEN_CONNECTION_TIMEOUT_MS. A timeout closes the listener, because a
     * closed server cannot accept again, so the next attempt starts a fresh one. After
     * FRANKEN_CONNECTION_MAX_ATTEMPTS timeouts this throws FrankenConnectionFailedError.
     */
    async connectToFrankenFirmware() {
        return FrankenServer.connectWithRetries(this);
    }
    /**
     * Connect loop for {@link connectToFrankenFirmware}. Takes the owning instance as a parameter because a
     * timed-out attempt replaces the listener, and the memo must still be recorded on the owner.
     *
     * @param owner - The instance whose waitForFrankenFirmwareConnection() call started this attempt.
     */
    static async connectWithRetries(owner) {
        let server = owner;
        for (let attempt = 1; attempt <= FRANKEN_CONNECTION_MAX_ATTEMPTS; attempt++) {
            logger.debug(`Waiting for Franken hardware connection on ${owner.dacSockPath}... ` +
                `attempt ${attempt}/${FRANKEN_CONNECTION_MAX_ATTEMPTS}`);
            // If a socket connected before a caller requests a Franken instance, pop it from the queue and use below
            // Otherwise, use a promise that will be resolved when a socket connects.
            const socketPromise = server.unclaimedSockets.length > 0
                ? Promise.resolve(server.unclaimedSockets.shift())
                : new Promise((resolve) => {
                    server.socketWaiter = resolve;
                });
            try {
                // If socketPromise resolves before timeout, return Franken.fromSocket(socket).
                // Else retry
                const socket = await promiseWithTimeout(socketPromise, () => new FrankenConnectionTimeoutError());
                const franken = Franken.fromSocket(socket);
                owner.rememberConnection(socket);
                logger.debug('FrankenServer has constructed a Franken instance from socket connection');
                return franken;
            }
            catch (error) {
                // promiseWithTimeout only rejects with the timeout error, so it is the only failure here.
                logger.warn(`No Franken connection within ${FRANKEN_CONNECTION_TIMEOUT_MS / 1_000}s ` +
                    `(attempt ${attempt}/${FRANKEN_CONNECTION_MAX_ATTEMPTS}), restarting socket server`);
                await FrankenServer.disconnect(owner.dacSockPath);
                if (attempt === FRANKEN_CONNECTION_MAX_ATTEMPTS) {
                    logger.error(`Unable to connect to Franken after ${FRANKEN_CONNECTION_MAX_ATTEMPTS} attempts`);
                    throw new FrankenConnectionFailedError(FRANKEN_CONNECTION_MAX_ATTEMPTS, error);
                }
                // disconnect() unregistered the path, so a fresh server is safe to init here.
                server = await FrankenServer.init(owner.dacSockPath);
            }
        }
        throw new FrankenConnectionFailedError(FRANKEN_CONNECTION_MAX_ATTEMPTS, undefined);
    }
    /**
     * Initializes a FrankenServer listening on the given socket path.
     *
     * Not idempotent: a FrankenServer is created at most once per socket path, so a second
     * call is a wiring bug. Use {@link get} when an already-initialized server is wanted.
     *
     * @param dacSockPath - The Unix socket path to listen on; defaults to config.dacSockPath.
     * @returns A FrankenServer that is listening and ready to accept a hardware connection from FrankenFirmware.
     * @throws FrankenAlreadyInitializedError if a FrankenServer is already registered for dacSockPath.
     */
    static async init(dacSockPath = config.dacSockPath) {
        const existing = socketToFrankenServer.get(dacSockPath);
        if (existing) {
            const error = new FrankenAlreadyInitializedError(dacSockPath);
            logger.error(error.message);
            throw error;
        }
        const frankenServer = new FrankenServer(dacSockPath);
        await frankenServer.listening;
        return frankenServer;
    }
    /**
     * Returns the already-registered FrankenServer for the given socket path,
     * never creating a new one.
     *
     * @param dacSockPath - The Unix socket path to look up; defaults to config.dacSockPath.
     * @returns The registered FrankenServer, once it is listening.
     * @throws Error if no FrankenServer is registered for dacSockPath.
     */
    static async get(dacSockPath = config.dacSockPath) {
        const existing = socketToFrankenServer.get(dacSockPath);
        if (!existing) {
            throw new Error(`No existing FrankenServer registered for socket path: ${dacSockPath}`);
        }
        await existing.listening;
        return existing;
    }
    // Closes the Franken socket and socket server for one dac.sock path, or every connected path when none is given.
    static async disconnect(dacSockPath) {
        const sockPaths = dacSockPath ? [dacSockPath || config.dacSockPath] : [...socketToFrankenServer.keys()];
        await Promise.all(sockPaths.map(async (sockPath) => {
            const frankenServer = socketToFrankenServer.get(sockPath);
            if (!frankenServer)
                return;
            logger.info(`Shutting down Franken on ${sockPath}`);
            socketToFrankenServer.delete(sockPath);
            logger.debug('Closing FrankenServer socket...');
            frankenServer.socketWaiter = undefined;
            frankenServer.unclaimedSockets.splice(0).forEach(socket => socket.destroy());
            // server 'close' only fires after every connection ends, so destroy the open ones first
            frankenServer.openSockets.forEach(socket => socket.destroy());
            if (!frankenServer.server.listening)
                return;
            frankenServer.server.close();
            await once(frankenServer.server, 'close');
        }));
    }
}
