import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deleteDonor, readSavedDonors, saveDonor } from '../src/services/donorService.js';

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
  const added = await saveDonor({ name: 'Local donor' }, [sample]);
  const [profile] = added;
  assert.deepEqual(readSavedDonors(), [profile]);

  const edited = await saveDonor({ ...profile, city: 'Delhi' }, added);
  assert.equal(readSavedDonors()[0].city, 'Delhi');
  assert.deepEqual(await deleteDonor(profile.id, edited), [sample]);
  assert.deepEqual(readSavedDonors(), []);

  storage.setItem('lifedrop-donors', '{}');
  assert.throws(readSavedDonors, /expected list format/);
});
