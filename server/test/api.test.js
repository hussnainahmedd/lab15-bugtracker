import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

process.env.NODE_ENV = 'test';
let server;
let base;

before(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://localhost:${server.address().port}/api`;
});

after(() => server.close());

const json = (method, path, body) => fetch(base + path, {
  method,
  headers: { 'Content-Type': 'application/json' },
  body: body ? JSON.stringify(body) : undefined,
});

test('GET /health returns ok', async () => {
  const res = await fetch(base + '/health');
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'broken-on-purpose' });
});

test('GET /bugs returns seeded bugs and supports filters', async () => {
  const all = await (await fetch(base + '/bugs')).json();
  assert.equal(all.length, 8);
  const open = await (await fetch(base + '/bugs?status=open')).json();
  assert.ok(open.length > 0 && open.every((bug) => bug.status === 'open'));
  const critical = await (await fetch(base + '/bugs?severity=critical')).json();
  assert.equal(critical.length, 2);
  const search = await (await fetch(base + '/bugs?q=LOGIN')).json();
  assert.equal(search.length, 1);
  const page = await (await fetch(base + '/bugs?page=2&limit=3')).json();
  assert.equal(page.items.length, 3);
  assert.equal(page.total, 8);
  assert.equal(page.pages, 3);
});

test('GET /bugs/:id succeeds and unknown id returns 404 JSON', async () => {
  assert.equal((await fetch(base + '/bugs/1')).status, 200);
  const res = await fetch(base + '/bugs/999');
  assert.equal(res.status, 404);
  assert.match((await res.json()).message, /not found/);
});

test('POST creates with 201 and invalid data returns 400 field errors', async () => {
  const res = await json('POST', '/bugs', {
    title: '  Chart labels overlap on mobile  ',
    description: 'Labels collide below 400px.',
    severity: 'medium',
    status: 'open',
    assignee: 'Sara',
    sprint: 2,
  });
  assert.equal(res.status, 201);
  const bug = await res.json();
  assert.equal(bug.title, 'Chart labels overlap on mobile');
  assert.ok(bug.id && bug.createdAt);

  const bad = await json('POST', '/bugs', {
    title: 'x',
    severity: 'urgent',
    status: 'doing',
    sprint: 99,
  });
  assert.equal(bad.status, 400);
  const body = await bad.json();
  assert.ok(body.errors.title && body.errors.severity);
  assert.ok(body.errors.status && body.errors.sprint);
});

test('PATCH changes only sent fields and PUT validates the full bug', async () => {
  const patched = await json('PATCH', '/bugs/3', { status: 'resolved' });
  assert.equal(patched.status, 200);
  const bug = await patched.json();
  assert.equal(bug.status, 'resolved');
  assert.equal(bug.title, 'Search results ignore the severity filter');
  assert.equal((await json('PATCH', '/bugs/3', { status: 'bad' })).status, 400);
  assert.equal((await json('PUT', '/bugs/3', { status: 'open' })).status, 400);
  const put = await json('PUT', '/bugs/3', {
    title: 'Severity filter now works',
    description: 'Fixed and verified.',
    severity: 'medium',
    status: 'resolved',
    assignee: 'Sara',
    sprint: 2,
  });
  assert.equal(put.status, 200);
  assert.equal((await json('PATCH', '/bugs/404', { status: 'open' })).status, 404);
});

test('DELETE returns 204 and then 404', async () => {
  assert.equal((await fetch(base + '/bugs/4', { method: 'DELETE' })).status, 204);
  assert.equal((await fetch(base + '/bugs/4', { method: 'DELETE' })).status, 404);
  assert.equal((await fetch(base + '/bugs/4')).status, 404);
});

test('invalid JSON returns 400 and unknown route returns 404 JSON', async () => {
  const res = await fetch(base + '/bugs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{bad',
  });
  assert.equal(res.status, 400);
  assert.equal((await res.json()).message, 'Invalid JSON body');
  const unknown = await fetch(base + '/nothing');
  assert.equal(unknown.status, 404);
  assert.equal((await unknown.json()).message, 'Route not found');
});
