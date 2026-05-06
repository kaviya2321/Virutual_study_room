import { Target, CheckCircle } from 'lucide-react';

export default function DailyChallenge({ challenge }) {
  if (!challenge) return null;
  const { target, progress, completed } = challenge;
  const pct = Math.min((progress / target) * 100, 100);

  return (
    <div className={`glass-card p-5 ${completed ? 'border border-green-500/30' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-white/70 flex items-center gap-2">
          <Target className="w-4 h-4 text-primary-400" /> Daily Challenge
        </h3>
        {completed && <CheckCircle className="w-5 h-5 text-green-400" />}
      </div>

      <p className="text-white font-medium mb-3">
        Complete <span className="text-primary-400 font-bold">{target}</span> Pomodoro sessions today
      </p>

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-white/50">
          <span>{progress}/{target} sessions</span>
          <span>{completed ? '✅ Done! +25 XP' : `${Math.round(pct)}%`}</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div className={`h-full rounded-full transition-all duration-500
            ${completed ? 'bg-green-500' : 'bg-gradient-to-r from-primary-600 to-blue-500'}`}
            style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
