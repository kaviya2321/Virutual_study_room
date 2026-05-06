const prisma = require('../config/database');
const achievementRepo = require('../repositories/achievementRepository');
const sessionRepo = require('../repositories/sessionRepository');
const { computeLevel } = require('../utils/levelUtils');
const logger = require('../config/logger');

// Badge definitions: key → check function (userId) → boolean
const BADGE_CHECKS = {
  first_session:  async (uid) => (await sessionRepo.getCompletedCount(uid)) >= 1,
  sessions_10:    async (uid) => (await sessionRepo.getCompletedCount(uid)) >= 10,
  sessions_50:    async (uid) => (await sessionRepo.getCompletedCount(uid)) >= 50,
  hours_10:       async (uid) => (await sessionRepo.getTotalHours(uid)) >= 10,
  hours_100:      async (uid) => (await sessionRepo.getTotalHours(uid)) >= 100,
  streak_7:       async (uid) => { const u = await prisma.user.findUnique({ where: { id: uid }, select: { studyStreak: true } }); return u?.studyStreak >= 7; },
  streak_30:      async (uid) => { const u = await prisma.user.findUnique({ where: { id: uid }, select: { studyStreak: true } }); return u?.studyStreak >= 30; },
};

// Award XP and check level-up
const awardXP = async (userId, amount = 10) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { xpPoints: { increment: amount } },
    select: { xpPoints: true },
  });
  const newLevel = computeLevel(user.xpPoints).level;
  await prisma.user.update({ where: { id: userId }, data: { level: newLevel } });
  return { xpPoints: user.xpPoints, level: newLevel };
};

// Update study streak
const updateStreak = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { studyStreak: true, lastStudyDate: true },
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const last = user.lastStudyDate ? new Date(user.lastStudyDate) : null;
  if (last) last.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  let newStreak = 1;
  if (last) {
    if (last.getTime() === today.getTime()) return user.studyStreak; // already updated today
    if (last.getTime() === yesterday.getTime()) newStreak = user.studyStreak + 1;
    // else streak resets to 1
  }

  await prisma.user.update({
    where: { id: userId },
    data: { studyStreak: newStreak, lastStudyDate: today },
  });
  return newStreak;
};

// Check and award all eligible badges
const checkAndAwardBadges = async (userId) => {
  const newBadges = [];
  for (const [key, check] of Object.entries(BADGE_CHECKS)) {
    const already = await achievementRepo.hasAchievement(userId, key);
    if (already) continue;
    const earned = await check(userId);
    if (earned) {
      await achievementRepo.award(userId, key);
      newBadges.push(key);
    }
  }
  return newBadges;
};

// Generate or return today's dynamic challenge
// Stored in a simple in-memory map + persisted via user.bio workaround is too hacky
// Instead: use a dedicated challenges table approach via JSON in a simple key-value pattern
// For simplicity: store challenge in memory per user, regenerate on server restart
const dailyChallenges = new Map(); // userId → { target, date, progress }

const getDailyChallenge = async (userId) => {
  const today = new Date().toISOString().slice(0, 10);
  const existing = dailyChallenges.get(userId);
  if (existing && existing.date === today) return existing;

  // Compute target from last 7 days average
  const sessions = await sessionRepo.getWeeklyData(userId);
  const avgPerDay = sessions.length > 0 ? Math.ceil(sessions.length / 7) : 0;
  const target = Math.max(2, avgPerDay + 1);

  const challenge = { target, date: today, progress: 0, completed: false };
  dailyChallenges.set(userId, challenge);
  return challenge;
};

const updateChallengeProgress = async (userId) => {
  const today = new Date().toISOString().slice(0, 10);
  const challenge = await getDailyChallenge(userId);
  if (challenge.completed) return challenge;

  // Count today's sessions
  const dailyMins = await sessionRepo.getDailyHours(userId);
  const todaySessions = Math.floor(dailyMins / 25); // approx sessions from minutes
  challenge.progress = todaySessions;

  if (todaySessions >= challenge.target && !challenge.completed) {
    challenge.completed = true;
    await awardXP(userId, 25); // bonus XP for challenge completion
    logger.info('Daily challenge completed', { userId, target: challenge.target });
  }

  dailyChallenges.set(userId, challenge);
  return challenge;
};

// Main function called after each session completion
const onSessionComplete = async (userId) => {
  try {
    await awardXP(userId, 10);
    await updateStreak(userId);
    const newBadges = await checkAndAwardBadges(userId);
    await updateChallengeProgress(userId);
    return { newBadges };
  } catch (err) {
    logger.error('gamificationService.onSessionComplete error', { message: err.message, userId });
    return { newBadges: [] };
  }
};

module.exports = { awardXP, updateStreak, checkAndAwardBadges, getDailyChallenge, updateChallengeProgress, onSessionComplete };
