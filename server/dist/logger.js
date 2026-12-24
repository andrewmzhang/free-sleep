import fs from 'fs';
import path from 'path';
import winston from 'winston';
import moment from 'moment-timezone';
import { format as utilFormat } from 'node:util';
const LOG_LEVELS = ['debug', 'info', 'warn', 'error'];
const DEFAULT_LOG_LEVEL = 'warn';
const DEFAULT_LOG_TIMEZONE = 'America/Chicago';
const isLogLevel = (value) => LOG_LEVELS.includes(value);
// Reads LOG_LEVEL (debug, info, warn, error). Falls back to the default when it is unset or not a known level.
function resolveLogLevel() {
    const requested = (process.env.LOG_LEVEL || '').trim().toLowerCase();
    if (!requested)
        return DEFAULT_LOG_LEVEL;
    if (isLogLevel(requested))
        return requested;
    console.warn(`Unknown LOG_LEVEL '${process.env.LOG_LEVEL}', using '${DEFAULT_LOG_LEVEL}'. Valid levels: ${LOG_LEVELS.join(', ')}`);
    return DEFAULT_LOG_LEVEL;
}
// Reads LOG_TIMEZONE (an IANA name such as America/Chicago). Falls back to the default when it is unset or unknown.
function resolveLogTimeZone() {
    const requested = (process.env.LOG_TIMEZONE || '').trim();
    if (!requested)
        return DEFAULT_LOG_TIMEZONE;
    if (moment.tz.zone(requested))
        return requested;
    console.warn(`Unknown LOG_TIMEZONE '${requested}', using '${DEFAULT_LOG_TIMEZONE}'.`);
    return DEFAULT_LOG_TIMEZONE;
}
const LOG_TIMEZONE = resolveLogTimeZone();
// Adds a file transport under <DATA_FOLDER>/logs when that folder is writable. Otherwise logs go to the console only.
function createFileTransports() {
    const dataFolder = process.env.DATA_FOLDER || '/persistent/free-sleep-data/';
    const logDir = path.join(dataFolder, 'logs');
    const logFile = path.join(logDir, 'free-sleep.log');
    try {
        fs.mkdirSync(logDir, { recursive: true });
        // Confirm the folder is writable before handing it to winston.
        fs.accessSync(logDir, fs.constants.W_OK);
        return [new winston.transports.File({
                filename: logFile,
                maxsize: 7 * 1024 * 1024,
                maxFiles: 1,
                tailable: true,
            })];
    }
    catch (error) {
        const errorMessage = error instanceof Error
            ? error.message
            : typeof error === 'string'
                ? error
                : 'Unknown error';
        console.warn(`Logger cannot write to ${logDir}, and '${process.env.DATA_FOLDER}' file logging disabled: ${errorMessage}`);
        return [];
    }
}
// Renders each entry as: timestamp | level | file:line | message
const printLogLine = winston.format.printf(info => {
    const { timestamp, level, message, file, line } = info;
    return `${timestamp} | ${level.padStart(8)} | ${file || 'unknown'}:${line || '?'} | ${message}`;
});
const logger = winston.createLogger({
    level: resolveLogLevel(),
    format: winston.format.combine(winston.format.timestamp({
        // Zone abbreviation (CST/CDT for Chicago) comes from the zone itself, so DST is shown correctly.
        format: () => moment.tz(LOG_TIMEZONE).format('YYYY-MM-DD HH:mm:ss.SSS z'),
    }), printLogLine),
    transports: [
        new winston.transports.Console({
            format: winston.format.combine(winston.format.colorize(), printLogLine),
        }),
        ...createFileTransports(),
    ],
});
function getCaller() {
    const stack = new Error().stack?.split('\n') || [];
    const caller = stack[3] || '';
    const match = caller.match(/\((.+):(\d+):(\d+)\)/);
    if (!match) {
        return { file: 'unknown', line: '?' };
    }
    return {
        file: path.relative(process.cwd(), match[1]),
        line: match[2],
    };
}
// Renders a non-string log message as readable text.
function describe(value) {
    if (value instanceof Error)
        return value.stack || value.message;
    if (typeof value === 'object' && value !== null) {
        // JSON.stringify drops Error's non-enumerable message and stack, so copy them out explicitly.
        return JSON.stringify(value, (_key, v) => v instanceof Error ? { name: v.name, message: v.message, stack: v.stack } : v);
    }
    return String(value);
}
// Keeps winston's own method for each level so the wrapper below can delegate to it.
const original = {};
LOG_LEVELS.forEach(level => {
    original[level] = logger[level].bind(logger);
    // Adds the caller's file and line, and formats %s/%d placeholders before delegating to winston.
    logger[level] = ((message, ...args) => {
        const caller = getCaller();
        const extra = args.map(arg => {
            if (arg instanceof Error) {
                return arg.stack || arg.message;
            }
            if (typeof arg === 'object' && arg !== null) {
                return JSON.stringify(arg);
            }
            return String(arg);
        }).join(' ');
        // Non-string messages (Errors, plain objects) would otherwise print as "[object Object]".
        const text = typeof message === 'string' ? message : describe(message);
        // Support %s, %d, etc.
        const finalMessage = extra ? utilFormat(text, ...args) : text;
        original[level](finalMessage, caller);
    });
});
export default logger;
