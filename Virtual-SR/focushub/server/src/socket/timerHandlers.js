const sessionRepo = require('../repositories/sessionRepository');
const roomRepo = require('../repositories/roomRepository');
const { onSessionComplete } = require('../services/gamificationService');
const notifService = require('../services/notificationService');
const logger = require('../config/logger');

const FOCUS_DURATION = 25 * 60; // 1500s
const BREAK_DURATION = 5 * 60;  // 300s

// roomTimers: Map<roomId, { state: TimerState, interval: NodeJS.Timeout|null }>
const roomTimers = new Map();

const getOrCreateTimer = (roomId) => {
  if (!roomTimers.has(roomId)) {
    roomTimers.set(roomId, {
      state: { mode: 'focus', timeLeft: FOCUS_DURATION, isRunning: false, startedAt: null },
      interval: null,
    });
  }
  return roomTimers.get(roomId);
};

const clearRoomInterval = (roomId) => {
  const entry = roomTimers.get(roomId);
  if (entry?.interval) { clearInterval(entry.interval); entry.interval = null; }
};

const broadcastState = (io, roomId) => {
  const entry = roomTimers.get(roomId);
  if (entry) io.to(`room:${roomId}`).emit('timer:state', entry.state);
};

// Record sessions for all online members when focus completes
const recordSessions = async (roomId, onlineRooms) => {
  try {
    const memberIds = [...(onlineRooms.get(roomId) || [])];
    if (!memberIds.length) return;
    const now = new Date();
    const sessions = memberIds.map((userId) => ({
      userId,
      roomId,
      durationMinutes: 25,
      sessionType: 'focus',
      completed: true,
      startedAt: new Date(now.getTime() - FOCUS_DURATION * 1000),
      endedAt: now,
    }));
    await sessionRepo.createMany(sessions);
    logger.info('Sessions recorded', { roomId, count: sessions.length });
  } catch (err) {
    logger.error('Failed to record sessions', { message: err.message, roomId });
  }
};

// Persist timer state to DB for reconnection recovery
const persistTimerState = async (roomId, state) => {
  try {
    const prisma = require('../config/database');
    await prisma.room.update({ where: { id: roomId }, data: { timerState: state } });
  } catch (_) { /* non-critical */ }
};

const registerTimerHandlers = (io, socket, onlineRooms) => {
  const roomId = () => socket.currentRoomId; // set by roomHandlers on join

  // Start timer
  socket.on('timer:start', ({ roomId: rid }) => {
    const entry = getOrCreateTimer(rid);
    if (entry.state.isRunning) return;

    entry.state.isRunning = true;
    entry.state.startedAt = Date.now();
    broadcastState(io, rid);

    entry.interval = setInterval(async () => {
      entry.state.timeLeft -= 1;
      io.to(`room:${rid}`).emit('timer:tick', { timeLeft: entry.state.timeLeft, mode: entry.state.mode });

      if (entry.state.timeLeft <= 0) {
        clearRoomInterval(rid);
        const completedMode = entry.state.mode;
        const nextMode = completedMode === 'focus' ? 'break' : 'focus';
        const nextDuration = nextMode === 'focus' ? FOCUS_DURATION : BREAK_DURATION;

        entry.state = { mode: nextMode, timeLeft: nextDuration, isRunning: false, startedAt: null };

        io.to(`room:${rid}`).emit('timer:complete', { completedMode, nextMode, timeLeft: nextDuration });
        broadcastState(io, rid);
        await persistTimerState(rid, entry.state);

        if (completedMode === 'focus') {
          await recordSessions(rid, onlineRooms);
          // Award XP, update streak, check badges for all online members
          const memberIds = [...(onlineRooms.get(rid) || [])];
          await Promise.all(memberIds.map(async (uid) => {
            const { newBadges } = await onSessionComplete(uid);
            await notifService.notify(uid, 'session_complete', '🎯 Focus session complete! +10 XP');
            for (const badge of newBadges) {
              await notifService.notify(uid, 'badge_earned', `🏆 New badge unlocked: ${badge}`);
            }
          }));
        }
      }
    }, 1000);
  });

  // Pause timer
  socket.on('timer:pause', ({ roomId: rid }) => {
    const entry = getOrCreateTimer(rid);
    clearRoomInterval(rid);
    entry.state.isRunning = false;
    entry.state.startedAt = null;
    broadcastState(io, rid);
  });

  // Reset timer
  socket.on('timer:reset', ({ roomId: rid }) => {
    clearRoomInterval(rid);
    const entry = getOrCreateTimer(rid);
    const duration = entry.state.mode === 'focus' ? FOCUS_DURATION : BREAK_DURATION;
    entry.state = { mode: entry.state.mode, timeLeft: duration, isRunning: false, startedAt: null };
    broadcastState(io, rid);
  });
};

module.exports = { registerTimerHandlers, getOrCreateTimer, roomTimers };
