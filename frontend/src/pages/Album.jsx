import { toast } from '../utils/toast';
import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import { api } from '../services/api';
import { usePlayer } from '../context/PlayerContext';
import SongRow from '../components/SongRow';
import Art from '../components/Art';
import { total } from '../utils/format';
export default function Album() {
  const { id } = useParams(), { playList } = usePlayer(), [saved, setSaved] = useState(false);
  const { data, loading, error } = useFetch(() => api.get(`/albums/${id}`), [id]);
  if (loading) return <p className="muted">Loading…</p>; if (error) return <p className="err">{error}</p>;
  const { album, songs, totalDuration } = data;
  const toggle = () => api[saved ? 'del' : 'post'](`/library/albums/${id}`).then(() => setSaved(!saved)).catch((e) => toast(e.message));
  return (<><div className="hero"><Art src={album.cover} name={album.title} className="hero-art" /><div><small>{album.type.toUpperCase()}</small><h1>{album.title}</h1>
    <p className="muted"><Link to={`/artist/${album.artist._id}`}>{album.artist.name}</Link> · {new Date(album.releaseDate).toLocaleDateString()} · {songs.length} songs, {total(totalDuration)}</p></div></div>
    <div className="actions"><button className="big" onClick={() => playList(songs)} aria-label="Play album">▶</button><button className="chip" onClick={toggle}>{saved ? 'Remove from library' : 'Save album'}</button></div>
    {songs.map((s, i) => <SongRow key={s._id} song={s} n={i + 1} list={songs} />)}</>);
}
