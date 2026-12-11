import { api } from './api';
export const playlistService = {
  list: () => api.get('/playlists?featured=1'), get: (id) => api.get(`/playlists/${id}`),
  create: (name) => api.post('/playlists', { name }), update: (id, body) => api.put(`/playlists/${id}`, body), remove: (id) => api.del(`/playlists/${id}`),
  addSong: (id, s) => api.post(`/playlists/${id}/songs/${s}`),
};
