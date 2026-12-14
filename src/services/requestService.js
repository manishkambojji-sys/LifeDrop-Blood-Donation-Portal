const STORAGE_KEY = 'lifedrop-requests';

function readSavedRequests() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (!Array.isArray(saved) || !saved.every((request) =>
    typeof request?.id === 'string' &&
    typeof request.city === 'string' &&
    typeof request.urgency === 'string' &&
    typeof request.status === 'string'
  )) {
    throw new Error('Saved requests are not in the expected list format.');
  }
  return saved;
}

export function fetchRequests() {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      try { resolve(readSavedRequests()); }
      catch (error) { reject(new Error(`Could not load requests: ${error.message}`)); }
    }, 220);
  });
}

function persistRequests(requests) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  return requests;
}

export async function saveRequest(request) {
  const record = { ...request, id: `request-${crypto.randomUUID()}`, createdAt: new Date().toISOString(), status: 'Open' };
  return persistRequests([record, ...readSavedRequests()]);
}

export async function updateRequestRecord(id, updates) {
  const saved = readSavedRequests();
  if (!saved.some((item) => item.id === id)) {
    throw new Error('This blood request is no longer available to update.');
  }
  return persistRequests(saved.map((item) => item.id === id ? { ...item, ...updates } : item));
}

export async function deleteRequest(id) {
  return persistRequests(readSavedRequests().filter((item) => item.id !== id));
}
