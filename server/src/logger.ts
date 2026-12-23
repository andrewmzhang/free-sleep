import fs from 'fs';
import path from 'path';
import winston from 'winston';
import moment from 'moment';
import { format as utilFormat } from 'node:util';

const LOG_LEVELS = ['debug', 'info', 'warn', 'error'] as const;
type LogLevel = (typeof LOG_LEVELS)[number];
const DEFAULT_LOG_LEVEL: LogLevel = 'warn';

const isLogLevel = (value: string): value is LogLevel => (LOG_LEVELS as readonly string[]).includes(value);

// Reads LOG_LEVEL (debug, info, warn, error). Falls back to the default when it is unset or not a known level.
function resolveLogLevel(): LogLevel {
  const requested = (process.env.LOG_LEVEL || '').trim().toLowerCase();
  if (!requested) return DEFAULT_LOG_LEVEL;
  if (isLogLevel(requested)) return requested;
  console.warn(`Unknown LOG_LEVEL '${process.env.LOG_LEVEL}', using '${DEFAULT_LOG_LEVEL}'. Valid levels: ${LOG_LEVELS.join(', ')}`);
  return DEFAULT_LOG_LEVEL;
}


// Each route call site stops logging a level after its limit, so a repeating failure cannot flood the log.
// Override a level with ROUTE_LOG_LIMIT_<LEVEL>, e.g. ROUTE_LOG_LIMIT_ERROR=10. Use -1 for unlimited.
// Other values must be positive whole numbers.
const DEFAULT_ROUTE_LOG_LIMIT = 5;

// Reads ROUTE_LOG_LIMIT_<LEVEL>. Falls back to the default when it is unset or invalid.
function resolveRouteLogLimit(level: LogLevel): number {
  const envName = `ROUTE_LOG_LIMIT_${level.toUpperCase()}`;
  const raw = (process.env[envName] || '').trim();
  if (!raw) return DEFAULT_ROUTE_LOG_LIMIT;
  const value = Number(raw);
  if (value === -1) return Infinity;
  if (Number.isInteger(value) && value > 0) return value;
  console.warn(`Invalid ${envName} '${raw}', using '${DEFAULT_ROUTE_LOG_LIMIT}'. Expected a positive whole number or -1 for unlimited.`);
  return DEFAULT_ROUTE_LOG_LIMIT;
}

const ROUTE_LOG_LIMITS: Record<LogLevel, number> = Object.fromEntries(
  LOG_LEVELS.map(level => [level, resolveRouteLogLimit(level)])
) as Record<LogLevel, number>;

// Adds a file transport under <DATA_FOLDER>/logs when that folder is writable. Otherwise logs go to the console only.
function createFileTransports(): winston.transport[] {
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
  } catch (error) {
    const errorMessage =
        error instanceof Error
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
  format: winston.format.combine(
    winston.format.timestamp({
      format: () => moment.utc().format('YYYY-MM-DD HH:mm:ss.SSS [UTC]'),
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
function describe(value: unknown): string {
  if (value instanceof Error) return value.stack || value.message;
  if (typeof value === 'object' && value !== null) {
    // JSON.stringify drops Error's non-enumerable message and stack, so copy them out explicitly.
    return JSON.stringify(value, (_key, v) =>
      v instanceof Error ? { name: v.name, message: v.message, stack: v.stack } : v);
  }
  return String(value);
}

// Keeps winston's own method for each level so the wrapper below can delegate to it.
const original = {} as Record<LogLevel, winston.LeveledLogMethod>;

// Per-call-site counts of route log entries, keyed by level, file and line.
const routeLogCounts = new Map<string, number>();

// True when the caller lives under a 'routes' folder, e.g. src/routes/settings/settings.ts.
function isRouteCaller(file: string): boolean {
  return path.normalize(file).split(path.sep).includes('routes');
}

LOG_LEVELS.forEach(level => {
  original[level] = logger[level].bind(logger);

  // Adds the caller's file and line, and formats %s/%d placeholders before delegating to winston.
  logger[level] = ((message: unknown, ...args: unknown[]) => {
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

    // Route entries are capped per call site and level. On the last allowed entry, a warning says further ones are suppressed.
    if (isRouteCaller(caller.file)) {
      const limit = ROUTE_LOG_LIMITS[level];
      const key = `${level}:${caller.file}:${caller.line}`;
      const count = (routeLogCounts.get(key) ?? 0) + 1;
      routeLogCounts.set(key, count);

      if (count > limit) return;

      original[level](finalMessage, caller);
      if (count === limit) {
        original.warn(
          `${caller.file}:${caller.line} has logged ${limit} ${level} entries. Further ${level} entries from this line will not be logged.`,
          caller
        );
      }
      return;
    }

    original[level](finalMessage, caller);
  }) as winston.LeveledLogMethod;
});

export default logger;
