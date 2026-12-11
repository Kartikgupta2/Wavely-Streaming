const r = require('express').Router(), c = require('../controllers/catalogController');
r.get('/', c.albums); r.get('/:id', c.album); module.exports = r;
