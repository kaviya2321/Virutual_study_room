const roomRepo = require('../repositories/roomRepository');
const { computeLevel } = require('../utils/levelUtils');
const logger = require('../config/logger');
const { getOrCreateTimer } = require('./timerHandlers');
const { broadcastStatus } = require('./presenceHandlers');

const registerRoomHandlers = (io, socket, onlineRooms) => {
  // Join a study room
  socket.on('join-room', async ({ roomId }) => {
    try {
      const isMember = await roomRepo.isMember(roomId, socket.userId);
      if (!isMember) return socket.emit('error', { message: 'Not a room member' });

      socket.join(`room:${roomId}`);

      // Track in memory
      if (!onlineRooms.has(roomId)) onlineRooms.set(roomId, new Set());
      onlineRooms.get(roomId).add(socket.userId);

      // Fetch updated participant list
      const members = await roomRepo.getMembers(roomId);
      const participants = members.map(({ user }) => ({
        id: user.id,
        username: user.username,
        avatarUrl: user.avatarUrl,
        level: computeLevel(user.xpPoints).level,
      }));

      io.to(`room:${roomId}`).emit('room:user-joined', {
        userId: socket.userId,
        participants,
        memberCount: participants.length,
      });

      // Sync current timer state to the joining user
      const timerEntry = getOrCreateTimer(roomId);
      socket.emit('timer:state', timerEntry.state);

      // Update presence to "in-room" (SECURITY: userId from socket.userId, not client)
      const roomData = await roomRepo.findById(roomId);
      broadcastStatus(io, socket.userId, 'in-room', roomId, roomData?.name || 'Study Room');

      logger.info('User joined room', { userId: socket.userId, roomId });
    } catch (err) {
      logger.error('join-room error', { message: err.message });
    }
  });

  // Leave a study room
  socket.on('leave-room', async ({ roomId }) => {
    try {
      socket.leave(`room:${roomId}`);

      if (onlineRooms.has(roomId)) {
        onlineRooms.get(roomId).delete(socket.userId);
        if (onlineRooms.get(roomId).size === 0) onlineRooms.delete(roomId);
      }

      io.to(`room:${roomId}`).emit('room:user-left', {
        userId: socket.userId,
        memberCount: onlineRooms.get(roomId)?.size ?? 0,
      });

      // Revert presence back to "online" when leaving a room
      broadcastStatus(io, socket.userId, 'online');

      logger.info('User left room', { userId: socket.userId, roomId });
    } catch (err) {
      logger.error('leave-room error', { message: err.message });
    }
  });
};

module.exports = { registerRoomHandlers };
