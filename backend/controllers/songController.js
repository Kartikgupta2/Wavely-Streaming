const Song = require('../models/Song'), Artist = require('../models/Artist'), Album = require('../models/Album'), Playlist = require('../models/Playlist');
const User = require('../models/User');
const { asyncHandler, ok, fail, escapeRegex } = require('../utils/helpers');
const pop = (q) => q.populate('artist', 'name image').populate('album', 'title cover');
exports.list = asyncHandler(async (req, res) => {
  const page = Math.max(1, +req.query.page || 1), limit = Math.min(50, +req.query.limit || 30);
  const filter = req.query.genre ? { genre: req.query.genre } : {};
  const [songs, total] = await Promise.all([pop(Song.find(filter).sort('-createdAt').skip((page - 1) * limit).limit(limit)), Song.countDocuments(filter)]);
  ok(res, { songs, page, total });
});
exports.trending = asyncHandler(async (req, res) => ok(res, { songs: await pop(Song.find().sort('-plays').limit(+req.query.limit || 12)) }));
exports.getOne = asyncHandler(async (req, res) => {
  const song = await pop(Song.findById(req.params.id));
  if (!song) throw fail(404, 'Song not found');
  ok(res, { song });
});
// Searches songs (title/genre/artist), artists, albums and playlists in one call
exports.search = asyncHandler(async (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) return ok(res, { songs: [], artists: [], albums: [], playlists: [] });
  const rx = new RegExp(escapeRegex(q), 'i');
  const artists = await Artist.find({ $or: [{ name: rx }, { genres: rx }] }).limit(10);
  const ids = artists.map((a) => a._id);
  const [songs, albums, playlists] = await Promise.all([
    pop(Song.find({ $or: [{ title: rx }, { genre: rx }, { artist: { $in: ids } }] }).sort('-plays').limit(20)),
    Album.find({ $or: [{ title: rx }, { artist: { $in: ids } }] }).populate('artist', 'name').limit(10),
    Playlist.find({ name: rx, $or: [{ isPublic: true }, { owner: null }] }).limit(10),
  ]);
  ok(res, { songs, artists, albums, playlists });
});

// Personalised picks: genres of the user's liked songs, minus songs already liked; falls back to trending
exports.recommended = asyncHandler(async (req, res) => {
  const u = await User.findById(req.user._id).populate('likedSongs', 'genre');
  const likedIds = u.likedSongs.map((s) => s._id);
  const genres = [...new Set(u.likedSongs.map((s) => s.genre).filter(Boolean))];
  const filter = genres.length ? { genre: { $in: genres }, _id: { $nin: likedIds } } : {};
  ok(res, { songs: await pop(Song.find(filter).sort('-plays').limit(12)), basedOn: genres });
});
