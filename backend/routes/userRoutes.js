const r = require('express').Router(), c = require('../controllers/userController'), { protect } = require('../middleware/authMiddleware');
r.route('/profile').get(protect, c.getProfile).put(protect, c.updateProfile); module.exports = r;
