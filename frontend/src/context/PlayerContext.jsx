import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import { api } from '../services/api';
const Ctx = createContext();
export const usePlayer = () => useContext(Ctx);
export function PlayerProvider({ children }) {
  const audio = useRef(null); if (!audio.current) audio.current = new Audio();
  const [queue, setQueue] = useState([]), [index, setIndex] = useState(-1), [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0), [duration, setDuration] = useState(0), [volume, setVolume] = useState(0.8), [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false), [repeat, setRepeat] = useState('off'), [error, setError] = useState(''), [sleepAt, setSleepAt] = useState(null);
  const s = useRef({}); s.current = { queue, index, shuffle, repeat, time };
  const errCount = useRef(0);
  const song = queue[index] || null;

  const load = useCallback((q, i) => {
    const a = audio.current, sg = q[i]; if (!sg) return;
    setQueue(q); setIndex(i); setError(''); setTime(0);
    a.src = sg.audioUrl;
    a.play().then(() => setPlaying(true)).catch((e) => { if (e.name !== 'AbortError') { setPlaying(false); setError('Playback blocked or unavailable'); } });
    api.post(`/library/recently-played/${sg._id}`).catch(() => {});
  }, []);
  const next = useCallback((auto) => {
    const { queue: q, index: i, shuffle: sh, repeat: r } = s.current; if (!q.length) return;
    if (auto && r === 'one') { audio.current.currentTime = 0; audio.current.play(); return; }
    let n;
    if (sh && q.length > 1) { do n = Math.floor(Math.random() * q.length); while (n === i); }
    else { n = i + 1; if (n >= q.length) { if (r === 'all' || !auto) n = 0; else { audio.current.pause(); setPlaying(false); return; } } }
    load(q, n);
  }, [load]);
  const prev = () => { const { queue: q, index: i, time: t } = s.current; if (t > 3) { audio.current.currentTime = 0; } else load(q, (i - 1 + q.length) % q.length); };
  const toggle = () => { const a = audio.current; if (!song) return; a.paused ? a.play().catch(() => setError('Playback failed')) : a.pause(); };
  const play = (sg, list) => { const l = list?.length ? list : [sg], i = l.findIndex((x) => x._id === sg._id); if (song && song._id === sg._id) return toggle(); load(l, Math.max(0, i)); };
  const playList = (list, start = 0) => list?.length && load(list, start);
  const seek = (t) => { audio.current.currentTime = t; setTime(t); };
  const addToQueue = (sg) => (queue.length ? setQueue([...queue, sg]) : load([sg], 0));
  const removeFromQueue = (i) => { if (i === index) return; setQueue(queue.filter((_, k) => k !== i)); if (i < index) setIndex(index - 1); };
  const cycleRepeat = () => setRepeat((r) => (r === 'off' ? 'all' : r === 'all' ? 'one' : 'off'));

  useEffect(() => {
    const a = audio.current;
    const on = {
      timeupdate: () => setTime(a.currentTime), loadedmetadata: () => setDuration(a.duration || 0),
      play: () => setPlaying(true), pause: () => setPlaying(false), playing: () => { errCount.current = 0; },
      ended: () => next(true),
      error: () => { // unavailable URL: tell the user and skip, but never loop forever
        setPlaying(false); setError('This track is unavailable');
        if (++errCount.current < s.current.queue.length) setTimeout(() => next(true), 1200);
      },
    };
    Object.entries(on).forEach(([k, f]) => a.addEventListener(k, f));
    return () => Object.entries(on).forEach(([k, f]) => a.removeEventListener(k, f));
  }, [next]);
  useEffect(() => { audio.current.volume = volume; audio.current.muted = muted; }, [volume, muted]);
  useEffect(() => { // lock-screen / media-key controls
    if (!('mediaSession' in navigator) || !song) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: song.title, artist: song.artist?.name || '', artwork: song.cover ? [{ src: song.cover, sizes: '512x512' }] : [] });
    navigator.mediaSession.setActionHandler('play', toggle); navigator.mediaSession.setActionHandler('pause', toggle);
    navigator.mediaSession.setActionHandler('nexttrack', () => next(false)); navigator.mediaSession.setActionHandler('previoustrack', prev);
  }); // eslint-disable-line
  useEffect(() => { // keyboard: Space = play/pause, Shift+Arrows = next/prev
    const h = (e) => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); toggle(); } else if (e.shiftKey && e.code === 'ArrowRight') next(false); else if (e.shiftKey && e.code === 'ArrowLeft') prev(); };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }); // eslint-disable-line
  const setSleep = (min) => setSleepAt(min ? Date.now() + min * 60000 : null);
  useEffect(() => { if (!sleepAt) return; const t = setTimeout(() => { audio.current.pause(); setSleepAt(null); }, Math.max(0, sleepAt - Date.now())); return () => clearTimeout(t); }, [sleepAt]);
  useEffect(() => { const h = song ? [...song.title].reduce((a, c) => a + c.charCodeAt(0), 0) % 360 : null; document.documentElement.style.setProperty('--tint', h === null ? '#1f2a22' : `hsl(${h},45%,24%)`); }, [song]);
  useEffect(() => { document.title = song ? `${song.title} · Wavely` : 'Wavely'; }, [song]);

  return <Ctx.Provider value={{ queue, index, song, playing, time, duration, volume, muted, shuffle, repeat, error, play, playList, toggle, next: () => next(false), prev, seek, setVolume, setMuted, setShuffle, cycleRepeat, addToQueue, removeFromQueue, sleepAt, setSleep }}>{children}</Ctx.Provider>;
}
