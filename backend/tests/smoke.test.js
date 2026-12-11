// Runs without a database: npm test
process.env.JWT_SECRET = 'test-secret';
const test = require('node:test'), assert = require('node:assert');
const app = require('../app');
let server, base;
test.before(() => new Promise((r) => { server = app.listen(0, () => { base = `http://localhost:${server.address().port}`; r(); }); }));
test.after(() => server.close());
const call = async (p, o) => { const r = await fetch(base + p, o); return [r.status, await r.json()]; };
const post = (p, body) => call(p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
test('health check', async () => { const [s, b] = await call('/api/health'); assert.equal(s, 200); assert.equal(b.data.status, 'ok'); });
test('protected routes reject missing token', async () => { for (const p of ['/api/auth/me', '/api/playlists', '/api/library/liked-songs', '/api/users/profile']) assert.equal((await call(p))[0], 401); });
test('invalid token is rejected', async () => { assert.equal((await call('/api/auth/me', { headers: { authorization: 'Bearer nope' } }))[0], 401); });
test('register validates input', async () => { const [s, b] = await post('/api/auth/register', { email: 'bad', password: '1' }); assert.equal(s, 400); assert.equal(b.success, false); });
test('login validates input', async () => { assert.equal((await post('/api/auth/login', {}))[0], 400); });
test('unknown route returns 404 JSON', async () => { const [s, b] = await call('/api/nope'); assert.equal(s, 404); assert.equal(b.success, false); });
