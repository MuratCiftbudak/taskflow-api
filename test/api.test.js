import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs/promises';
import { once } from 'node:events';

const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'taskflow-test-'));
process.env.DATA_FILE = path.join(tempDir, 'tasks.json');
const { app } = await import('../src/app.js');
let server;
let baseUrl;
let createdId;

before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  server.close();
  await fs.rm(tempDir, { recursive: true, force: true });
});

test('health and complete task lifecycle including optional features', async () => {
  let response = await fetch(baseUrl);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data.name, 'Taskflow API');

  response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data.status, 'ok');

  response = await fetch(`${baseUrl}/api/v1/tasks`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ title: 'Release backend API', description: 'searchable keyword', priority: 'high', assignee: 'Ada Lovelace', project: 'Taskflow' }),
  });
  assert.equal(response.status, 201);
  let task = (await response.json()).data;
  createdId = task.id;
  assert.equal(task.status, 'pending');
  assert.match(task.id, /^[\da-f-]{36}$/i);

  response = await fetch(`${baseUrl}/api/v1/tasks?keyword=keyword&assignee=ada&priority=high&page=1&limit=2`);
  let list = await response.json();
  assert.equal(response.status, 200);
  assert.equal(list.pagination.total, 1);
  assert.equal(list.data[0].id, createdId);

  response = await fetch(`${baseUrl}/api/v1/tasks/${createdId}`);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data.id, createdId);

  response = await fetch(`${baseUrl}/api/v1/tasks/${createdId}`, {
    method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ status: 'completed' }),
  });
  assert.equal(response.status, 200);
  task = (await response.json()).data;
  assert.equal(task.status, 'completed');

  response = await fetch(`${baseUrl}/api/v1/reports/summary`);
  const summary = (await response.json()).data;
  assert.equal(summary.completedTasks, 1);
  assert.equal(summary.totalTasks, 1);

  response = await fetch(`${baseUrl}/api/v1/tasks`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title: ' ', priority: 'urgent' }),
  });
  assert.equal(response.status, 400);

  response = await fetch(`${baseUrl}/api/v1/tasks/${createdId}`, { method: 'DELETE' });
  assert.equal(response.status, 204);
  response = await fetch(`${baseUrl}/api/v1/tasks/${createdId}`);
  assert.equal(response.status, 404);
});
