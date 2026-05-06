const { verifyToken } = require('../utils/jwt');
const logger = require('../config/logger');
const { registerRoomHandlers } = require('./roomHandlers');
const { registerTimerHandlers } = require('./timerHandlers');
const { registerChatHandlers } = require('./chatHandlers');
const notifService = require('../services/notificationService');
const { broadcastStatus, removePresence, getAllPresence } = require('./presenceHandlers');

// In-memory presence: Map<roomId, Set<userId>>
const onlineRooms = new Map();

const registerSocketHandlers = (io) => {
  // JWT authentication middleware for Socket.IO
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('Unauthorized'));
    try {
      const decoded = verifyToken(token);
      socket.userId = decoded.sub;
      next();
    } catch {
      next(new Error('Unauthorized'));
    }
  });

  // Share io with notification service for real-time delivery
  notifService.setIO(io);

  io.on('connection', (socket) => {
    logger.info('Socket connected', { userId: socket.userId, socketId: socket.id });

    // Join personal room for targeted notifications
    socket.join(`user:${socket.userId}`);

    // Mark user as online and broadcast to all (SECURITY: userId from JWT)
    broadcastStatus(io, socket.userId, 'online');
    logger.info('User online', { userId: socket.userId });

    // Send current presence snapshot to the newly connected user
    socket.emit('presence-snapshot', getAllPresence());

    registerRoomHandlers(io, socket, onlineRooms);
    registerTimerHandlers(io, socket, onlineRooms);
    registerChatHandlers(io, socket);

    socket.on('disconnect', () => {
      logger.info('Socket disconnected', { userId: socket.userId });

      // Mark offline and broadcast
      broadcastStatus(io, socket.userId, 'offline');

      // Clean up room presence
      onlineRooms.forEach((members, roomId) => {
        if (members.has(socket.userId)) {
          members.delete(socket.userId);
          io.to(`room:${roomId}`).emit('room:user-left', {
            userId: socket.userId,
            memberCount: members.size,
          });
          if (members.size === 0) onlineRooms.delete(roomId);
        }
      });
    });
  });
};

module.exports = { registerSocketHandlers, onlineRooms };
