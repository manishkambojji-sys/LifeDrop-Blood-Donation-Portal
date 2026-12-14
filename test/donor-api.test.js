import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { test } from 'node:test';
import donorsHandler from '../api/donors.js';
import { fetchDonors } from '../src/services/donorService.js';

test('the donor client loads sample records over HTTP and merges browser registrations', { timeout: 8000 }, async (t) => {
  const server = createServer((request, response) => {
    if (request.url === '/unavailable') {
      response.writeHead(503).end();
    } else if (request.url === '/invalid') {
      response.writeHead(200, { 'Content-Type': 'application/json' }).end('{}');
    } else if (request.url === '/invalid-record') {
      response.writeHead(200, { 'Content-Type': 'application/json' }).end('[null]');
    } else {
      donorsHandler(request, response);
    }
  });
  server.listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve) => {
    server.close(resolve);
    server.closeAllConnections();
  }));
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  const storageDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: () => JSON.stringify([{ id: 'local-example', name: 'Demo registration', city: 'Delhi' }]) },
  });
  t.after(() => {
    if (storageDescriptor) Object.defineProperty(globalThis, 'localStorage', storageDescriptor);
    else delete globalThis.localStorage;
  });

  const donors = await fetchDonors(`${origin}/api/donors`);
  assert.ok(donors.some((donor) => donor.sample));
  assert.equal(donors.at(-1).id, 'local-example');
  const response = await fetch(`${origin}/api/donors`);
  assert.match(response.headers.get('content-type'), /application\/json/);
  assert.ok((await response.json()).every((donor) => donor.sample && !donor.phone && !donor.email));

  const rejected = await fetch(`${origin}/api/donors`, { method: 'POST' });
  assert.equal(rejected.status, 405);
  assert.equal(rejected.headers.get('allow'), 'GET');
  await assert.rejects(fetchDonors(`${origin}/unavailable`), /HTTP 503/);
  await assert.rejects(fetchDonors(`${origin}/invalid`), /invalid list/);
  await assert.rejects(fetchDonors(`${origin}/invalid-record`), /invalid list/);
});
