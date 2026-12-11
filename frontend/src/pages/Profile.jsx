import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
export default function Profile() {
  const { user, updateProfile, logout } = useAuth(), [f, setF] = useState({ name: user.name, email: user.email, currentPassword: '', password: '' }), [msg, setMsg] = useState(''), [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => { e.preventDefault(); setMsg(''); setErr(''); const body = { name: f.name, email: f.email }; if (f.password) { body.password = f.password; body.currentPassword = f.currentPassword; }
    try { await updateProfile(body); setMsg('Profile updated'); setF({ ...f, password: '', currentPassword: '' }); } catch (e2) { setErr(e2.message); } };
  return (<><h1>Profile</h1><form className="authbox flat" onSubmit={submit}>
    <label>Name<input value={f.name} onChange={set('name')} /></label><label>Email<input type="email" value={f.email} onChange={set('email')} /></label>
    <label>Current password<input type="password" value={f.currentPassword} onChange={set('currentPassword')} autoComplete="current-password" /></label>
    <label>New password (optional)<input type="password" value={f.password} onChange={set('password')} autoComplete="new-password" /></label>
    {err && <div className="err" role="alert">{err}</div>}{msg && <div className="ok">{msg}</div>}
    <button className="primary">Save changes</button><button type="button" className="chip danger" onClick={logout}>Log out</button></form></>);
}
