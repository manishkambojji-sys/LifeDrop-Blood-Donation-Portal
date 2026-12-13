const STORAGE_KEY = 'lifedrop-requests';
export function fetchRequests() {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        if (!Array.isArray(saved)) throw new Error('Saved requests are not in the expected list format.');
        resolve(saved);
      }
      catch (error) { reject(new Error(`Could not load requests: ${error.message}`)); }
    }, 220);
  });
}
export function persistRequests(requests) { localStorage.setItem(STORAGE_KEY, JSON.stringify(requests)); }
export async function saveRequest(request, requests) {
  await Promise.resolve();
  const next = [{ ...request, id: `request-${Date.now()}`, createdAt: new Date().toISOString(), status: 'Open' }, ...requests];
  persistRequests(next);
  return next;
}
export async function updateRequestRecord(id, updates, requests) {
  await Promise.resolve();
  const next = requests.map((item) => item.id === id ? { ...item, ...updates } : item);
  persistRequests(next);
  return next;
}
export async function deleteRequest(id, requests) {
  await Promise.resolve();
  const next = requests.filter((item) => item.id !== id);
  persistRequests(next);
  return next;
}
