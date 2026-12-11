import { askText, askConfirm } from '../utils/dialog';
import { toast } from '../utils/toast';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
const items = [['/', 'Home'], ['/search', 'Search'], ['/library', 'Your Library']];
export default function Sidebar() {
  const { playlists, createPlaylist } = useLibrary(), nav = useNavigate(), [open, setOpen] = useState(false);
  const create = async () => { const name = await askText({ title: 'Create playlist', placeholder: 'My playlist', okText: 'Create' }); if (name) try { nav(`/playlist/${(await createPlaylist(name))._id}`); } catch (e) { toast(e.message); } };
  return (<>
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="logo"><span className="dot" />Wavely</div>
      <nav>{items.map(([to, l]) => <NavLink key={to} to={to} end className="nav" onClick={() => setOpen(false)}>{l}</NavLink>)}
        <button className="nav" onClick={create}>＋ Create Playlist</button>
        <NavLink to="/library?tab=liked" className="nav">♥ Liked Songs</NavLink>
        <NavLink to="/library?tab=recent" className="nav">Recently Played</NavLink></nav>
      <h4>Playlists</h4>
      <div className="pl-list">{playlists.map((p) => <NavLink key={p._id} to={`/playlist/${p._id}`} className="nav sm">{p.name}</NavLink>)}</div>
    </aside>
    <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
    <nav className="bottomnav">{items.map(([to, l]) => <NavLink key={to} to={to} end>{l.replace('Your ', '')}</NavLink>)}<NavLink to="/profile">Profile</NavLink></nav>
  </>);
}
