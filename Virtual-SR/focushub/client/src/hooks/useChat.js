import { useState, useEffect, useCallback, useRef } from 'react';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export const useChat = (roomId) => {
  const { socket } = useSocket();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const typingTimerRef = useRef(null);

  // Load history
  useEffect(() => {
    if (!roomId) return;
    api.get(`/api/rooms/${roomId}/messages`)
      .then(({ data }) => setMessages(data.messages))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [roomId]);

  // Socket events
  useEffect(() => {
    if (!socket || !roomId) return;

    const onMessage = (msg) => setMessages((prev) => [...prev, msg]);

    const onTyping = ({ userId }) => {
      setTypingUsers((prev) => prev.includes(userId) ? prev : [...prev, userId]);
    };

    const onTypingStop = ({ userId }) => {
      setTypingUsers((prev) => prev.filter((id) => id !== userId));
    };

    socket.on('chat:message', onMessage);
    socket.on('chat:typing', onTyping);
    socket.on('chat:typing:stop', onTypingStop);

    return () => {
      socket.off('chat:message', onMessage);
      socket.off('chat:typing', onTyping);
      socket.off('chat:typing:stop', onTypingStop);
    };
  }, [socket, roomId]);

  const sendMessage = useCallback((text) => {
    if (!text.trim() || !socket) return;
    socket.emit('chat:message', { roomId, message: text.trim() });
    // Stop typing indicator on send
    socket.emit('chat:typing:stop', { roomId });
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
  }, [socket, roomId]);

  const notifyTyping = useCallback(() => {
    if (!socket) return;
    socket.emit('chat:typing:start', { roomId });
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      socket.emit('chat:typing:stop', { roomId });
    }, 3000);
  }, [socket, roomId]);

  return { messages, typingUsers, loading, sendMessage, notifyTyping, currentUserId: user?.id };
};
