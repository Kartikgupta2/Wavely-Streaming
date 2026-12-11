import { useState } from 'react';
export default function Art({ src, name = '?', round = false, className = '' }) {
  const [bad, setBad] = useState(false);
  const h = [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return bad || !src
    ? <div className={`art ${className}`} style={{ background: `linear-gradient(135deg,hsl(${h},60%,45%),hsl(${(h + 60) % 360},60%,22%))`, borderRadius: round ? '50%' : undefined }}>{name[0]}</div>
    : <img className={`art ${className}`} src={src} alt="" loading="lazy" onError={() => setBad(true)} style={round ? { borderRadius: '50%' } : undefined} />;
}
