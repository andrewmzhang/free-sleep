import fs from 'fs';
import path from 'path';
import winston from 'winston';
import moment from 'moment-timezone';
import { format as utilFormat } from 'node:util';
import { fileURLToPath } from 'node:url';
import { getLogDir } from './paths.js';

const LOG_LEVELS = ['debug', 'info', 'warn', 'error'] as const;
type LogLevel = (typeof LOG_LEVELS)[number];
const DEFAULT_LOG_LEVEL: LogLevel = 'warn';
// Fallback zone when LOG_TIMEZONE_DEFAULT is unset or empty.
const FALLBACK_LOG_TIMEZONE = 'UTC';

// Reads LOG_TIMEZONE_DEFAULT. Falls back to UTC when unset or empty.
function resolveDefaultLogTimeZone(): string {
  const requested = (process.env.LOG_TIMEZONE_DEFAULT || '').trim();
  if (!requested) return FALLBACK_LOG_TIMEZONE;
  if (moment.tz.zone(requested)) return requested;
  console.warn(`Unknown LOG_TIMEZONE_DEFAULT '${requested}', using '${FALLBACK_LOG_TIMEZONE}'.`);
  return FALLBACK_LOG_TIMEZONE;
}

const DEFAULT_LOG_TIMEZONE = resolveDefaultLogTimeZone();

const isLogLevel = (value: string): value is LogLevel => (LOG_LEVELS as readonly string[]).includes(value);

// Reads LOG_LEVEL (debug, info, warn, error). Falls back to the default when it is unset or not a known level.
function resolveLogLevel(): LogLevel {
  const requested = (process.env.LOG_LEVEL || '').trim().toLowerCase();
  if (!requested) return DEFAULT_LOG_LEVEL;
  if (isLogLevel(requested)) return requested;
  console.warn(`Unknown LOG_LEVEL '${process.env.LOG_LEVEL}', using '${DEFAULT_LOG_LEVEL}'. Valid levels: ${LOG_LEVELS.join(', ')}`);
  return DEFAULT_LOG_LEVEL;
}

// Reads LOG_TIMEZONE (an IANA name such as America/Chicago). Falls back to LOG_TIMEZONE_DEFAULT, then UTC, when it is unset or unknown.
function resolveLogTimeZone(): string {
  const requested = (process.env.LOG_TIMEZONE || '').trim();
  if (!requested) return DEFAULT_LOG_TIMEZONE;
  if (moment.tz.zone(requested)) return requested;
  console.warn(`Unknown LOG_TIMEZONE '${requested}', using '${DEFAULT_LOG_TIMEZONE}'.`);
  return DEFAULT_LOG_TIMEZONE;
}

const LOG_TIMEZONE = resolveLogTimeZone();

// Adds a file transport under <DATA_FOLDER>/logs when that folder is writable. Otherwise logs go to the console only.
function createFileTransports(): winston.transport[] {
  const logDir = getLogDir();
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
  } catch (error) {
    const errorMessage =
        error instanceof Error
          ? error.message
          : typeof error === 'string'
            ? error
            : 'Unknown error';
    console.warn(`Logger cannot write to ${logDir}, file logging disabled: ${errorMessage}`);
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
  format: winston.format.combine(
    winston.format.timestamp({
      // Zone abbreviation (CST/CDT for Chicago) comes from the zone itself, so DST is shown correctly.
      format: () => moment.tz(LOG_TIMEZONE).format('YYYY-MM-DD HH:mm:ss.SSS z'),
    }),
    printLogLine
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(winston.format.colorize(), printLogLine),
    }),
    ...createFileTransports(),
  ],
});

const SELF_FILE = fileURLToPath(import.meta.url);

export type FrameLocation = { file: string; line: string };

// Parses one stack line, such as "at fn (/path/file.ts:12:3)" or "at /path/file.ts:12:3".
export function parseFrameLocation(frame: string): FrameLocation | undefined {
  const match = frame.trim().replace(/^at\s+/, '').match(/(?:\(|^)([^()]+?):(\d+):\d+\)?$/);
  if (!match) return undefined;
  return { file: match[1].replace(/^file:\/\//, ''), line: match[2] };
}

// Returns the first stack frame that is not this module. Does not assume a fixed depth, so wrapper changes do not break it.
export function findCallerFrame(stack: string, selfFile: string = SELF_FILE): FrameLocation | undefined {
  for (const frame of stack.split('\n').slice(1)) {
    const location = parseFrameLocation(frame);
    if (location && location.file !== selfFile) return location;
  }
  return undefined;
}

function getCaller(): FrameLocation {
  const frame = findCallerFrame(new Error().stack ?? '');
  if (!frame) {
    return { file: 'unknown', line: '?' };
  }
  return { file: path.relative(process.cwd(), frame.file), line: frame.line };
}

// Renders a non-string log message as readable text.
function describe(value: unknown): string {
  if (value instanceof Error) return value.stack || value.message;
  if (typeof value === 'object' && value !== null) {
    // JSON.stringify drops Error's non-enumerable message and stack, so copy them out explicitly.
    return JSON.stringify(value, (_key: string, v: unknown) =>
      v instanceof Error ? { name: v.name, message: v.message, stack: v.stack } : v);
  }
  return String(value);
}

// Keeps winston's own method for each level so the wrapper below can delegate to it.
const original = {} as Record<LogLevel, winston.LeveledLogMethod>;

LOG_LEVELS.forEach(level => {
  original[level] = logger[level].bind(logger);

  // Adds the caller's file and line, and formats %s/%d placeholders before delegating to winston.
  logger[level] = ((message: unknown, ...args: unknown[]) => {
    const caller = getCaller();

    // Non-string messages (Errors, plain objects) would otherwise print as "[object Object]".
    const text = typeof message === 'string' ? message : describe(message);

    // With extra arguments, format them in (%s, %d, and trailing values). Otherwise log the text as is.
    const finalMessage = args.length > 0 ? utilFormat(text, ...args) : text;
    original[level](finalMessage, caller);
  }) as winston.LeveledLogMethod;
});

export default logger;
