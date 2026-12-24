// Tests the stack-frame parsing that the logger uses to report file and line.
import { strict as assert } from 'node:assert';
import { findCallerFrame, parseFrameLocation } from '../../src/logger.js';

describe('logger caller frame', () => {
  it('parses a named frame', () => {
    assert.deepEqual(parseFrameLocation('    at doWork (/srv/app/src/jobs/reboot.ts:12:5)'), {
      file: '/srv/app/src/jobs/reboot.ts',
      line: '12',
    });
  });

  it('parses an anonymous frame without parentheses', () => {
    assert.deepEqual(parseFrameLocation('    at /srv/app/src/server.ts:40:3'), {
      file: '/srv/app/src/server.ts',
      line: '40',
    });
  });

  it('keeps spaces in directory names and strips file:// URLs', () => {
    assert.deepEqual(parseFrameLocation('    at fn (file:///Users/me/My Projects/a.ts:7:1)'), {
      file: '/Users/me/My Projects/a.ts',
      line: '7',
    });
  });

  it('skips frames from the logger itself, whatever the depth', () => {
    const stack = [
      'Error',
      '    at getCaller (/srv/app/src/logger.ts:100:11)',
      '    at wrapper (/srv/app/src/logger.ts:140:5)',
      '    at wrapper2 (/srv/app/src/logger.ts:141:5)',
      '    at handler (/srv/app/src/routes/logs/logs.ts:55:9)',
    ].join('\n');
    assert.deepEqual(findCallerFrame(stack, '/srv/app/src/logger.ts'), {
      file: '/srv/app/src/routes/logs/logs.ts',
      line: '55',
    });
  });

  it('returns undefined when every frame is the logger', () => {
    const stack = 'Error\n    at getCaller (/srv/app/src/logger.ts:100:11)';
    assert.equal(findCallerFrame(stack, '/srv/app/src/logger.ts'), undefined);
  });
});
