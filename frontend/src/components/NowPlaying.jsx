import { useEffect, useState } from 'react';
import { usePlayer } from '../context/PlayerContext';
import { useLibrary } from '../context/LibraryContext';
import Art from './Art';
import { fmt } from '../utils/format';
export default function NowPlaying({ onClose }) {
  const p = usePlayer(), { liked, toggleLike } = useLibrary(), s = p.song, [mins, setMins] = useState(0);
  useEffect(() => { const h = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, [onClose]);
  if (!s) return null;
  const up = p.queue.slice(p.index + 1, p.index + 6);
  return (<div className="np" role="dialog" aria-label="Now playing">
    <div className="np-bg" style={{ backgroundImage: s.cover ? `url(${s.cover})` : 'none' }} />
    <button className="ghost np-close" onClick={onClose}>⌄ Close</button>
    <div className="np-body">
      <div className={`np-art ${p.playing ? 'spin' : ''}`}><Art src={s.cover} name={s.title} round className="np-img" /></div>
      <div className="np-info"><small>NOW PLAYING</small><h1>{s.title}</h1><p className="muted">{s.artist?.name} · {s.genre}</p>
        <div className="vizbars" aria-hidden="true">{Array.from({ length: 32 }).map((_, i) => <i key={i} style={{ animationDelay: `${((i * 37) % 100) / 100}s`, animationPlayState: p.playing ? 'running' : 'paused' }} />)}</div>
        <div className="seek big-seek"><span>{fmt(p.time)}</span><input type="range" min="0" max={p.duration || 0} step="0.5" value={Math.min(p.time, p.duration || 0)} onChange={(e) => p.seek(+e.target.value)} aria-label="Seek" /><span>{fmt(p.duration)}</span></div>
        <div className="btns np-btns">
          <button className={`tg ${p.shuffle ? 'on' : ''}`} onClick={() => p.setShuffle(!p.shuffle)} aria-label="Shuffle">⇄</button>
          <button onClick={p.prev} aria-label="Previous">⏮</button>
          <button className="pp" onClick={p.toggle} aria-label={p.playing ? 'Pause' : 'Play'}>{p.playing ? '❚❚' : '▶'}</button>
          <button onClick={p.next} aria-label="Next">⏭</button>
          <button className={`tg ${p.repeat !== 'off' ? 'on' : ''}`} onClick={p.cycleRepeat} aria-label="Repeat">{p.repeat === 'one' ? '↻1' : '↻'}</button></div>
        <div className="np-row"><button className={`chip ${liked.has(s._id) ? 'on' : ''}`} onClick={() => toggleLike(s._id)}>{liked.has(s._id) ? '♥ Liked' : '♡ Like'}</button>
          <select className="addpl" value={p.sleepAt ? mins : 0} onChange={(e) => { setMins(+e.target.value); p.setSleep(+e.target.value); }} aria-label="Sleep timer">
            <option value="0">Sleep timer: off</option><option value="5">5 min</option><option value="15">15 min</option><option value="30">30 min</option><option value="60">60 min</option></select></div>
        {up.length > 0 && <div className="np-up"><h4>Up next</h4>{up.map((x) => <div key={x._id}><b>{x.title}</b><span>{x.artist?.name}</span></div>)}</div>}</div></div></div>);
}
