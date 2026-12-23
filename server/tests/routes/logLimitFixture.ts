// Child-process fixture for tests/logger/routeLogLimit.test.ts.
// It lives under tests/routes/, so the logger treats these calls as route calls and applies the limits.
import logger from '../../src/logger.js';

const level = process.env.LOG_TEST_LEVEL as 'debug' | 'info' | 'warn' | 'error';
const count = Number(process.env.LOG_TEST_COUNT);
const sites = Number(process.env.LOG_TEST_SITES ?? '1');

// Each loop logs from its own line, so each one is a separate call site for the limiter.
for (let i = 1; i <= count; i++) logger[level](`site A entry ${i}`);
if (sites > 1) for (let i = 1; i <= count; i++) logger[level](`site B entry ${i}`);
