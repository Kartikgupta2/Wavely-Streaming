const User = require('../models/User'), Song = require('../models/Song'), Album = require('../models/Album'), Artist = require('../models/Artist'), History = require('../models/ListeningHistory');
const { asyncHandler, ok, fail } = require('../utils/helpers');
const toggle = (Model, field, label, add) => asyncHandler(async (req, res) => {
  const id = req.params.id || req.params.songId;
  if (add && !(await Model.exists({ _id: id }))) throw fail(404, `${label} not found`);
  await User.updateOne({ _id: req.user._id }, add ? { $addToSet: { [field]: id } } : { $pull: { [field]: id } });
  ok(res, { message: add ? `${label} added` : `${label} removed` });
});
exports.likedSongs = asyncHandler(async (req, res) => {
  const u = await User.findById(req.user._id).populate({ path: 'likedSongs', populate: [{ path: 'artist', select: 'name image' }, { path: 'album', select: 'title cover' }] });
  ok(res, { songs: u.likedSongs });
});
exports.like = toggle(Song, 'likedSongs', 'Song', true);
exports.unlike = toggle(Song, 'likedSongs', 'Song', false);
exports.saveAlbum = toggle(Album, 'savedAlbums', 'Album', true);
exports.removeAlbum = toggle(Album, 'savedAlbums', 'Album', false);
exports.follow = toggle(Artist, 'followedArtists', 'Artist', true);
exports.unfollow = toggle(Artist, 'followedArtists', 'Artist', false);
exports.savedAlbums = asyncHandler(async (req, res) => ok(res, { albums: (await User.findById(req.user._id).populate({ path: 'savedAlbums', populate: { path: 'artist', select: 'name' } })).savedAlbums }));
exports.followedArtists = asyncHandler(async (req, res) => ok(res, { artists: (await User.findById(req.user._id).populate('followedArtists')).followedArtists }));
exports.recentlyPlayed = asyncHandler(async (req, res) => {
  const items = await History.find({ user: req.user._id }).sort('-playedAt').limit(50).populate({ path: 'song', populate: [{ path: 'artist', select: 'name image' }, { path: 'album', select: 'title cover' }] });
  const seen = new Set(), songs = [];
  for (const h of items) if (h.song && !seen.has(String(h.song._id))) { seen.add(String(h.song._id)); songs.push(h.song); } // dedupe, newest first
  ok(res, { songs: songs.slice(0, 20) });
});
exports.recordPlay = asyncHandler(async (req, res) => {
  const song = await Song.findByIdAndUpdate(req.params.songId, { $inc: { plays: 1 } });
  if (!song) throw fail(404, 'Song not found');
  await History.create({ user: req.user._id, song: song._id });
  ok(res, { message: 'Play recorded' }, 201);
});
exports.addSearch = asyncHandler(async (req, res) => {
  const q = (req.body.q || '').trim().slice(0, 60);
  if (!q) throw fail(400, 'q is required');
  const hist = [q, ...req.user.searchHistory.filter((x) => x !== q)].slice(0, 10);
  await User.updateOne({ _id: req.user._id }, { searchHistory: hist });
  ok(res, { searchHistory: hist });
});
exports.getSearch = asyncHandler(async (req, res) => ok(res, { searchHistory: req.user.searchHistory }));
exports.clearSearch = asyncHandler(async (req, res) => { await User.updateOne({ _id: req.user._id }, { searchHistory: [] }); ok(res, { searchHistory: [] }); });
