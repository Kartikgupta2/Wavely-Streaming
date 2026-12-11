const User = require('../models/User');
const { asyncHandler, ok, fail, validateAuth } = require('../utils/helpers');
exports.getProfile = asyncHandler(async (req, res) => ok(res, { user: req.user }));
exports.updateProfile = asyncHandler(async (req, res) => {
  const u = await User.findById(req.user._id).select('+password');
  const { name, email, avatar, password, currentPassword } = req.body;
  if (name !== undefined) u.name = name;
  if (avatar !== undefined) u.avatar = avatar;
  if (email !== undefined && email.toLowerCase() !== u.email) {
    if (validateAuth({ email, password: 'x'.repeat(8) }, false).length) throw fail(400, 'A valid email is required');
    if (await User.exists({ email: email.toLowerCase() })) throw fail(409, 'Email already in use');
    u.email = email;
  }
  if (password) {
    if (password.length < 8) throw fail(400, 'Password must be at least 8 characters');
    if (!currentPassword || !(await u.comparePassword(currentPassword))) throw fail(401, 'Current password is incorrect');
    u.password = password;
  }
  await u.save();
  ok(res, { user: u });
});
