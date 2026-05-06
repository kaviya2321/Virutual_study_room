import { useState, useEffect } from 'react';
import { useSocket } from '../context/SocketContext';

/**
 * Tracks real-time presence for all connected users.
 * Returns a Map<userId, { status, roomId, roomName, lastSeen }>
 */
export const usePresence = () => {
  const { socket } = useSocket();
  // Map<userId, presenceEntry>
  const [presence, setPresence] = useState(new Map());

  useEffect(() => {
    if (!socket) return;

    // Full snapshot on connect
    const onSnapshot = (entries) => {
      const map = new Map();
      entries.forEach((e) => map.set(e.userId, e));
      setPresence(map);
    };

    // Incremental update for a single user
    const onStatus = ({ userId, status, roomId, roomName, lastSeen }) => {
      setPresence((prev) => {
        const next = new Map(prev);
        next.set(userId, { userId, status, roomId, roomName, lastSeen });
        return next;
      });
    };

    socket.on('presence-snapshot', onSnapshot);
    socket.on('user-status', onStatus);

    return () => {
      socket.off('presence-snapshot', onSnapshot);
      socket.off('user-status', onStatus);
    };
  }, [socket]);

  const getStatus = (userId) => presence.get(userId)?.status || 'offline';
  const getEntry  = (userId) => presence.get(userId) || { status: 'offline' };
  const onlineCount = [...presence.values()].filter((e) => e.status !== 'offline').length;

  return { presence, getStatus, getEntry, onlineCount };
};
