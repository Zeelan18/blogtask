export function getStoredUser() {
  const stored = localStorage.getItem('blog_user');
  return stored ? JSON.parse(stored) : null;
}

export function getAuthHeader() {
  const stored = getStoredUser();
  if (!stored || !stored.token) return {};
  return { Authorization: `Bearer ${stored.token}` };
}
