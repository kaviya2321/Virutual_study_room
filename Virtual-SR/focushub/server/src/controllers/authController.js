const authService = require('../services/authService');

const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const result = await authService.register({ username, email, password });
    res.status(201).json(result);
  } catch (err) { next(err); }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login({ email, password });
    res.json(result);
  } catch (err) { next(err); }
};

const logout = (req, res) => {
  // JWT is stateless — client clears token; server acknowledges
  res.json({ message: 'Logged out successfully' });
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    await authService.forgotPassword({ email, clientUrl });
    // Always return same response — prevent enumeration (SECURITY-12)
    res.json({ message: 'If that email exists, a reset link has been sent.' });
  } catch (err) { next(err); }
};

const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;
    await authService.resetPassword({ token, newPassword });
    res.json({ message: 'Password reset successful.' });
  } catch (err) { next(err); }
};

const getMe = async (req, res, next) => {
  try {
    const user = await authService.getMe(req.user.id);
    res.json({ user });
  } catch (err) { next(err); }
};

module.exports = { register, login, logout, forgotPassword, resetPassword, getMe };
