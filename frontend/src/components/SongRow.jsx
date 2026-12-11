import { toast } from '../utils/toast';
import { Link } from 'react-router-dom';
import Art from './Art';
import { usePlayer } from '../context/PlayerContext';
import { useLibrary } from '../context/LibraryContext';
import { fmt } from '../utils/format';
import { playlistService } from '../services/playlistService';
export default function SongRow({ song, n, list, actions }) {
  const { song: cur, playing, play, addToQueue } = usePlayer(), { liked, toggleLike, playlists, refreshPlaylists } = useLibrary();
  const on = cur?._id === song._id, mine = playlists;
  const addTo = async (e) => { if (!e.target.value) return; try { await playlistService.addSong(e.target.value, song._id); refreshPlaylists(); toast('Added to playlist'); } catch (err) { toast(err.message); } e.target.value = ''; };
  return (
    <div className={`song ${on ? 'cur' : ''}`} onDoubleClick={() => play(song, list)}>
      <button className="num" onClick={() => play(song, list)} aria-label={on && playing ? 'Pause' : 'Play'}>{on && playing ? <i className="eq"><b /><b /><b /></i> : n}</button>
      <div className="song-main"><Art src={song.cover || song.album?.cover} name={song.title} className="song-art" />
        <div><b>{song.title}</b><Link to={`/artist/${song.artist?._id}`}>{song.artist?.name}</Link></div></div>
      <button className={`like ${liked.has(song._id) ? 'on' : ''}`} onClick={() => toggleLike(song._id)} aria-label="Like">{liked.has(song._id) ? '♥' : '♡'}</button>
      <select className="addpl" onChange={addTo} defaultValue="" aria-label="Add to playlist"><option value="">+ Playlist</option>{mine.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}</select>
      <button className="ghost hide-sm" onClick={() => addToQueue(song)} title="Add to queue">Queue</button>
      <span className="dur">{fmt(song.duration)}</span>{actions}
    </div>
  );
}
