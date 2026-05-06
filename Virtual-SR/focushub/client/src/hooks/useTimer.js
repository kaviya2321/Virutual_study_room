import { useState, useEffect, useCallback } from 'react';
import { useSocket } from '../context/SocketContext';

const FOCUS_DURATION = 25 * 60;
const BREAK_DURATION = 5 * 60;

export const useTimer = (roomId) => {
  const { socket } = useSocket();
  const [timerState, setTimerState] = useState({
    mode: 'focus',
    timeLeft: FOCUS_DURATION,
    isRunning: false,
  });

  // Request browser notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Socket.IO timer events
  useEffect(() => {
    if (!socket || !roomId) return;

    const onState = (state) => setTimerState(state);
    const onTick = ({ timeLeft, mode }) => setTimerState((prev) => ({ ...prev, timeLeft, mode }));
    const onComplete = ({ completedMode, nextMode, timeLeft }) => {
      setTimerState({ mode: nextMode, timeLeft, isRunning: false });
      // Browser notification
      if ('Notification' in window && Notification.permission === 'granted') {
        const msg = completedMode === 'focus'
          ? 'Focus session complete! Time for a break 🎉'
          : 'Break over! Back to work 💪';
        new Notification('FocusHub', { body: msg, icon: '/favicon.svg' });
      }
    };

    socket.on('timer:state', onState);
    socket.on('timer:tick', onTick);
    socket.on('timer:complete', onComplete);

    return () => {
      socket.off('timer:state', onState);
      socket.off('timer:tick', onTick);
      socket.off('timer:complete', onComplete);
    };
  }, [socket, roomId]);

  const start  = useCallback(() => socket?.emit('timer:start',  { roomId }), [socket, roomId]);
  const pause  = useCallback(() => socket?.emit('timer:pause',  { roomId }), [socket, roomId]);
  const reset  = useCallback(() => socket?.emit('timer:reset',  { roomId }), [socket, roomId]);

  const totalDuration = timerState.mode === 'focus' ? FOCUS_DURATION : BREAK_DURATION;
  const progress = timerState.timeLeft / totalDuration; // 1.0 → 0.0

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return { ...timerState, progress, formattedTime: formatTime(timerState.timeLeft), start, pause, reset };
};
