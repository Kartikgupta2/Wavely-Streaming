const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { asyncHandler, fail } = require('../utils/helpers');
exports.protect = asyncHandler(async (req, res, next) => {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Bearer ')) throw fail(401, 'Not authenticated');
  let payload;
  try { payload = jwt.verify(h.slice(7), process.env.JWT_SECRET); }
  catch { throw fail(401, 'Invalid or expired token'); }
  const user = await User.findById(payload.id);
  if (!user) throw fail(401, 'User no longer exists');
  req.user = user;
  next();
});
