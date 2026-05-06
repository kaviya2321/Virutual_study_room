const prisma = require('../config/database');

const getMessages = (roomId, limit = 100) =>
  prisma.chatMessage.findMany({
    where: { roomId },
    orderBy: { createdAt: 'asc' },
    take: limit,
    select: {
      id: true,
      message: true,
      createdAt: true,
      user: { select: { id: true, username: true, avatarUrl: true } },
    },
  });

const create = (roomId, userId, message) =>
  prisma.chatMessage.create({
    data: { roomId, userId, message },
    select: {
      id: true,
      message: true,
      createdAt: true,
      user: { select: { id: true, username: true, avatarUrl: true } },
    },
  });

module.exports = { getMessages, create };
