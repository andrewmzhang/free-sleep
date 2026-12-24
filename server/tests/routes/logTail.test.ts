// Tests the log stream: initial snapshot, appended-only updates, and rotation.
import { strict as assert } from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import express from 'express';
import logsRouter from '../../src/routes/logs/logs.js';

const LOG_NAME = 'tail-test.log';
let dir: string;
let server: ReturnType<express.Application['listen']>;
let baseUrl: string;

before(async () => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'logtail-'));
  process.env.LOG_DIRS = dir;
  const app = express();
  app.use('/api/logs', logsRouter);
  server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', () => resolve()));
  baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/logs`;
});

after(async () => {
  delete process.env.LOG_DIRS;
  await new Promise<void>((resolve) => server.close(() => resolve()));
  fs.rmSync(dir, {recursive: true, force: true});
});

// Opens the SSE stream and collects each message's text.
function openStream(name: string) {
  const controller = new AbortController();
  const messages: string[] = [];
  const done = (async () => {
    try {
      const response = await fetch(`${baseUrl}/${name}`, {signal: controller.signal});
      const reader = response.body!.getReader();
      const decoder = new TextDecoder();
      let buffered = '';
      for (; ;) {
        const {value, done: finished} = await reader.read();
        if (finished) break;
        buffered += decoder.decode(value, {stream: true});
        let end: number;
        while ((end = buffered.indexOf('\n\n')) !== -1) {
          const event = buffered.slice(0, end);
          buffered = buffered.slice(end + 2);
          const json = event.replace(/^data: /, '');
          messages.push((JSON.parse(json) as { message: string }).message);
        }
      }
    } catch (error) {
      if (!controller.signal.aborted) throw error;
    }
  })();
  return {messages, close: () => controller.abort(), done};
}

async function waitFor(predicate: () => boolean, timeoutMs = 8000): Promise<void> {
  const start = Date.now();
  while (!predicate()) {
    if (Date.now() - start > timeoutMs) throw new Error('Timed out waiting for stream update');
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}

describe('log stream tail', function () {
  this.timeout(15_000);

  it('sends the initial snapshot, then only lines appended later', async () => {
    const file = path.join(dir, LOG_NAME);
    fs.writeFileSync(file, 'one\ntwo\nthr');
    const stream = openStream(LOG_NAME);
    try {
      await waitFor(() => stream.messages.length === 1);
      assert.equal(stream.messages[0], 'one\ntwo'); // The partial line is held back until it completes.

      fs.appendFileSync(file, 'ee\nfour\n');
      await waitFor(() => stream.messages.length === 2);
      assert.equal(stream.messages[1], 'three\nfour');
    } finally {
      stream.close();
      await stream.done;
    }
  });

  it('keeps streaming after rotation renames the file and starts a new one', async () => {
    const file = path.join(dir, LOG_NAME);
    fs.writeFileSync(file, 'before\n');
    const stream = openStream(LOG_NAME);
    try {
      await waitFor(() => stream.messages.length === 1);

      fs.renameSync(file, `${file}.1`);
      fs.writeFileSync(file, 'after rotation\n');
      await waitFor(() => stream.messages.length === 2);
      assert.equal(stream.messages[1], 'after rotation');
    } finally {
      stream.close();
      await stream.done;
    }
  });
});
