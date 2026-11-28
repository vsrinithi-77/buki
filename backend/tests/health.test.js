const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { connectTestDb, disconnectTestDb } = require('./setup');
const { createApp } = require('../app');
const { defaultBukiClient } = require('../services/bukiClient');

let server;
let baseUrl;

before(async () => {
  await connectTestDb();
  const app = createApp({
    authMiddleware: (req, res, next) => {
      const header = req.headers.authorization || '';
      if (!header.startsWith('Bearer ')) {
        return res.status(401).json({ ok: false, error: { code: 'AUTH_ERROR', message: 'Missing Authorization header.' } });
      }
      if (header !== 'Bearer valid-token') {
        return res.status(401).json({ ok: false, error: { code: 'AUTH_ERROR', message: 'Invalid token.' } });
      }
      req.user = { id: 'u1', role: 'admin' };
      next();
    },
    bukiClient: {
      baseUrl: 'http://buki.test',
      apiToken: 'tok',
      checkHealth: async () => ({ ok: true, status: 'healthy' }),
    },
  });
  server = app.listen(0);
  baseUrl = `http://localhost:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  server.closeAllConnections?.();
  await disconnectTestDb();
});

test('GET /api/health returns 200 with database connected', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.strictEqual(body.ok, true);
  assert.strictEqual(body.database, 'connected');
});

test('GET /api/buki/health without auth returns 401', async () => {
  const res = await fetch(`${baseUrl}/api/buki/health`);
  assert.strictEqual(res.status, 401);
  const body = await res.json();
  assert.strictEqual(body.error.code, 'AUTH_ERROR');
});

test('GET /api/buki/health with valid token returns 200', async () => {
  const res = await fetch(`${baseUrl}/api/buki/health`, {
    headers: { Authorization: 'Bearer valid-token' },
  });
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.strictEqual(body.ok, true);
  assert.deepStrictEqual(body.upstream, { ok: true, status: 'healthy' });
});

test('GET /api/buki/health with invalid token returns 401', async () => {
  const res = await fetch(`${baseUrl}/api/buki/health`, {
    headers: { Authorization: 'Bearer bad-token' },
  });
  assert.strictEqual(res.status, 401);
});

test('unknown route returns 404', async () => {
  const res = await fetch(`${baseUrl}/api/does-not-exist`);
  assert.strictEqual(res.status, 404);
  const body = await res.json();
  assert.strictEqual(body.error.code, 'NOT_FOUND');
});
