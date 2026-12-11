import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Art from '../components/Art';
const TILES = [['Bollywood', 'album-Dil Ki Baatein'], ['Punjabi', 'album-Chakk De Dhol'], ['English Pop', 'album-Midnight Skyline'], ['Lo-fi', 'album-Chai & Lofi'], ['Hip-Hop', 'album-Concrete Poems'], ['Indie', 'album-Safarnama'], ['Rock', 'album-Fast Lane'], ['Electronic', 'album-Neon City'], ['Romance', 'album-Baarish Wali Shaam']];
function AuthForm({ register }) {
  const { login, register: reg } = useAuth(), nav = useNavigate(), loc = useLocation();
  const [f, setF] = useState({ name: '', email: '', password: '' }), [err, setErr] = useState(''), [busy, setBusy] = useState(false), [show, setShow] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    if (register && f.name.trim().length < 2) return setErr('Name must be at least 2 characters');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return setErr('Enter a valid email');
    if (f.password.length < 8) return setErr('Password must be at least 8 characters');
    setBusy(true);
    try { register ? await reg(f.name, f.email, f.password) : await login(f.email, f.password); nav(loc.state?.from?.pathname || '/', { replace: true }); }
    catch (e2) { setErr(e2.message); } finally { setBusy(false); }
  };
  const demo = async () => { setErr(''); setBusy(true);
    try { try { await login('demo@wavely.app', 'Demo@12345'); } catch { await reg('Demo Listener', 'demo@wavely.app', 'Demo@12345'); } nav('/', { replace: true }); }
    catch (e2) { setErr(e2.message); } finally { setBusy(false); } };
  return (<div className="split">
    <aside className="showcase"><div className="logo"><span className="dot" />Wavely</div>
      <h1>Every mood.<br />Every language.<br /><span className="glow">One playlist.</span></h1>
      <p>Bollywood, Punjabi, Hollywood-style hits, indie and lo-fi, all in one place.</p>
      <ul className="perks"><li>🎧 Full player with queue, shuffle, repeat and sleep timer</li><li>❤️ Like songs and build your own playlists</li><li>✨ Picks recommended from what you like</li></ul>
      <div className="collage">{TILES.map(([l, s], i) => <div key={l} className="tile" style={{ animationDelay: `${i * 0.15}s` }}><Art src={`https://picsum.photos/seed/${encodeURIComponent(s)}/400/400`} name={l} className="tile-art" /><span>{l}</span></div>)}</div></aside>
    <div className="formside"><form className="authbox" onSubmit={submit} noValidate>
      <h2>{register ? 'Create your account' : 'Welcome back'}</h2><p className="muted">{register ? 'Start listening in under a minute.' : 'Log in to continue listening.'}</p>
      {register && <label>Name<input value={f.name} onChange={set('name')} autoComplete="name" placeholder="Your name" /></label>}
      <label>Email<input type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" /></label>
      <label>Password<span className="pw"><input type={show ? 'text' : 'password'} value={f.password} onChange={set('password')} autoComplete={register ? 'new-password' : 'current-password'} placeholder="At least 8 characters" /><button type="button" className="ghost" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></span></label>
      {err && <div className="err" role="alert">{err}</div>}
      <button className="primary" disabled={busy}>{busy ? 'Please wait…' : register ? 'Sign up free' : 'Log in'}</button>
      {!register && <button type="button" className="chip demo" onClick={demo} disabled={busy}>✨ Try the demo account</button>}
      <p className="muted">{register ? <>Already have an account? <Link to="/login">Log in</Link></> : <>New here? <Link to="/register">Sign up</Link></>}</p>
    </form></div></div>);
}
export const Login = () => <AuthForm />;
export const Register = () => <AuthForm register />;
