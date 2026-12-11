const r = require('express').Router(), c = require('../controllers/authController'), { protect } = require('../middleware/authMiddleware');
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false, message: { success: false, message: 'Too many attempts, try again later' } });
r.post('/register', limiter, c.register); r.post('/login', limiter, c.login); r.get('/me', protect, c.me);
module.exports = r;
