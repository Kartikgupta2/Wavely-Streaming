import { api } from './api';
export const songService = { trending: () => api.get('/songs/trending'), list: (n = 12) => api.get(`/songs?limit=${n}`), search: (q) => api.get(`/songs/search?q=${encodeURIComponent(q)}`) };
