import { BLOOD_GROUPS } from '../data/demoData.js';
import { digitsOnly } from './format.js';

export function filterDonors(donors, { name, city, bloodGroup, availability, sort }) {
  const query = name.trim().toLowerCase();
  const place = city.trim().toLowerCase();
  const byName = (a, b) => a.name.localeCompare(b.name);
  const compare = {
    name: byName,
    city: (a, b) => a.city.localeCompare(b.city) || byName(a, b),
    group: (a, b) => BLOOD_GROUPS.indexOf(a.bloodGroup) - BLOOD_GROUPS.indexOf(b.bloodGroup) || byName(a, b),
  }[sort];
  return donors.filter((donor) =>
    (!query || donor.name.toLowerCase().includes(query)) &&
    (!place || donor.city.toLowerCase().includes(place)) &&
    (!bloodGroup || donor.bloodGroup === bloodGroup) &&
    (availability === 'all' || donor.available === (availability === 'available'))
  ).sort(compare);
}

export function validateDonor(form, today = new Date()) {
  const age = Number(form.age);
  if (!Number.isInteger(age) || age < 18 || age > 100) {
    return 'Donors must be between 18 and 100 years old.';
  }
  const phoneLength = digitsOnly(form.phone).length;
  if (phoneLength < 10 || phoneLength > 15) {
    return 'Enter a valid phone number with 10–15 digits.';
  }
  if (form.lastDonation && new Date(`${form.lastDonation}T00:00:00`) > today) {
    return 'Last donation date cannot be in the future.';
  }
  return '';
}
