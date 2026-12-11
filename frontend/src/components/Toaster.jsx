import { useEffect, useState } from 'react';
export default function Toaster() {
  const [list, setList] = useState([]);
  useEffect(() => {
    const h = (e) => { const id = Date.now() + Math.random(); setList((x) => [...x, { id, ...e.detail }]); setTimeout(() => setList((x) => x.filter((i) => i.id !== id)), 3000); };
    window.addEventListener('wv-toast', h); return () => window.removeEventListener('wv-toast', h);
  }, []);
  return <div className="toasts" aria-live="polite">{list.map((i) => <div key={i.id} className={`toast ${i.type}`}>{i.m}</div>)}</div>;
}
