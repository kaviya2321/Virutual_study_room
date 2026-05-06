const prisma = require('../config/database');
const { computeLevel } = require('../utils/levelUtils');

const getGlobalLeaderboard = async (req, res, next) => {
  try {
    // Aggregate total study hours per user from completed focus sessions
    const results = await prisma.studySession.groupBy({
      by: ['userId'],
      where: { sessionType: 'focus', completed: true },
      _sum: { durationMinutes: true },
      orderBy: { _sum: { durationMinutes: 'desc' } },
      take: 10,
    });

    const userIds = results.map((r) => r.userId);
    const users = await prisma.user.findMany({
      where: { id: { in: userIds } },
      select: { id: true, username: true, avatarUrl: true, xpPoints: true },
    });

    const leaderboard = results.map((r, i) => {
      const user = users.find((u) => u.id === r.userId);
      return {
        rank: i + 1,
        userId: r.userId,
        username: user?.username || 'Unknown',
        avatarUrl: user?.avatarUrl || null,
        level: computeLevel(user?.xpPoints || 0).level,
        totalHours: parseFloat(((r._sum.durationMinutes || 0) / 60).toFixed(1)),
      };
    });

    res.json({ leaderboard });
  } catch (err) { next(err); }
};

const getRoomLeaderboard = async (req, res, next) => {
  try {
    const roomId = parseInt(req.params.id);

    const results = await prisma.studySession.groupBy({
      by: ['userId'],
      where: { roomId, sessionType: 'focus', completed: true },
      _sum: { durationMinutes: true },
      orderBy: { _sum: { durationMinutes: 'desc' } },
      take: 10,
    });

    const userIds = results.map((r) => r.userId);
    const users = await prisma.user.findMany({
      where: { id: { in: userIds } },
      select: { id: true, username: true, avatarUrl: true, xpPoints: true },
    });

    const leaderboard = results.map((r, i) => {
      const user = users.find((u) => u.id === r.userId);
      return {
        rank: i + 1,
        userId: r.userId,
        username: user?.username || 'Unknown',
        avatarUrl: user?.avatarUrl || null,
        level: computeLevel(user?.xpPoints || 0).level,
        totalHours: parseFloat(((r._sum.durationMinutes || 0) / 60).toFixed(1)),
      };
    });

    res.json({ leaderboard });
  } catch (err) { next(err); }
};

module.exports = { getGlobalLeaderboard, getRoomLeaderboard };
