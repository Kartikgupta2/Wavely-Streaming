import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Navbar() {
  const nav = useNavigate(), { user, logout } = useAuth(), [open, setOpen] = useState(false);
  return (<div className="topbar">
    <div className="navbtns"><button onClick={() => nav(-1)} aria-label="Back">‹</button><button onClick={() => nav(1)} aria-label="Forward">›</button></div>
    <div className="umenu"><button className="user" onClick={() => setOpen(!open)} aria-expanded={open}><span className="avatar">{user.name[0].toUpperCase()}</span>{user.name.split(' ')[0]} ▾</button>
      {open && <div className="dropdown"><button onClick={() => { setOpen(false); nav('/profile'); }}>Profile</button><button onClick={logout}>Log out</button></div>}</div></div>);
}
