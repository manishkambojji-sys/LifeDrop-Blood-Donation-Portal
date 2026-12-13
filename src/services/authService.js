const SESSION_KEY = 'lifedrop-user';
export function readSession() {
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; }
}
export function signIn(email, name) {
  const user = { email, name: name || email.split('@')[0] || 'LifeDrop member' };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}
export function signOut() { sessionStorage.removeItem(SESSION_KEY); }
