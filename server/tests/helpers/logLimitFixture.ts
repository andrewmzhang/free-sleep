// Child-process fixture for tests/logger/routeLogLimit.test.ts.
// It lives outside tests/routes/, so the logger does not treat these calls as route calls and never limits them.
import logger from '../../src/logger.js';

const level = process.env.LOG_TEST_LEVEL as 'debug' | 'info' | 'warn' | 'error';
const count = Number(process.env.LOG_TEST_COUNT);

for (let i = 1; i <= count; i++) logger[level](`site A entry ${i}`);
