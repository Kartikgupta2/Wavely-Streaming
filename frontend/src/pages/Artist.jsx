import { toast } from '../utils/toast';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import { api } from '../services/api';
import { usePlayer } from '../context/PlayerContext';
import SongRow from '../components/SongRow';
import Art from '../components/Art';
import { Row, AlbumCard } from '../components/Cards';
export default function Artist() {
  const { id } = useParams(), { playList } = usePlayer(), [fol, setFol] = useState(false);
  const { data, loading, error } = useFetch(() => api.get(`/artists/${id}`), [id]);
  if (loading) return <p className="muted">Loading…</p>; if (error) return <p className="err">{error}</p>;
  const { artist, popular, albums, singles } = data;
  const toggle = () => api[fol ? 'del' : 'post'](`/library/artists/${id}`).then(() => setFol(!fol)).catch((e) => toast(e.message));
  return (<><div className="hero"><Art src={artist.image} name={artist.name} round className="hero-art" /><div><small>ARTIST</small><h1>{artist.name}</h1><p className="muted">{artist.monthlyListeners?.toLocaleString()} monthly listeners · {artist.genres?.join(', ')}</p></div></div>
    <div className="actions"><button className="big" onClick={() => playList(popular)} aria-label="Play artist">▶</button><button className="chip" onClick={toggle}>{fol ? 'Following' : 'Follow'}</button></div>
    <h2>Popular</h2>{popular.map((s, i) => <SongRow key={s._id} song={s} n={i + 1} list={popular} />)}
    {albums.length > 0 && <Row title="Albums">{albums.map((a) => <AlbumCard key={a._id} album={{ ...a, artist }} />)}</Row>}
    {singles.length > 0 && <Row title="Singles">{singles.map((a) => <AlbumCard key={a._id} album={{ ...a, artist }} />)}</Row>}</>);
}
