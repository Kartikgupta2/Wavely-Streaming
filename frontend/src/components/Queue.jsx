import { usePlayer } from '../context/PlayerContext';
import Art from './Art';
export default function Queue({ onClose }) {
  const { queue, index, removeFromQueue, playList } = usePlayer();
  return (<div className="queue"><div className="qhead"><h3>Queue</h3><button className="ghost" onClick={onClose}>✕</button></div>
    {!queue.length && <p className="muted">Nothing queued. Play a song to begin.</p>}
    {queue.map((s, i) => <div key={s._id + i} className={`qitem ${i === index ? 'cur' : ''}`}>
      <button onClick={() => playList(queue, i)}><Art src={s.cover} name={s.title} className="song-art" /><div><b>{s.title}</b><span>{s.artist?.name}</span></div></button>
      {i !== index && <button className="ghost" onClick={() => removeFromQueue(i)} aria-label="Remove">✕</button>}</div>)}</div>);
}
