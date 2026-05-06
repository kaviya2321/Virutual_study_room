const bcrypt = require('bcryptjs');
const userRepo = require('../repositories/userRepository');
const { generateToken } = require('../utils/jwt');
const { generateResetToken, hashToken } = require('../utils/crypto');
const { computeLevel } = require('../utils/levelUtils');
const { sendPasswordReset } = require('./emailService');

const BCRYPT_ROUNDS = 12;

// Dummy hash for constant-time comparison when user not found (SECURITY-12)
const DUMMY_HASH = '$2a$12$dummyhashfortimingnobodycanusethis.dummydummydummy';

const formatUser = (user) => ({
  id: user.id,
  username: user.username,
  email: user.email,
  avatarUrl: user.avatarUrl,
  xpPoints: user.xpPoints,
  level: computeLevel(user.xpPoints),
  studyStreak: user.studyStreak,
});

const register = async ({ username, email, password }) => {
  const [existingEmail, existingUsername] = await Promise.all([
    userRepo.findByEmail(email),
    userRepo.findByUsername(username),
  ]);

  if (existingEmail) {
    const err = new Error('Email already in use'); err.status = 409; throw err;
  }
  if (existingUsername) {
    const err = new Error('Username already taken'); err.status = 409; throw err;
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const user = await userRepo.create({ username, email, passwordHash });
  const token = generateToken(user.id);

  return { user: formatUser(user), token };
};

const login = async ({ email, password }) => {
  const user = await userRepo.findByEmail(email);

  // Always run bcrypt compare to prevent timing attacks (SECURITY-12)
  const hashToCompare = user ? user.passwordHash : DUMMY_HASH;
  const isValid = await bcrypt.compare(password, hashToCompare);

  if (!user || !isValid) {
    const err = new Error('Invalid email or password'); err.status = 401; throw err;
  }

  const token = generateToken(user.id);
  return { user: formatUser(user), token };
};

const forgotPassword = async ({ email, clientUrl }) => {
  const user = await userRepo.findByEmail(email);

  // Always return success — prevent email enumeration (SECURITY-12)
  if (!user) return;

  const rawToken = generateResetToken();
  const hashedToken = hashToken(rawToken);
  const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  await userRepo.updateResetToken(user.id, hashedToken, expires);

  const resetUrl = `${clientUrl}/reset-password?token=${rawToken}`;
  await sendPasswordReset(user.email, resetUrl);
};

const resetPassword = async ({ token, newPassword }) => {
  const hashedToken = hashToken(token);
  const user = await userRepo.findByResetToken(hashedToken);

  if (!user) {
    const err = new Error('Reset link is invalid or expired'); err.status = 400; throw err;
  }

  const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
  await userRepo.updatePassword(user.id, passwordHash);
  await userRepo.clearResetToken(user.id);
};

const getMe = async (userId) => {
  const user = await userRepo.findById(userId);
  if (!user) { const err = new Error('User not found'); err.status = 404; throw err; }
  return formatUser(user);
};

module.exports = { register, login, forgotPassword, resetPassword, getMe };
