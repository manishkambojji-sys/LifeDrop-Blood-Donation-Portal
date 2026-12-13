import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEMO_DONORS } from '../src/data/demoData.js';
import { filterDonors, validateDonor } from '../src/utils/donors.js';

const filters = { name: '', city: '', bloodGroup: '', availability: 'all', sort: 'name' };
const valid = { age: '26', phone: '+91 98765 43210', lastDonation: '2026-06-01' };
const today = new Date(2026, 6, 1);

test('donor search combines case insensitive text and exact group and availability', () => {
  assert.deepEqual(filterDonors(DEMO_DONORS, {
    ...filters, name: ' ISHITA ', city: ' delhi ', bloodGroup: 'B+', availability: 'available',
  }).map((donor) => donor.id), ['demo-6']);
});

test('donor search can return an empty list and sorting preserves source order', () => {
  const before = DEMO_DONORS.map((donor) => donor.id);
  assert.deepEqual(filterDonors(DEMO_DONORS, { ...filters, city: 'No matches' }), []);
  assert.equal(filterDonors(DEMO_DONORS, { ...filters, sort: 'city' })[0].city, 'Amritsar');
  assert.deepEqual(DEMO_DONORS.map((donor) => donor.id), before);
});

test('form validation accepts valid values and rejects age, phone and future dates', () => {
  assert.equal(validateDonor(valid, today), '');
  assert.match(validateDonor({ ...valid, age: '17' }, today), /18 and 100/);
  assert.match(validateDonor({ ...valid, phone: '12345' }, today), /phone number/);
  assert.match(validateDonor({ ...valid, lastDonation: '2026-07-02' }, today), /future/);
});
