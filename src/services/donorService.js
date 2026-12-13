const STORAGE_KEY = 'lifedrop-donors';
export function readSavedDonors() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (!Array.isArray(saved)) throw new Error('Saved donor data is not in the expected list format.');
  return saved;
}
const writeSaved = (donors) => localStorage.setItem(STORAGE_KEY, JSON.stringify(donors.filter((donor) => !donor.sample)));

// fetch returns a Promise. Sample records come from the API; registrations stay in this browser.
export async function fetchDonors(endpoint = '/api/donors') {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error(`Donor API returned HTTP ${response.status}.`);
  const samples = await response.json();
  if (!Array.isArray(samples)) throw new Error('Donor API returned an invalid list.');
  return [...samples, ...readSavedDonors()];
}
export async function saveDonor(donor, allDonors) {
  await Promise.resolve();
  const next = donor.id ? allDonors.map((item) => item.id === donor.id ? donor : item) : [{ ...donor, id: `donor-${Date.now()}`, createdAt: new Date().toISOString(), sample: false }, ...allDonors];
  writeSaved(next);
  return next;
}
export async function deleteDonor(id, allDonors) {
  await Promise.resolve();
  const next = allDonors.filter((donor) => donor.id !== id);
  writeSaved(next);
  return next;
}
