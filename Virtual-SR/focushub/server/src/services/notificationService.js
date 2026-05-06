const notifRepo = require('../repositories/notificationRepository');
const logger = require('../config/logger');

// io instance stored here so services can emit without circular deps
let _io = null;
const setIO = (io) => { _io = io; };

const notify = async (userId, type, message) => {
  try {
    const notif = await notifRepo.create(userId, type, message);
    // Real-time delivery to user's personal socket room
    if (_io) _io.to(`user:${userId}`).emit('notification', notif);
    return notif;
  } catch (err) {
    logger.error('notificationService.notify error', { message: err.message });
  }
};

module.exports = { setIO, notify };
