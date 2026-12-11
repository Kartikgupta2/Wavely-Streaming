const Artist = require('../models/Artist'), Album = require('../models/Album'), Song = require('../models/Song');
const { asyncHandler, ok, fail } = require('../utils/helpers');
exports.artists = asyncHandler(async (req, res) => ok(res, { artists: await Artist.find().sort('-monthlyListeners').limit(+req.query.limit || 20) }));
exports.artist = asyncHandler(async (req, res) => {
  const artist = await Artist.findById(req.params.id);
  if (!artist) throw fail(404, 'Artist not found');
  const [popular, albums] = await Promise.all([
    Song.find({ artist: artist._id }).sort('-plays').limit(10).populate('artist', 'name image').populate('album', 'title cover'),
    Album.find({ artist: artist._id }).sort('-releaseDate'),
  ]);
  ok(res, { artist, popular, albums: albums.filter((a) => a.type === 'album'), singles: albums.filter((a) => a.type === 'single') });
});
exports.albums = asyncHandler(async (req, res) => ok(res, { albums: await Album.find().sort('-releaseDate').populate('artist', 'name').limit(+req.query.limit || 20) }));
exports.album = asyncHandler(async (req, res) => {
  const album = await Album.findById(req.params.id).populate('artist', 'name image');
  if (!album) throw fail(404, 'Album not found');
  const songs = await Song.find({ album: album._id }).populate('artist', 'name image').populate('album', 'title cover');
  ok(res, { album, songs, totalDuration: songs.reduce((s, x) => s + x.duration, 0) });
});
