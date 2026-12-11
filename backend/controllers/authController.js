const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { asyncHandler, ok, fail, validateAuth } = require('../utils/helpers');
const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
exports.register = asyncHandler(async (req, res) => {
  const errs = validateAuth(req.body, true);
  if (errs.length) throw fail(400, errs.join(', '));
  const { name, email, password } = req.body;
  if (await User.findOne({ email: email.toLowerCase() })) throw fail(409, 'Email already registered');
  const user = await User.create({ name, email, password });
  ok(res, { token: sign(user._id), user }, 201);
});
exports.login = asyncHandler(async (req, res) => {
  const errs = validateAuth(req.body, false);
  if (errs.length) throw fail(400, errs.join(', '));
  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) throw fail(401, 'Invalid email or password');
  ok(res, { token: sign(user._id), user });
});
exports.me = asyncHandler(async (req, res) => ok(res, { user: req.user }));
