export function initials(name = '') { return name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase() || 'LD'; }
export function formatDate(value) { return value ? new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'First-time donor'; }
export function digitsOnly(value = '') { return value.replace(/\D/g, ''); }
export function countDistinctCities(donors) {
  const cities = new Set();
  donors.forEach(({ city = '' }) => { if (city.trim()) cities.add(city.trim().toLowerCase()); });
  return cities.size;
}
