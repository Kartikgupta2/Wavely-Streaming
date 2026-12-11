import { useEffect, useRef, useState } from 'react';
export default function DialogHost() {
  const [d, setD] = useState(null), [val, setVal] = useState(''), inp = useRef(null);
  useEffect(() => { const h = (e) => { setD(e.detail); setVal(e.detail.value || ''); }; window.addEventListener('wv-dialog', h); return () => window.removeEventListener('wv-dialog', h); }, []);
  useEffect(() => { if (d?.kind === 'text') setTimeout(() => inp.current?.focus(), 30); }, [d]);
  if (!d) return null;
  const cancel = () => { d.resolve(d.kind === 'text' ? null : false); setD(null); };
  const submit = (e) => {
    e.preventDefault();
    if (d.kind === 'text') { const t = val.trim(); if (!t && d.required !== false) return; d.resolve(t); } else d.resolve(true);
    setD(null);
  };
  return (<div className="dlg-back" onMouseDown={(e) => e.target === e.currentTarget && cancel()}>
    <form className="dlg" role="dialog" aria-modal="true" aria-label={d.title} onSubmit={submit} onKeyDown={(e) => e.key === 'Escape' && cancel()}>
      <h3>{d.title}</h3>{d.message && <p className="muted">{d.message}</p>}
      {d.kind === 'text' && <input ref={inp} value={val} onChange={(e) => setVal(e.target.value)} placeholder={d.placeholder || ''} maxLength={d.maxLength || 80} aria-label={d.title} />}
      <div className="dlg-actions"><button type="button" className="chip" onClick={cancel}>Cancel</button><button className={`primary dlg-ok ${d.danger ? 'danger' : ''}`}>{d.okText || 'OK'}</button></div>
    </form></div>);
}
