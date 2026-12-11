import { api, token } from './api';
export const authService = {
  async login(email, password) { const d = await api.post('/auth/login', { email, password }); token.set(d.token); return d.user; },
  async register(name, email, password) { const d = await api.post('/auth/register', { name, email, password }); token.set(d.token); return d.user; },
  me: () => api.get('/auth/me').then((d) => d.user),
  logout: () => token.clear(),
};
