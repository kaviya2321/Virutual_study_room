import { useState, useEffect, useCallback } from 'react';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';

export const useRoom = (roomId) => {
  const { socket } = useSocket();
  const [room, setRoom] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch room data
  useEffect(() => {
    if (!roomId) return;
    setLoading(true);
    api.get(`/api/rooms/${roomId}`)
      .then(({ data }) => {
        setRoom(data.room);
        setParticipants(data.room.members || []);
      })
      .catch((err) => setError(err.response?.data?.error || 'Failed to load room'))
      .finally(() => setLoading(false));
  }, [roomId]);

  // Socket.IO presence
  useEffect(() => {
    if (!socket || !roomId) return;

    socket.emit('join-room', { roomId: parseInt(roomId) });

    socket.on('room:user-joined', ({ participants: updated }) => {
      setParticipants(updated);
    });

    socket.on('room:user-left', ({ userId }) => {
      setParticipants((prev) => prev.filter((p) => p.id !== userId));
    });

    return () => {
      socket.emit('leave-room', { roomId: parseInt(roomId) });
      socket.off('room:user-joined');
      socket.off('room:user-left');
    };
  }, [socket, roomId]);

  const leaveRoom = useCallback(async () => {
    await api.post(`/api/rooms/${roomId}/leave`);
    socket?.emit('leave-room', { roomId: parseInt(roomId) });
  }, [roomId, socket]);

  return { room, participants, loading, error, leaveRoom };
};
