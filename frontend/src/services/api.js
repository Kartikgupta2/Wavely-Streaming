const BASE = (import.meta.env.VITE_API_URL || '') + '/api'; // set VITE_API_URL when frontend and backend are on different domains
export const token = { get: () => localStorage.getItem('sf_token'), set: (t) => localStorage.setItem('sf_token', t), clear: () => localStorage.removeItem('sf_token') };
async function req(path, { method = 'GET', body } = {}) {
  const headers = {}, t = token.get();
  if (body) headers['Content-Type'] = 'application/json';
  if (t) headers.Authorization = `Bearer ${t}`;
  let res;
  try { res = await fetch(BASE + path, { method, headers, body: body && JSON.stringify(body) }); }
  catch { throw new Error('Cannot reach the server. Is the backend running?'); }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) { if (res.status === 401 && t) window.dispatchEvent(new Event('sf-unauth')); throw new Error(json.message || 'Request failed'); }
  return json.data;
}
export const api = { get: (p) => req(p), post: (p, b) => req(p, { method: 'POST', body: b }), put: (p, b) => req(p, { method: 'PUT', body: b }), del: (p) => req(p, { method: 'DELETE' }) };
