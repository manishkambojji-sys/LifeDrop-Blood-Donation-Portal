const SESSION_KEY = 'lifedrop-user';
export function readSession() {
  try {
    const user = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    if (typeof user?.email !== 'string' || !user.email.trim()) return null;
    if (typeof user.name !== 'string' || !user.name.trim()) return null;
    return user;
  } catch {
    return null;
  }
}
export function signIn(email, name) {
  const user = { email, name: name || email.split('@')[0] || 'LifeDrop member' };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}
export function signOut() { sessionStorage.removeItem(SESSION_KEY); }
