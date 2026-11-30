import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { rateLimit } from './ratelimit.js';

test('limiter blocks after the limit using the local fallback store', async () => {
  const app = express(); app.use(rateLimit({ windowMs: 60_000, limit: 2, standardHeaders: true, legacyHeaders: false })); app.get('/', (_q, r) => r.send('ok'));
  const server = app.listen(0); const url = `http://127.0.0.1:${server.address().port}/`;
  try {
    const codes = []; for (let i = 0; i < 3; i++) codes.push((await fetch(url)).status);
    assert.deepEqual(codes, [200, 200, 429]);
  } finally { server.close(); }
});
