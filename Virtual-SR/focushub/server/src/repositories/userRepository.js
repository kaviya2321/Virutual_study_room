const prisma = require('../config/database');

// MySQL doesn't support mode: 'insensitive' in Prisma — use toLowerCase for case-insensitive lookup
const findByEmail = (email) =>
  prisma.user.findFirst({ where: { email: email.toLowerCase() } });

const findByUsername = (username) =>
  prisma.user.findFirst({ where: { username: username.toLowerCase() } });

const findById = (id) =>
  prisma.user.findUnique({ where: { id } });

const findByResetToken = (hashedToken) =>
  prisma.user.findFirst({
    where: {
      resetToken: hashedToken,
      resetTokenExpires: { gt: new Date() },
    },
  });

const create = ({ username, email, passwordHash }) =>
  prisma.user.create({ data: { username: username.toLowerCase(), email: email.toLowerCase(), passwordHash } });

const updatePassword = (id, passwordHash) =>
  prisma.user.update({ where: { id }, data: { passwordHash } });

const updateResetToken = (id, resetToken, resetTokenExpires) =>
  prisma.user.update({ where: { id }, data: { resetToken, resetTokenExpires } });

const clearResetToken = (id) =>
  prisma.user.update({
    where: { id },
    data: { resetToken: null, resetTokenExpires: null },
  });

const updateProfile = (id, data) =>
  prisma.user.update({ where: { id }, data });

module.exports = {
  findByEmail,
  findByUsername,
  findById,
  findByResetToken,
  create,
  updatePassword,
  updateResetToken,
  clearResetToken,
  updateProfile,
};
