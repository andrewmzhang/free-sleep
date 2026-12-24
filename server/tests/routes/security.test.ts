// Regression tests for input validation and origin checks.
import { strict as assert } from 'node:assert';
import type { AddressInfo } from 'node:net';
import express from 'express';
import { startTestApi, TestApi } from './testApi.js';
import executeRouter from '../../src/routes/execute/execute.js';
import setupMiddleware from '../../src/setup/middleware.js';

describe('log file name validation', () => {
  let api: TestApi;
  before(async () => {
    api = await startTestApi();
  });
  after(async () => {
    await api.close();
  });

  for (const name of ['..%2F..%2Fetc%2Fpasswd.log', '..%2F..%2Fpackage.json', '%2E%2E%2Fsecret.log', '.hidden.log', 'notalog.txt']) {
    it(`does not serve traversal or non-log name ${name}`, async () => {
      const response = await fetch(`${api.baseUrl}/logs/${name}`);

      assert.equal(response.status, 200);
      assert.match(await response.text(), /Log file not found/);
    });
  }
});

describe('execute arg validation', () => {
  let server: ReturnType<express.Application['listen']>;
  let baseUrl: string;

  before(async () => {
    const app = express();
    app.use(express.json());
    app.use('/api/', executeRouter);
    server = app.listen(0);
    await new Promise<void>((resolve) => server.once('listening', () => resolve()));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/execute`;
  });
  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  const post = (body: unknown) => fetch(baseUrl, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(body),
  });

  for (const arg of ['1; rm -rf /', '$(id)', '12 34', 'a'.repeat(5000), 42]) {
    it(`rejects arg ${JSON.stringify(arg).slice(0, 40)}`, async () => {
      const response = await post({command: 'SET_TEMP', arg});

      assert.equal(response.status, 400);
      assert.equal(await response.text(), 'Invalid arg');
    });
  }
});

describe('origin check', () => {
  let server: ReturnType<express.Application['listen']>;
  let baseUrl: string;

  before(async () => {
    const app = express();
    setupMiddleware(app);
    app.get('/ping', (_req, res) => {
      res.json({ok: true});
    });
    server = app.listen(0);
    await new Promise<void>((resolve) => server.once('listening', () => resolve()));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  const originHeaderFor = async (origin: string) => {
    const response = await fetch(`${baseUrl}/ping`, {headers: {Origin: origin}});
    return response.headers.get('access-control-allow-origin');
  };

  for (const origin of ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://127.0.0.2', 'http://[::1]:3000', 'http://192.168.1.50', 'http://10.0.0.5:8080']) {
    it(`allows ${origin}`, async () => {
      assert.equal(await originHeaderFor(origin), origin);
    });
  }

  for (const origin of ['http://localhost.evil.com', 'http://192.168.1.1.evil.com', 'http://10.0.0.5.attacker.net', 'http://127.0.0.1.evil.com', 'https://evil.example', 'not a url']) {
    it(`rejects look-alike origin ${origin} with 403`, async () => {
      const response = await fetch(`${baseUrl}/ping`, {headers: {Origin: origin}});
      assert.equal(response.headers.get('access-control-allow-origin'), null);
      assert.equal(response.status, 403);
    });
  }
});
