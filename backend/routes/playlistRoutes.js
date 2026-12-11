const r = require('express').Router(), c = require('../controllers/playlistController'), { protect } = require('../middleware/authMiddleware');
r.use(protect);
r.route('/').post(c.create).get(c.list);
r.route('/:id').get(c.getOne).put(c.update).delete(c.remove);
r.route('/:id/save').post(c.save).delete(c.unsave);
r.route('/:id/songs/:songId').post(c.addSong).delete(c.removeSong);
module.exports = r;
