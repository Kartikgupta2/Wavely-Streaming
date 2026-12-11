import { useEffect, useState } from 'react';
import useDebounce from '../hooks/useDebounce';
import useFetch from '../hooks/useFetch';
import { api } from '../services/api';
import { songService } from '../services/songService';
import SongRow from '../components/SongRow';
import { Row, AlbumCard, PlaylistCard, ArtistCard } from '../components/Cards';
const GENRES = [['Bollywood', 340], ['Punjabi', 25], ['English Pop', 300], ['Indian Indie', 170], ['Lo-fi', 265], ['Hip-Hop', 230], ['Rock', 5], ['Electronic', 190]];
const TRENDING = ['Punjabi', 'Bollywood', 'Lo-fi', 'Luna Harper', 'Neon Arcade', 'Hip-Hop', 'Rock'];
export default function Search() {
  const [q, setQ] = useState(''), dq = useDebounce(q.trim()), [res, setRes] = useState(null), [hist, setHist] = useState([]), [err, setErr] = useState('');
  const { data: pop } = useFetch(() => songService.trending().catch(() => ({ songs: [] })));
  useEffect(() => { api.get('/library/search-history').then((d) => setHist(d.searchHistory)).catch(() => {}); }, []);
  useEffect(() => { if (!dq) return setRes(null); let live = true; setErr('');
    songService.search(dq).then((d) => live && setRes(d)).catch((e) => live && setErr(e.message)); return () => { live = false; }; }, [dq]);
  const remember = () => dq && api.post('/library/search-history', { q: dq }).then((d) => setHist(d.searchHistory)).catch(() => {});
  const none = res && !res.songs.length && !res.artists.length && !res.albums.length && !res.playlists.length;
  // live suggestions: matching artists, genres and a few song titles
  const sug = res ? [...new Set([...res.artists.map((a) => a.name), ...GENRES.map((g) => g[0]).filter((g) => g.toLowerCase().includes(q.trim().toLowerCase())), ...res.songs.slice(0, 3).map((s) => s.title)])].filter((x) => x.toLowerCase() !== q.trim().toLowerCase()).slice(0, 6) : [];
  return (<><h1>Search</h1>
    <input className="search" autoFocus placeholder="Songs, artists, albums, genres" value={q} onChange={(e) => setQ(e.target.value)} onBlur={remember} onKeyDown={(e) => e.key === 'Enter' && remember()} aria-label="Search" />
    {sug.length > 0 && <div className="chips">{sug.map((s) => <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>)}</div>}
    {!q && <>
      {hist.length > 0 && <section><h2>Recent searches</h2><div className="chips">{hist.map((h) => <button key={h} className="chip" onClick={() => setQ(h)}>{h}</button>)}
        <button className="chip ghost" onClick={() => api.del('/library/search-history').then(() => setHist([]))}>Clear</button></div></section>}
      <section><h2>Trending searches</h2><div className="chips">{TRENDING.map((t) => <button key={t} className="chip" onClick={() => setQ(t)}>{t}</button>)}</div></section>
      {pop?.songs?.length > 0 && <section><h2>Popular right now</h2>{pop.songs.slice(0, 6).map((s, i) => <SongRow key={s._id} song={s} n={i + 1} list={pop.songs} />)}</section>}
      <section><h2>Browse all</h2><div className="gtiles">{GENRES.map(([g, h]) => <button key={g} className="gtile" style={{ '--h': h }} onClick={() => setQ(g)}>{g}</button>)}</div></section></>}
    {err && <p className="err">{err}</p>}{none && <p className="muted">No results for “{dq}”. Check the spelling or try an artist, title or genre.</p>}
    {res?.songs.length > 0 && <section><h2>Songs</h2>{res.songs.map((s, i) => <SongRow key={s._id} song={s} n={i + 1} list={res.songs} />)}</section>}
    {res?.artists.length > 0 && <Row title="Artists">{res.artists.map((a) => <ArtistCard key={a._id} artist={a} />)}</Row>}
    {res?.albums.length > 0 && <Row title="Albums">{res.albums.map((a) => <AlbumCard key={a._id} album={a} />)}</Row>}
    {res?.playlists.length > 0 && <Row title="Playlists">{res.playlists.map((p) => <PlaylistCard key={p._id} playlist={p} />)}</Row>}</>);
}
