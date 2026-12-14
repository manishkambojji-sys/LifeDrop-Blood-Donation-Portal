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

test('donor persistence keeps local edits and excludes sample profiles', async (t) => {
  const storage = mockStorage(t);
  const sample = { id: 'demo-1', name: 'Sample donor', sample: true };
  const added = await saveDonor({ name: 'Local donor', city: 'Chandigarh' }, [sample]);
  const [profile] = added;
  assert.deepEqual(readSavedDonors(), [profile]);

  const edited = await saveDonor({ ...profile, city: 'Delhi' }, added);
  assert.equal(readSavedDonors()[0].city, 'Delhi');
  assert.deepEqual(await deleteDonor(profile.id, edited), [sample]);
  assert.deepEqual(readSavedDonors(), []);

  storage.setItem('lifedrop-donors', '{}');
  assert.throws(readSavedDonors, /expected list format/);
});

test('blood requests persist through creation, status updates, and deletion', async (t) => {
  const storage = mockStorage(t);
  replaceGlobal(t, 'window', { setTimeout: (callback) => setTimeout(callback, 0) });

  assert.deepEqual(await fetchRequests(), []);
  const created = await saveRequest({ hospital: 'Demo hospital', city: 'Delhi', urgency: 'Standard' });
  assert.equal(created[0].status, 'Open');
  assert.deepEqual(await fetchRequests(), created);

  const updated = await updateRequestRecord(created[0].id, { status: 'Pending' });
  assert.equal(updated[0].status, 'Pending');
  assert.deepEqual(await fetchRequests(), updated);
  await deleteRequest(updated[0].id);
  assert.deepEqual(await fetchRequests(), []);

  storage.setItem('lifedrop-requests', 'not JSON');
  await assert.rejects(fetchRequests(), /Could not load requests/);
});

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
