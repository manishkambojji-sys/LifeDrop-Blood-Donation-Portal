import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readSession, signIn, signOut } from '../src/services/authService.js';

test('demo sessions restore valid profiles and reject invalid stored data', (t) => {
  let stored = 'true';
  const original = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage');
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: {
      getItem: () => stored,
      setItem: (_, value) => { stored = value; },
      removeItem: () => { stored = null; },
    },
  });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'sessionStorage', original);
    else delete globalThis.sessionStorage;
  });
  assert.equal(readSession(), null);
  stored = '{"email":"demo@example.com"}';
  assert.equal(readSession(), null);
  stored = '{invalid';
  assert.equal(readSession(), null);
  const user = signIn('demo@example.com');
  assert.deepEqual(readSession(), user);
  signOut();
  assert.equal(readSession(), null);
});
