const AUTH_KEY = 'kkn-auth';

export function login(email, password) {
  if (email === 'anggota@kkn.com' && password === 'kkn123') {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ email, name: 'Anggota KKN' }));
    return true;
  }
  return false;
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
}

export function getCurrentUser() {
  const stored = localStorage.getItem(AUTH_KEY);
  return stored ? JSON.parse(stored) : null;
}
