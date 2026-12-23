// Tests the per-call-site log limits in src/logger.ts (ROUTE_LOG_LIMIT_<LEVEL>).
// The logger reads its limits once at import, so each case runs a fixture in a fresh child process.
import { strict as assert } from 'node:assert';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const serverRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
// eslint-disable-next-line no-control-regex -- matches the colour codes winston adds to console output
const ANSI = /\x1b\[[0-9;]*m/g;
const LIMIT_ENV_PREFIX = 'ROUTE_LOG_LIMIT_';

type RunOptions = {
  fixture: 'routes' | 'helpers';
  level: 'debug' | 'info' | 'warn' | 'error';
  count: number;
  sites?: number;
  env?: Record<string, string>;
};

type RunResult = {
  siteA: string[];
  siteB: string[];
  notices: string[];
  invalidWarnings: string[];
};

const tempDirs: string[] = [];

afterEach(() => {
  while (tempDirs.length) rmSync(tempDirs.pop()!, {recursive: true, force: true});
});

function runFixture(options: RunOptions): Promise<RunResult> {
  const dataFolder = mkdtempSync(path.join(tmpdir(), 'route-log-limit-'));
  tempDirs.push(dataFolder);

  // Drop inherited limit settings so each case only sees what it sets.
  const env: NodeJS.ProcessEnv = Object.fromEntries(
      Object.entries(process.env).filter(([key]) => !key.startsWith(LIMIT_ENV_PREFIX))
  );
  Object.assign(env, {
    LOG_LEVEL: 'debug',
    DATA_FOLDER: dataFolder,
    LOG_TEST_LEVEL: options.level,
    LOG_TEST_COUNT: String(options.count),
    LOG_TEST_SITES: String(options.sites ?? 1),
  }, options.env);

  const fixture = path.join(serverRoot, 'tests', options.fixture, 'logLimitFixture.ts');

  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['--import', 'tsx', fixture], {cwd: serverRoot, env});
    let output = '';
    child.stdout.on('data', chunk => {
      output += chunk;
    });
    child.stderr.on('data', chunk => {
      output += chunk;
    });
    child.on('error', reject);
    child.on('exit', code => {
      if (code !== 0) {
        reject(new Error(`fixture exited with ${code}:\n${output}`));
        return;
      }
      const lines = output.replace(ANSI, '').split('\n');
      resolve({
        siteA: lines.filter(line => /site A entry \d+/.test(line)),
        siteB: lines.filter(line => /site B entry \d+/.test(line)),
        notices: lines.filter(line => line.includes('Further')),
        invalidWarnings: lines.filter(line => line.includes(`Invalid ${LIMIT_ENV_PREFIX}`)),
      });
    });
  });
}

describe('Route log limits', function () {
  this.timeout(60_000);

  it('defaults to 5 entries per call site and then posts a notice', async () => {
    const result = await runFixture({fixture: 'routes', level: 'error', count: 7});

    assert.equal(result.siteA.length, 5);
    assert.match(result.siteA[4], /site A entry 5$/);
    assert.equal(result.notices.length, 1);
    assert.match(result.notices[0], /has logged 5 error entries/);
  });

  it('applies a custom limit from ROUTE_LOG_LIMIT_<LEVEL>', async () => {
    const result = await runFixture({
      fixture: 'routes',
      level: 'error',
      count: 7,
      env: {ROUTE_LOG_LIMIT_ERROR: '2'},
    });

    assert.equal(result.siteA.length, 2);
    assert.equal(result.notices.length, 1);
    assert.match(result.notices[0], /has logged 2 error entries/);
  });

  it('logs every entry with ROUTE_LOG_LIMIT_<LEVEL>=-1 and posts no notice', async () => {
    const result = await runFixture({
      fixture: 'routes',
      level: 'error',
      count: 7,
      env: {ROUTE_LOG_LIMIT_ERROR: '-1'},
    });

    assert.equal(result.siteA.length, 7);
    assert.equal(result.notices.length, 0);
  });

  it('applies limits to every level, not just errors', async () => {
    const levels = ['debug', 'info', 'warn'] as const;
    for (const level of levels) {
      const envName = `${LIMIT_ENV_PREFIX}${level.toUpperCase()}`;
      const result = await runFixture({
        fixture: 'routes',
        level,
        count: 4,
        env: {[envName]: '2'},
      });

      assert.equal(result.siteA.length, 2, `${level} should be limited to 2`);
      assert.equal(result.notices.length, 1, `${level} should post one notice`);
      assert.match(result.notices[0], new RegExp(`has logged 2 ${level} entries`));
    }
  });

  it('keeps limits independent per level', async () => {
    const result = await runFixture({
      fixture: 'routes',
      level: 'warn',
      count: 7,
      env: {ROUTE_LOG_LIMIT_ERROR: '1'},
    });

    // Only the ERROR override is set, so WARN keeps its default of 5.
    assert.equal(result.siteA.length, 5);
  });

  it('counts each call site separately', async () => {
    const result = await runFixture({
      fixture: 'routes',
      level: 'error',
      count: 7,
      sites: 2,
      env: {ROUTE_LOG_LIMIT_ERROR: '3'},
    });

    assert.equal(result.siteA.length, 3);
    assert.equal(result.siteB.length, 3);
    assert.equal(result.notices.length, 2);
  });

  it('falls back to 5 and warns on invalid values', async () => {
    for (const value of ['0', '-2', 'abc', '2.5']) {
      const result = await runFixture({
        fixture: 'routes',
        level: 'error',
        count: 7,
        env: {ROUTE_LOG_LIMIT_ERROR: value},
      });

      assert.equal(result.siteA.length, 5, `value '${value}' should fall back to 5`);
      assert.equal(result.invalidWarnings.length, 1, `value '${value}' should print one warning`);
      assert.ok(result.invalidWarnings[0].includes('ROUTE_LOG_LIMIT_ERROR'));
    }
  });

  it('does not limit calls from outside the routes folder', async () => {
    const result = await runFixture({fixture: 'helpers', level: 'error', count: 7});

    assert.equal(result.siteA.length, 7);
    assert.equal(result.notices.length, 0);
  });
});
