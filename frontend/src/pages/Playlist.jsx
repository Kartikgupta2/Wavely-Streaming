import { askText, askConfirm } from '../utils/dialog';
import { toast } from '../utils/toast';
import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { playlistService } from '../services/playlistService';
import { api } from '../services/api';
import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import SongRow from '../components/SongRow';
import Art from '../components/Art';
import { total } from '../utils/format';
export default function Playlist() {
  const { id } = useParams(), nav = useNavigate(), { refreshPlaylists } = useLibrary(), { playList } = usePlayer();
  const { data, loading, error, reload } = useFetch(() => playlistService.get(id), [id]);
  if (loading && !data) return <p className="muted">Loading…</p>;
  if (error) return <p className="err">{error}</p>;
  const { playlist: p, isOwner } = data, songs = p.songs;
  const save = async (body) => { try { await playlistService.update(id, body); await reload(); refreshPlaylists(); } catch (e) { toast(e.message); } };
  const move = (i, d) => { const ids = songs.map((s) => s._id); [ids[i], ids[i + d]] = [ids[i + d], ids[i]]; save({ songs: ids }); };
  const edit = async () => { const name = await askText({ title: 'Rename playlist', value: p.name, okText: 'Next' }); if (name === null) return; const description = await askText({ title: 'Description (optional)', value: p.description || '', required: false, maxLength: 300, okText: 'Save' }); if (description === null) return; save({ name, description }); };
  const del = async () => { if (await askConfirm({ title: 'Delete playlist?', message: `“${p.name}” will be removed from your library.`, okText: 'Delete', danger: true })) { await playlistService.remove(id); await refreshPlaylists(); nav('/library'); } };
  const toggleSave = (m) => api[m](`/playlists/${id}/save`).then(() => toast(m === 'post' ? 'Saved to your library' : 'Removed from library')).catch((e) => toast(e.message));
  return (<><div className="hero"><Art src={p.cover || songs[0]?.cover} name={p.name} className="hero-art" /><div><small>PLAYLIST</small><h1>{p.name}</h1><p className="muted">{p.description}</p><p className="muted">{songs.length} songs · {total(songs.reduce((a, s) => a + s.duration, 0))}</p></div></div>
    <div className="actions"><button className="big" onClick={() => playList(songs)} disabled={!songs.length} aria-label="Play playlist">▶</button>
      {isOwner ? <><button className="chip" onClick={edit}>Edit</button><button className="chip" onClick={() => save({ isPublic: !p.isPublic })}>{p.isPublic ? 'Public' : 'Private'}</button><button className="chip danger" onClick={del}>Delete</button></>
        : <><button className="chip" onClick={() => toggleSave('post')}>Save</button><button className="chip" onClick={() => toggleSave('del')}>Unsave</button></>}</div>
    {!songs.length && <p className="muted">This playlist is empty. Use “+ Playlist” on any song to add it.</p>}
    {songs.map((s, i) => <SongRow key={s._id} song={s} n={i + 1} list={songs} actions={isOwner && <span className="mv">
      <button className="ghost" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">▲</button><button className="ghost" disabled={i === songs.length - 1} onClick={() => move(i, 1)} aria-label="Move down">▼</button>
      <button className="ghost" onClick={() => playlistService.update(id, { songs: songs.filter((x) => x._id !== s._id).map((x) => x._id) }).then(reload)} aria-label="Remove">✕</button></span>} />)}</>);
}
