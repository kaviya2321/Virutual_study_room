const bcrypt = require('bcryptjs');
const roomRepo = require('../repositories/roomRepository');
const { computeLevel } = require('../utils/levelUtils');

const formatMembers = (members) =>
  members.map(({ user }) => ({
    id: user.id,
    username: user.username,
    avatarUrl: user.avatarUrl,
    level: computeLevel(user.xpPoints).level,
  }));

const listRooms = async (search) => {
  const rooms = await roomRepo.findAll(search);
  const withCounts = await Promise.all(
    rooms.map(async (r) => ({ ...r, memberCount: await roomRepo.getMemberCount(r.id) }))
  );
  return withCounts;
};

const getRoom = async (roomId) => {
  const room = await roomRepo.findById(roomId);
  if (!room) { const e = new Error('Room not found'); e.status = 404; throw e; }
  const members = await roomRepo.getMembers(roomId);
  const memberCount = members.length;
  // Never return passwordHash to client (SECURITY-08)
  const { passwordHash: _, ...safeRoom } = room;
  return { ...safeRoom, memberCount, members: formatMembers(members) };
};

const createRoom = async (creatorId, { name, description, capacity, isPrivate, password }) => {
  let passwordHash = null;
  if (isPrivate) {
    if (!password) { const e = new Error('Password required for private rooms'); e.status = 400; throw e; }
    passwordHash = await bcrypt.hash(password, 10);
  }
  const room = await roomRepo.create({ name, description, capacity: capacity || 10, isPrivate: !!isPrivate, passwordHash, creatorId });
  // Auto-add creator as first member
  await roomRepo.addMember(room.id, creatorId);
  return room;
};

const joinRoom = async (roomId, userId, password) => {
  const room = await roomRepo.findById(roomId);
  if (!room) { const e = new Error('Room not found'); e.status = 404; throw e; }

  const alreadyMember = await roomRepo.isMember(roomId, userId);
  if (alreadyMember) return; // idempotent

  const memberCount = await roomRepo.getMemberCount(roomId);
  if (memberCount >= room.capacity) { const e = new Error('Room is full'); e.status = 403; throw e; }

  if (room.isPrivate) {
    if (!password) { const e = new Error('Password required'); e.status = 401; throw e; }
    const valid = await bcrypt.compare(password, room.passwordHash);
    if (!valid) { const e = new Error('Incorrect room password'); e.status = 401; throw e; }
  }

  await roomRepo.addMember(roomId, userId);
};

const leaveRoom = async (roomId, userId) => {
  await roomRepo.removeMember(roomId, userId);
};

const deleteRoom = async (roomId, userId) => {
  const room = await roomRepo.findById(roomId);
  if (!room) { const e = new Error('Room not found'); e.status = 404; throw e; }
  if (room.creatorId !== userId) { const e = new Error('Forbidden'); e.status = 403; throw e; }
  await roomRepo.deleteRoom(roomId);
};

module.exports = { listRooms, getRoom, createRoom, joinRoom, leaveRoom, deleteRoom };
