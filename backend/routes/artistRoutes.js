const r = require('express').Router(), c = require('../controllers/catalogController');
r.get('/', c.artists); r.get('/:id', c.artist); module.exports = r;
