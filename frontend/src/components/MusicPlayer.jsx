import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePlayer } from '../context/PlayerContext';
import { useLibrary } from '../context/LibraryContext';
import Art from './Art';
import Queue from './Queue';
import NowPlaying from './NowPlaying';
import { fmt } from '../utils/format';
export default function MusicPlayer() {
  const p = usePlayer(), { liked, toggleLike } = useLibrary(), [showQ, setQ] = useState(false), [full, setFull] = useState(false), s = p.song;
  return (<>
    {showQ && <Queue onClose={() => setQ(false)} />}
    {full && <NowPlaying onClose={() => setFull(false)} />}
    <footer className="player">
      <div className="now">{s ? <><button className="ghost artbtn" onClick={() => setFull(true)} aria-label="Open now playing"><Art src={s.cover} name={s.title} className="now-art" /></button>
        <div><b>{s.title} {p.playing && <i className="eq"><b /><b /><b /></i>}</b><Link to={`/artist/${s.artist?._id}`}>{s.artist?.name}</Link></div>
        <button className={`like ${liked.has(s._id) ? 'on' : ''}`} onClick={() => toggleLike(s._id)} aria-label="Like">{liked.has(s._id) ? '♥' : '♡'}</button></>
        : <span className="muted">Choose a song to start listening</span>}</div>
      <div className="ctl">
        <div className="btns">
          <button className={`tg ${p.shuffle ? 'on' : ''}`} onClick={() => p.setShuffle(!p.shuffle)} aria-pressed={p.shuffle} title="Shuffle">⇄</button>
          <button onClick={p.prev} disabled={!s} aria-label="Previous">⏮</button>
          <button className={`pp ${p.playing ? 'pulse' : ''}`} onClick={p.toggle} disabled={!s} aria-label={p.playing ? 'Pause' : 'Play'}>{p.playing ? '❚❚' : '▶'}</button>
          <button onClick={p.next} disabled={!s} aria-label="Next">⏭</button>
          <button className={`tg ${p.repeat !== 'off' ? 'on' : ''}`} onClick={p.cycleRepeat} title={`Repeat: ${p.repeat}`}>{p.repeat === 'one' ? '↻1' : '↻'}</button>
        </div>
        <div className="seek"><span>{fmt(p.time)}</span>
          <input type="range" min="0" max={p.duration || 0} step="0.5" value={Math.min(p.time, p.duration || 0)} onChange={(e) => p.seek(+e.target.value)} disabled={!s} aria-label="Seek" />
          <span>{fmt(p.duration)}</span></div>
        {p.error && <div className="perr" role="alert">{p.error}</div>}
      </div>
      <div className="vol"><button className="ghost" onClick={() => setFull(true)} disabled={!s} title="Full screen">⤢</button><button className="ghost" onClick={() => setQ(!showQ)}>Queue</button>
        <button className="ghost" onClick={() => p.setMuted(!p.muted)} aria-label="Mute">{p.muted || p.volume === 0 ? '🔇' : '🔊'}</button>
        <input type="range" min="0" max="1" step="0.01" value={p.muted ? 0 : p.volume} onChange={(e) => { p.setMuted(false); p.setVolume(+e.target.value); }} aria-label="Volume" /></div>
    </footer></>);
}
