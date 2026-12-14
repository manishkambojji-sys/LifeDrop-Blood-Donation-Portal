import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deleteDonor, readSavedDonors, saveDonor } from '../src/services/donorService.js';
import { deleteRequest, fetchRequests, saveRequest, updateRequestRecord } from '../src/services/requestService.js';

function replaceGlobal(t, key, value) {
  const original = Object.getOwnPropertyDescriptor(globalThis, key);
  Object.defineProperty(globalThis, key, { configurable: true, value });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, key, original);
    else delete globalThis[key];
  });
}

function mockStorage(t) {
  const items = new Map();
  const storage = {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
  };
  replaceGlobal(t, 'localStorage', storage);
  return storage;
}

test('overlapping donor saves preserve both registrations and give each a unique ID', async (t) => {
  mockStorage(t);
  const originalView = [];
  await Promise.all([
    saveDonor({ name: 'First donor', city: 'Delhi' }, originalView),
    saveDonor({ name: 'Second donor', city: 'Delhi' }, originalView),
  ]);
  const saved = readSavedDonors();
  assert.equal(new Set(saved.map((donor) => donor.id)).size, 2);
  assert.deepEqual(saved.map((donor) => donor.name), ['Second donor', 'First donor']);
  await assert.rejects(saveDonor({ ...saved[0], id: 'missing' }, originalView), /no longer available/);
});

test('overlapping request mutations use the latest saved list', async (t) => {
  mockStorage(t);
  replaceGlobal(t, 'window', { setTimeout: (callback) => setTimeout(callback, 0) });
  await Promise.all([saveRequest({ hospital: 'One', city: 'Delhi', urgency: 'Urgent' }), saveRequest({ hospital: 'Two', city: 'Delhi', urgency: 'Urgent' })]);
  const [two, one] = await fetchRequests();
  assert.notEqual(one.id, two.id);
  await Promise.all([
    updateRequestRecord(one.id, { status: 'Pending' }),
    deleteRequest(two.id),
  ]);
  assert.deepEqual((await fetchRequests()).map(({ id, status }) => [id, status]), [[one.id, 'Pending']]);
  await assert.rejects(updateRequestRecord(two.id, { status: 'Open' }), /no longer available/);
});

test('malformed stored records fail cleanly and are not overwritten', async (t) => {
  const storage = mockStorage(t);
  replaceGlobal(t, 'window', { setTimeout: (callback) => setTimeout(callback, 0) });

  for (const key of ['lifedrop-donors', 'lifedrop-requests']) storage.setItem(key, '[null]');
  assert.throws(readSavedDonors, /expected list format/);
  await assert.rejects(fetchRequests(), /expected list format/);
  await assert.rejects(saveDonor({ name: 'Local donor', city: 'Delhi' }, []), /expected list format/);
  await assert.rejects(saveRequest({ hospital: 'Demo hospital', city: 'Delhi', urgency: 'Standard' }), /expected list format/);
  assert.equal(storage.getItem('lifedrop-donors'), '[null]');
  assert.equal(storage.getItem('lifedrop-requests'), '[null]');
});
