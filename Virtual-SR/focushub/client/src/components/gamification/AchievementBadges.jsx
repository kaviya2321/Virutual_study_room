const BADGE_META = {
  first_session: { emoji: '🎯', label: 'First Focus',    desc: 'Complete your first Pomodoro' },
  sessions_10:   { emoji: '🔥', label: '10 Sessions',    desc: 'Complete 10 Pomodoros' },
  sessions_50:   { emoji: '⚡', label: '50 Sessions',    desc: 'Complete 50 Pomodoros' },
  streak_7:      { emoji: '📅', label: '7-Day Streak',   desc: 'Study 7 days in a row' },
  streak_30:     { emoji: '🏆', label: '30-Day Streak',  desc: 'Study 30 days in a row' },
  hours_10:      { emoji: '⏰', label: '10 Hours',       desc: 'Log 10 total study hours' },
  hours_100:     { emoji: '💎', label: '100 Hours',      desc: 'Log 100 total study hours' },
};

export default function AchievementBadges({ achievements = [] }) {
  const earnedKeys = new Set(achievements.map((a) => a.badgeKey));

  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-white/70 mb-4">Achievements</h3>
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
        {Object.entries(BADGE_META).map(([key, { emoji, label, desc }]) => {
          const earned = earnedKeys.has(key);
          return (
            <div key={key} title={`${label}: ${desc}`}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all cursor-default
                ${earned ? 'bg-primary-600/20 border border-primary-500/30' : 'opacity-30 grayscale'}`}>
              <span className="text-2xl">{emoji}</span>
              <span className="text-white/60 text-xs text-center leading-tight hidden sm:block">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
