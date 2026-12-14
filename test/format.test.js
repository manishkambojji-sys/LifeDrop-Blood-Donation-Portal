import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countDistinctCities, digitsOnly, initials } from '../src/utils/format.js';

test('initials normalize spaces and provide a placeholder for blank names', () => {
  assert.equal(initials('  Ishita   Rao  '), 'IR');
  assert.equal(initials('   '), 'LD');
});

test('phone formatting keeps only digits', () => {
  assert.equal(digitsOnly('+91 (98765) 43210'), '919876543210');
  assert.equal(digitsOnly(), '');
});

test('city counts ignore case, surrounding whitespace, and blanks', () => {
  assert.equal(countDistinctCities([
    { city: 'Delhi' }, { city: ' delhi ' }, { city: 'Chandigarh' }, { city: ' ' }, {},
  ]), 2);
});
