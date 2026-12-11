import { askText, askConfirm } from '../utils/dialog';
import { toast } from '../utils/toast';
import { useSearchParams, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { api } from '../services/api';
import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import SongRow from '../components/SongRow';
import { Row, AlbumCard, ArtistCard, PlaylistCard } from '../components/Cards';
const tabs = [['playlists', 'Playlists'], ['liked', 'Liked Songs'], ['recent', 'Recently Played'], ['albums', 'Albums'], ['artists', 'Artists']];
export default function Library() {
  const [sp, setSp] = useSearchParams(), tab = sp.get('tab') || 'playlists', { playlists, createPlaylist, liked } = useLibrary(), { playList } = usePlayer(), nav = useNavigate();
  const { data, loading, error } = useFetch(() => tab === 'playlists' ? api.get('/playlists').then((d) => ({ saved: d.saved })) : api.get(`/library/${{ liked: 'liked-songs', recent: 'recently-played', albums: 'albums', artists: 'artists' }[tab]}`), [tab, liked.size]);
  const create = async () => { const n = await askText({ title: 'Create playlist', placeholder: 'My playlist', okText: 'Create' }); if (n) try { nav(`/playlist/${(await createPlaylist(n))._id}`); } catch (e) { toast(e.message); } };
  return (<><h1>Your Library</h1><div className="chips">{tabs.map(([k, l]) => <button key={k} className={`chip ${tab === k ? 'on' : ''}`} onClick={() => setSp({ tab: k })}>{l}</button>)}</div>
    {loading && <p className="muted">Loading…</p>}{error && <p className="err">{error}</p>}
    {tab === 'playlists' && <><button className="primary" onClick={create}>＋ Create playlist</button>
      <Row title="Created by you">{playlists.map((p) => <PlaylistCard key={p._id} playlist={p} />)}</Row>
      {data?.saved?.length > 0 && <Row title="Saved">{data.saved.map((p) => <PlaylistCard key={p._id} playlist={p} />)}</Row>}</>}
    {data?.songs && (data.songs.length ? <><button className="big" onClick={() => playList(data.songs)} aria-label="Play all">▶</button>{data.songs.map((s, i) => <SongRow key={s._id} song={s} n={i + 1} list={data.songs} />)}</> : <p className="muted">Nothing here yet. Like songs with ♡ and they will show up.</p>)}
    {data?.albums && (data.albums.length ? <div className="grid">{data.albums.map((a) => <AlbumCard key={a._id} album={a} />)}</div> : <p className="muted">No saved albums yet.</p>)}
    {data?.artists && (data.artists.length ? <div className="grid">{data.artists.map((a) => <ArtistCard key={a._id} artist={a} />)}</div> : <p className="muted">You are not following any artists yet.</p>)}</>);
}
