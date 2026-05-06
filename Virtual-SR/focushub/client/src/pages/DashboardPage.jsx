import { useState, useEffect } from 'react';
import { Clock, Flame, Target, Zap, Timer, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import StatCard from '../components/dashboard/StatCard';
import WeeklyChart from '../components/dashboard/WeeklyChart';
import LeaderboardCard from '../components/dashboard/LeaderboardCard';
import AchievementBadges from '../components/gamification/AchievementBadges';
import DailyChallenge from '../components/gamification/DailyChallenge';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { computeLevel } from '../utils/levelUtils';

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/api/dashboard'),
      api.get('/api/leaderboard'),
    ]).then(([dashRes, lbRes]) => {
      setData(dashRes.data);
      setLeaderboard(lbRes.data.leaderboard);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>;
  }

  const { stats, weeklyChart, achievements, challenge, recentActivity } = data || {};
  const level = stats ? computeLevel(stats.xpPoints) : { level: 1, name: 'Beginner', minXP: 0 };
  const nextLevel = stats ? computeLevel(stats.xpPoints + 1) : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold gradient-text">Dashboard</h1>
        <p className="text-white/50 text-sm mt-1">Welcome back, {user?.username} 👋</p>
      </motion.div>

      {/* XP / Level bar */}
      {stats && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="glass-card p-4 flex items-center gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">
              {['','🌱','⚡','📚','🔥','💎'][level.level]}
            </span>
            <div>
              <p className="font-bold text-white text-sm">{level.name}</p>
              <p className="text-white/40 text-xs">Level {level.level}</p>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-xs text-white/50 mb-1">
              <span>{stats.xpPoints} XP</span>
              <span>{nextLevel?.minXP || '∞'} XP</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary-600 to-blue-500 rounded-full transition-all"
                style={{ width: `${Math.min(((stats.xpPoints - level.minXP) / ((nextLevel?.minXP || stats.xpPoints + 1) - level.minXP)) * 100, 100)}%` }} />
            </div>
          </div>
          <div className="text-right shrink-0">
            <p className="text-white/50 text-xs">Total XP</p>
            <p className="font-bold text-primary-400">{stats.xpPoints}</p>
          </div>
        </motion.div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Clock}  label="Today"         value={`${stats?.dailyHours || 0}h`}  sub="study hours"          color="primary" delay={0.1} />
        <StatCard icon={Flame}  label="Streak"        value={stats?.studyStreak || 0}         sub="days in a row"        color="orange"  delay={0.15} />
        <StatCard icon={Timer}  label="Pomodoros"     value={stats?.completedPomodoros || 0}  sub="completed all-time"   color="blue"    delay={0.2} />
        <StatCard icon={Target} label="Focus Score"   value={`${stats?.focusScore || 0}%`}   sub="last 30 days"         color="green"   delay={0.25} />
      </div>

      {/* Charts + leaderboard row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <WeeklyChart data={weeklyChart || []} />
        </div>
        <LeaderboardCard title="Global Top 10" entries={leaderboard} />
      </div>

      {/* Challenge + badges row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DailyChallenge challenge={challenge} />
        <AchievementBadges achievements={achievements || []} />
      </div>

      {/* Activity feed */}
      <ActivityFeed activities={recentActivity || []} />
    </div>
  );
}
