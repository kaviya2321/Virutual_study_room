const prisma = require('../config/database');

const findByUser = (userId) =>
  prisma.achievement.findMany({ where: { userId }, orderBy: { earnedAt: 'desc' } });

const hasAchievement = async (userId, badgeKey) => {
  const count = await prisma.achievement.count({ where: { userId, badgeKey } });
  return count > 0;
};

const award = (userId, badgeKey) =>
  prisma.achievement.create({ data: { userId, badgeKey } }).catch(() => null); // ignore duplicate

module.exports = { findByUser, hasAchievement, award };
