const prisma = require('../config/database');

const findAll = (search, limit = 20) => {
  const where = { isPrivate: false };
  if (search) where.name = { contains: search };
  return prisma.room.findMany({
    where,
    select: { id: true, name: true, description: true, capacity: true, isPrivate: true, creatorId: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
    take: limit,
  });
};

const findById = (id) =>
  prisma.room.findUnique({
    where: { id },
    select: { id: true, name: true, description: true, capacity: true, isPrivate: true, passwordHash: true, creatorId: true, createdAt: true },
  });

const create = (data) =>
  prisma.room.create({ data, select: { id: true, name: true, description: true, capacity: true, isPrivate: true, creatorId: true, createdAt: true } });

const deleteRoom = (id) => prisma.room.delete({ where: { id } });

const getMemberCount = async (roomId) =>
  prisma.roomMember.count({ where: { roomId } });

const getMembers = (roomId) =>
  prisma.roomMember.findMany({
    where: { roomId },
    include: { user: { select: { id: true, username: true, avatarUrl: true, xpPoints: true } } },
  });

const addMember = (roomId, userId) =>
  prisma.roomMember.create({ data: { roomId, userId } });

const removeMember = (roomId, userId) =>
  prisma.roomMember.deleteMany({ where: { roomId, userId } });

const isMember = async (roomId, userId) => {
  const count = await prisma.roomMember.count({ where: { roomId, userId } });
  return count > 0;
};

module.exports = {
  findAll, findById, create, deleteRoom,
  getMemberCount, getMembers, addMember, removeMember, isMember,
};
