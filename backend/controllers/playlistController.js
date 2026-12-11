const Playlist = require('../models/Playlist'), Song = require('../models/Song'), User = require('../models/User');
const { asyncHandler, ok, fail } = require('../utils/helpers');
const full = (q) => q.populate({ path: 'songs', populate: [{ path: 'artist', select: 'name image' }, { path: 'album', select: 'title cover' }] });
const owned = async (req) => {
  const p = await Playlist.findById(req.params.id);
  if (!p) throw fail(404, 'Playlist not found');
  if (!p.owner || !p.owner.equals(req.user._id)) throw fail(403, 'You do not own this playlist');
  return p;
};
const checkSongs = async (ids) => {
  if (!Array.isArray(ids)) throw fail(400, 'songs must be an array of song ids');
  if (new Set(ids.map(String)).size !== ids.length) throw fail(400, 'Duplicate songs in playlist');
  if (await Song.countDocuments({ _id: { $in: ids } }) !== ids.length) throw fail(400, 'One or more songs do not exist');
};
exports.create = asyncHandler(async (req, res) => {
  const { name, description, isPublic, songs = [] } = req.body;
  await checkSongs(songs);
  ok(res, { playlist: await Playlist.create({ name, description, isPublic, songs, owner: req.user._id }) }, 201);
});
exports.list = asyncHandler(async (req, res) => {
  const mine = await Playlist.find({ owner: req.user._id }).sort('-updatedAt');
  const extra = req.query.featured ? await Playlist.find({ featured: true }) : [];
  ok(res, { playlists: mine, featured: extra, saved: await Playlist.find({ _id: { $in: req.user.savedPlaylists } }) });
});
exports.getOne = asyncHandler(async (req, res) => {
  const p = await full(Playlist.findById(req.params.id));
  if (!p) throw fail(404, 'Playlist not found');
  const mine = p.owner && p.owner.equals(req.user._id);
  if (p.owner && !p.isPublic && !mine) throw fail(403, 'This playlist is private');
  ok(res, { playlist: p, isOwner: !!mine });
});
exports.update = asyncHandler(async (req, res) => {
  const p = await owned(req);
  for (const k of ['name', 'description', 'isPublic', 'cover']) if (req.body[k] !== undefined) p[k] = req.body[k];
  if (req.body.songs !== undefined) { await checkSongs(req.body.songs); p.songs = req.body.songs; } // add/remove/reorder
  await p.save();
  ok(res, { playlist: await full(Playlist.findById(p._id)) });
});
exports.addSong = asyncHandler(async (req, res) => {
  const p = await owned(req);
  if (!(await Song.exists({ _id: req.params.songId }))) throw fail(404, 'Song not found');
  if (!p.songs.some((s) => s.equals(req.params.songId))) p.songs.push(req.params.songId);
  await p.save(); ok(res, { playlist: p });
});
exports.removeSong = asyncHandler(async (req, res) => {
  const p = await owned(req);
  p.songs = p.songs.filter((s) => !s.equals(req.params.songId));
  await p.save(); ok(res, { playlist: p });
});
exports.remove = asyncHandler(async (req, res) => {
  const p = await owned(req);
  await p.deleteOne();
  await User.updateMany({}, { $pull: { savedPlaylists: p._id } });
  ok(res, { message: 'Playlist deleted' });
});
exports.save = asyncHandler(async (req, res) => {
  if (!(await Playlist.exists({ _id: req.params.id }))) throw fail(404, 'Playlist not found');
  await User.updateOne({ _id: req.user._id }, { $addToSet: { savedPlaylists: req.params.id } });
  ok(res, { message: 'Playlist saved' });
});
exports.unsave = asyncHandler(async (req, res) => {
  await User.updateOne({ _id: req.user._id }, { $pull: { savedPlaylists: req.params.id } });
  ok(res, { message: 'Playlist removed from library' });
});
