const STORAGE_KEY = 'lifedrop-donors';

function isDonorList(value) {
  return Array.isArray(value) && value.every((donor) =>
    typeof donor?.id === 'string' &&
    typeof donor.name === 'string' &&
    typeof donor.city === 'string'
  );
}
export function readSavedDonors() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (!isDonorList(saved)) throw new Error('Saved donor data is not in the expected list format.');
  return saved;
}
const writeSaved = (donors) => localStorage.setItem(STORAGE_KEY, JSON.stringify(donors.filter((donor) => !donor.sample)));

// fetch returns a Promise. Sample records come from the API; registrations stay in this browser.
export async function fetchDonors(endpoint = '/api/donors') {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error(`Donor API returned HTTP ${response.status}.`);
  const samples = await response.json();
  if (!isDonorList(samples)) throw new Error('Donor API returned an invalid list.');
  return [...samples, ...readSavedDonors()];
}
export async function saveDonor(donor, allDonors) {
  const saved = readSavedDonors();
  if (donor.id && !saved.some((item) => item.id === donor.id)) {
    throw new Error('This donor profile is no longer available to edit.');
  }

  const local = donor.id
    ? saved.map((item) => item.id === donor.id ? donor : item)
    : [{ ...donor, id: `donor-${crypto.randomUUID()}`, createdAt: new Date().toISOString(), sample: false }, ...saved];
  writeSaved(local);
  return reconcileDonors(allDonors, local);
}

// Preserve known display order while retaining profiles written since the caller's snapshot.
function reconcileDonors(previous, saved) {
  const remaining = new Map(saved.map((donor) => [donor.id, donor]));
  const known = previous.flatMap((item) => {
    if (item.sample) return [item];
    const stored = remaining.get(item.id);
    remaining.delete(item.id);
    return stored ? [stored] : [];
  });
  return [...remaining.values(), ...known];
}

export async function deleteDonor(id, allDonors) {
  const local = readSavedDonors().filter((donor) => donor.id !== id);
  writeSaved(local);
  return reconcileDonors(allDonors, local);
}
