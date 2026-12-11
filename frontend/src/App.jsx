import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LibraryProvider } from './context/LibraryContext';
import { PlayerProvider } from './context/PlayerContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import MusicPlayer from './components/MusicPlayer';
import Navbar from './components/Navbar';
import Toaster from './components/Toaster';
import DialogHost from './components/DialogHost';
import { Login, Register } from './pages/Auth';
import Home from './pages/Home'; import Search from './pages/Search'; import Library from './pages/Library';
import Playlist from './pages/Playlist'; import Album from './pages/Album'; import Artist from './pages/Artist'; import Profile from './pages/Profile';
const Shell = () => { const loc = useLocation(); return (<div className="shell"><Sidebar /><main className="main"><Navbar /><div className="page" key={loc.pathname}>
  <Routes><Route path="/" element={<Home />} /><Route path="/search" element={<Search />} /><Route path="/library" element={<Library />} />
    <Route path="/playlist/:id" element={<Playlist />} /><Route path="/album/:id" element={<Album />} /><Route path="/artist/:id" element={<Artist />} />
    <Route path="/profile" element={<Profile />} /><Route path="*" element={<Navigate to="/" />} /></Routes></div></main><MusicPlayer /></div>); };
export default function App() {
  return (<AuthProvider><LibraryProvider><PlayerProvider><Toaster /><DialogHost /><Routes>
    <Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} />
    <Route path="/*" element={<ProtectedRoute><Shell /></ProtectedRoute>} /></Routes></PlayerProvider></LibraryProvider></AuthProvider>);
}
