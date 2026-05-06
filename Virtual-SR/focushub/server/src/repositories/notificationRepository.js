const prisma = require('../config/database');

const findByUser = (userId, limit = 20) =>
  prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: limit,
  });

const create = (userId, type, message) =>
  prisma.notification.create({ data: { userId, type, message } });

const markAllRead = (userId) =>
  prisma.notification.updateMany({ where: { userId, isRead: false }, data: { isRead: true } });

const getUnreadCount = (userId) =>
  prisma.notification.count({ where: { userId, isRead: false } });

module.exports = { findByUser, create, markAllRead, getUnreadCount };
