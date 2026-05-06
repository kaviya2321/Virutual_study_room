const prisma = require('../config/database');

const create = (data) => prisma.studySession.create({ data });

const createMany = (sessions) => prisma.studySession.createMany({ data: sessions });

const getDailyHours = async (userId) => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const result = await prisma.studySession.aggregate({
    where: { userId, sessionType: 'focus', completed: true, startedAt: { gte: start } },
    _sum: { durationMinutes: true },
  });
  return result._sum.durationMinutes || 0;
};

const getWeeklyData = async (userId) => {
  const start = new Date();
  start.setDate(start.getDate() - 6);
  start.setHours(0, 0, 0, 0);
  return prisma.studySession.findMany({
    where: { userId, sessionType: 'focus', completed: true, startedAt: { gte: start } },
    select: { durationMinutes: true, startedAt: true },
    orderBy: { startedAt: 'asc' },
  });
};

const getTotalHours = async (userId) => {
  const result = await prisma.studySession.aggregate({
    where: { userId, sessionType: 'focus', completed: true },
    _sum: { durationMinutes: true },
  });
  return Math.floor((result._sum.durationMinutes || 0) / 60);
};

const getCompletedCount = async (userId) =>
  prisma.studySession.count({ where: { userId, sessionType: 'focus', completed: true } });

module.exports = { create, createMany, getDailyHours, getWeeklyData, getTotalHours, getCompletedCount };
