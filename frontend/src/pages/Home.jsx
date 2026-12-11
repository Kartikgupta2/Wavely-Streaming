import { useState } from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { api } from '../services/api';
import { songService } from '../services/songService';
import { useAuth } from '../context/AuthContext';
import { usePlayer } from '../context/PlayerContext';
import { greeting } from '../utils/format';
import { Row, SongCard, AlbumCard, PlaylistCard, ArtistCard } from '../components/Cards';
import SongRow from '../components/SongRow';
import Art from '../components/Art';
const GENRES = ['All', 'Bollywood', 'English Pop', 'Punjabi', 'Indian Indie', 'Lo-fi', 'Hip-Hop', 'Rock', 'Electronic'];
const safe = (p, d) => p.catch(() => d); // one failing section must not blank the whole page
export default function Home() {
  const { user } = useAuth(), { play, playList } = usePlayer(), [genre, setGenre] = useState('All');
  const { data: d, loading } = useFetch(async () => {
    const [recent, trending, rec, albums, artists, pl] = await Promise.all([
      safe(api.get('/library/recently-played'), { songs: [] }), safe(songService.trending(), { songs: [] }), safe(api.get('/songs/recommended'), { songs: [] }),
      safe(api.get('/albums'), { albums: [] }), safe(api.get('/artists'), { artists: [] }), safe(api.get('/playlists?featured=1'), { featured: [] })]);
    return { recent: recent.songs, trending: trending.songs, rec: rec.songs, albums: albums.albums, artists: artists.artists, featured: pl.featured };
  });
  const { data: browse } = useFetch(() => safe(api.get(`/songs?limit=12${genre === 'All' ? '' : `&genre=${encodeURIComponent(genre)}`}`), { songs: [] }), [genre]);
  if (loading) return <><h1>{greeting()}</h1><div className="grid">{Array.from({ length: 10 }).map((_, i) => <div key={i} className="card sk" />)}</div></>;
  const songs = (list) => list.map((s) => <SongCard key={s._id} song={s} onPlay={() => play(s, list)} />);
  const hit = d.trending[0], top10 = d.trending.slice(0, 10);
  return (<>
    <h1>{greeting()}, {user.name.split(' ')[0]}</h1>
    <div className="quick">{d.featured.slice(0, 6).map((p) => <Link key={p._id} to={`/playlist/${p._id}`} className="qpick"><Art src={p.cover} name={p.name} className="qart" /><b>{p.name}</b></Link>)}</div>
    {hit && <section className="banner"><Art src={hit.cover} name={hit.title} className="banner-art" />
      <div><small>#1 TRENDING NOW</small><h1>{hit.title}</h1><p>{hit.artist?.name} · {hit.genre}</p>
        <div className="actions"><button className="primary" onClick={() => playList(d.trending)}>▶ Play hits</button><button className="chip" onClick={() => play(hit, d.trending)}>Play this song</button></div></div></section>}
    <h2>Browse by genre</h2>
    <div className="chips">{GENRES.map((g) => <button key={g} className={`chip ${genre === g ? 'on' : ''}`} onClick={() => setGenre(g)}>{g}</button>)}</div>
    <div className="grid">{browse?.songs ? songs(browse.songs) : null}</div>
    {d.recent.length > 0 && <Row title="Recently Played">{songs(d.recent)}</Row>}
    {d.rec.length > 0 && <Row title="Recommended for you">{songs(d.rec)}</Row>}
    <section><h2>Top 10 this week</h2>{top10.map((s, i) => <SongRow key={s._id} song={s} n={i + 1} list={top10} />)}</section>
    <Row title="Featured Playlists">{d.featured.map((p) => <PlaylistCard key={p._id} playlist={p} />)}</Row>
    <Row title="Popular Albums">{d.albums.map((a) => <AlbumCard key={a._id} album={a} />)}</Row>
    <Row title="Recommended Artists">{d.artists.map((a) => <ArtistCard key={a._id} artist={a} />)}</Row>
    <Row title="New Releases">{[...d.albums].sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)).slice(0, 6).map((a) => <AlbumCard key={a._id} album={a} />)}</Row></>);
}
