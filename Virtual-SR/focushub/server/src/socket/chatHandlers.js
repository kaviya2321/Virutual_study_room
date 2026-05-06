const chatRepo = require('../repositories/chatRepository');
const logger = require('../config/logger');

// Sanitize message — strip HTML tags to prevent XSS (SECURITY-05)
const sanitize = (str) => str.replace(/<[^>]*>/g, '').trim().slice(0, 1000);

// Track typing users per room: Map<roomId, Map<userId, timeout>>
const typingTimers = new Map();

const registerChatHandlers = (io, socket) => {
  // Send chat message
  socket.on('chat:message', async ({ roomId, message }) => {
    try {
      const clean = sanitize(message);
      if (!clean) return;

      const saved = await chatRepo.create(roomId, socket.userId, clean);
      io.to(`room:${roomId}`).emit('chat:message', saved);
    } catch (err) {
      logger.error('chat:message error', { message: err.message });
    }
  });

  // Typing start
  socket.on('chat:typing:start', ({ roomId }) => {
    // Broadcast to others in room (not sender)
    socket.to(`room:${roomId}`).emit('chat:typing', { userId: socket.userId });

    // Auto-clear typing after 4s if no stop event
    if (!typingTimers.has(roomId)) typingTimers.set(roomId, new Map());
    const existing = typingTimers.get(roomId).get(socket.userId);
    if (existing) clearTimeout(existing);

    const t = setTimeout(() => {
      socket.to(`room:${roomId}`).emit('chat:typing:stop', { userId: socket.userId });
      typingTimers.get(roomId)?.delete(socket.userId);
    }, 4000);

    typingTimers.get(roomId).set(socket.userId, t);
  });

  // Typing stop
  socket.on('chat:typing:stop', ({ roomId }) => {
    socket.to(`room:${roomId}`).emit('chat:typing:stop', { userId: socket.userId });
    const existing = typingTimers.get(roomId)?.get(socket.userId);
    if (existing) { clearTimeout(existing); typingTimers.get(roomId).delete(socket.userId); }
  });
};

module.exports = { registerChatHandlers };
