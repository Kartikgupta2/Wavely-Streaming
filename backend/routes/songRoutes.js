const r = require('express').Router(), c = require('../controllers/songController'), { protect } = require('../middleware/authMiddleware');
r.get('/', c.list); r.get('/search', c.search); r.get('/trending', c.trending); r.get('/recommended', protect, c.recommended); r.get('/:id', c.getOne);
module.exports = r;
