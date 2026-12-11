import { Link } from 'react-router-dom';
import Art from './Art';
const Base = ({ to, src, title, sub, round }) => <Link to={to} className="card"><Art src={src} name={title} round={round} className="card-art" /><b>{title}</b><span>{sub}</span></Link>;
export const AlbumCard = ({ album }) => <Base to={`/album/${album._id}`} src={album.cover} title={album.title} sub={`${new Date(album.releaseDate).getFullYear()} · ${album.artist?.name || ''}`} />;
export const PlaylistCard = ({ playlist }) => <Base to={`/playlist/${playlist._id}`} src={playlist.cover} title={playlist.name} sub={playlist.description || `${playlist.songs?.length || 0} songs`} />;
export const ArtistCard = ({ artist }) => <Base to={`/artist/${artist._id}`} src={artist.image} title={artist.name} sub="Artist" round />;
export const SongCard = ({ song, onPlay }) => <button className="card" onClick={onPlay}><div className="artwrap"><Art src={song.cover || song.album?.cover} name={song.title} className="card-art" /><span className="fab">▶</span></div><b>{song.title}</b><span>{song.artist?.name}</span></button>;
export const Row = ({ title, children }) => <section><h2>{title}</h2><div className="grid">{children}</div></section>;
