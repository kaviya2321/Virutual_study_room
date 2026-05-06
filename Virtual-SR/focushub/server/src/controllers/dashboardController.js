const sessionRepo = require('../repositories/sessionRepository');
const achievementRepo = require('../repositories/achievementRepository');
const { getDailyChallenge } = require('../services/gamificationService');
const { computeLevel } = require('../utils/levelUtils');
const prisma = require('../config/database');

const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [user, dailyMins, weeklyData, totalHours, completedCount, achievements, challenge] = await Promise.all([
      prisma.user.findUnique({ where: { id: userId }, select: { xpPoints: true, level: true, studyStreak: true } }),
      sessionRepo.getDailyHours(userId),
      sessionRepo.getWeeklyData(userId),
      sessionRepo.getTotalHours(userId),
      sessionRepo.getCompletedCount(userId),
      achievementRepo.findByUser(userId),
      getDailyChallenge(userId),
    ]);

    // Build weekly chart data (last 7 days)
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      days.push(d);
    }

    const weeklyChart = days.map((day) => {
      const label = day.toLocaleDateString('en-US', { weekday: 'short' });
      const mins = weeklyData
        .filter((s) => {
          const sd = new Date(s.startedAt);
          sd.setHours(0, 0, 0, 0);
          return sd.getTime() === day.getTime();
        })
        .reduce((sum, s) => sum + s.durationMinutes, 0);
      return { label, hours: parseFloat((mins / 60).toFixed(1)) };
    });

    // Focus score: completed / total started (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const [totalStarted, totalCompleted] = await Promise.all([
      prisma.studySession.count({ where: { userId, sessionType: 'focus', startedAt: { gte: thirtyDaysAgo } } }),
      prisma.studySession.count({ where: { userId, sessionType: 'focus', completed: true, startedAt: { gte: thirtyDaysAgo } } }),
    ]);
    const focusScore = totalStarted > 0 ? Math.round((totalCompleted / totalStarted) * 100) : 0;

    // Recent activity (last 10 sessions)
    const recentSessions = await prisma.studySession.findMany({
      where: { userId, completed: true },
      orderBy: { endedAt: 'desc' },
      take: 10,
      select: { id: true, sessionType: true, durationMinutes: true, endedAt: true },
    });

    res.json({
      stats: {
        dailyHours: parseFloat((dailyMins / 60).toFixed(1)),
        totalHours,
        completedPomodoros: completedCount,
        studyStreak: user.studyStreak,
        focusScore,
        xpPoints: user.xpPoints,
        level: computeLevel(user.xpPoints),
      },
      weeklyChart,
      achievements,
      challenge,
      recentActivity: recentSessions,
    });
  } catch (err) { next(err); }
};

module.exports = { getDashboard };
