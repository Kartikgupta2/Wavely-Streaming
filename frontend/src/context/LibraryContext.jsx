import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';
import { playlistService } from '../services/playlistService';
import { toast } from '../utils/toast';
import { useAuth } from './AuthContext';
const Ctx = createContext();
export const useLibrary = () => useContext(Ctx);
export function LibraryProvider({ children }) {
  const { user } = useAuth();
  const [liked, setLiked] = useState(new Set()), [playlists, setPlaylists] = useState([]);
  const refreshPlaylists = useCallback(() => playlistService.list().then((d) => setPlaylists(d.playlists)).catch(() => {}), []);
  useEffect(() => {
    if (!user) { setLiked(new Set()); setPlaylists([]); return; }
    api.get('/library/liked-songs').then((d) => setLiked(new Set(d.songs.map((s) => s._id)))).catch(() => {});
    refreshPlaylists();
  }, [user, refreshPlaylists]);
  const toggleLike = async (id) => {
    const on = liked.has(id), next = new Set(liked); on ? next.delete(id) : next.add(id); setLiked(next); // optimistic
    try { await (on ? api.del(`/library/like/${id}`) : api.post(`/library/like/${id}`)); toast(on ? 'Removed from Liked Songs' : 'Added to Liked Songs'); } catch { setLiked(liked); toast('Could not update likes', 'error'); }
  };
  const createPlaylist = async (name) => { const d = await playlistService.create(name); await refreshPlaylists(); return d.playlist; };
  return <Ctx.Provider value={{ liked, toggleLike, playlists, refreshPlaylists, createPlaylist }}>{children}</Ctx.Provider>;
}
