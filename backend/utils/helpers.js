exports.asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
exports.ok = (res, data, status = 200) => res.status(status).json({ success: true, data });
exports.fail = (status, message) => Object.assign(new Error(message), { status });
exports.escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
exports.validateAuth = ({ name, email, password }, isRegister) => {
  const errs = [];
  if (isRegister && (!name || name.trim().length < 2)) errs.push('Name must be at least 2 characters');
  if (!email || !EMAIL.test(email)) errs.push('A valid email is required');
  if (!password || password.length < 8) errs.push('Password must be at least 8 characters');
  return errs;
};
