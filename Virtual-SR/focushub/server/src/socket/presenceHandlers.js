/**
 * Presence system — tracks userId → { status, roomId, roomName, lastSeen }
 * Status values: 'online' | 'in-room' | 'offline'
 *
 * Security: userId always comes from socket.userId (JWT-verified), never from client payload
 */

// In-memory presence store: Map<userId, PresenceEntry>
const presenceStore = new Map();

const setPresence = (userId, status, roomId = null, roomName = null) => {
  presenceStore.set(userId, {
    userId,
    status,
    roomId,
    roomName,
    lastSeen: status === 'offline' ? new Date().toISOString() : null,
  });
};

const removePresence = (userId) => {
  presenceStore.delete(userId);
};

const getPresence = (userId) => presenceStore.get(userId) || { userId, status: 'offline', lastSeen: null };

const getAllPresence = () => Array.from(presenceStore.values());

/**
 * Broadcast a single user's status change to ALL connected clients
 * Only called from server-side socket handlers — userId is JWT-verified
 */
const broadcastStatus = (io, userId, status, roomId = null, roomName = null) => {
  setPresence(userId, status, roomId, roomName);
  io.emit('user-status', { userId, status, roomId, roomName, lastSeen: presenceStore.get(userId)?.lastSeen });
};

module.exports = { presenceStore, setPresence, removePresence, getPresence, getAllPresence, broadcastStatus };
