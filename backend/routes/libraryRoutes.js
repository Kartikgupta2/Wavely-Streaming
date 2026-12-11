const r = require('express').Router(), c = require('../controllers/libraryController'), { protect } = require('../middleware/authMiddleware');
r.use(protect);
r.get('/liked-songs', c.likedSongs); r.route('/like/:songId').post(c.like).delete(c.unlike);
r.get('/recently-played', c.recentlyPlayed); r.post('/recently-played/:songId', c.recordPlay);
r.get('/albums', c.savedAlbums); r.route('/albums/:id').post(c.saveAlbum).delete(c.removeAlbum);
r.get('/artists', c.followedArtists); r.route('/artists/:id').post(c.follow).delete(c.unfollow);
r.route('/search-history').get(c.getSearch).post(c.addSearch).delete(c.clearSearch);
module.exports = r;
