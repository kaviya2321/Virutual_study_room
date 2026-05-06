import { Timer, Coffee } from 'lucide-react';

const formatRelative = (iso) => {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};

export default function ActivityFeed({ activities = [] }) {
  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-white/70 mb-4">Recent Activity</h3>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {activities.length === 0 ? (
          <p className="text-white/30 text-xs text-center py-4">No activity yet. Start studying!</p>
        ) : (
          activities.map((a) => (
            <div key={a.id} className="flex items-center gap-3 text-sm">
              <div className={`p-1.5 rounded-lg ${a.sessionType === 'focus' ? 'bg-primary-600/20' : 'bg-green-600/20'}`}>
                {a.sessionType === 'focus'
                  ? <Timer className="w-3.5 h-3.5 text-primary-400" />
                  : <Coffee className="w-3.5 h-3.5 text-green-400" />}
              </div>
              <span className="flex-1 text-white/70">
                {a.sessionType === 'focus' ? `${a.durationMinutes}min focus session` : 'Break completed'}
              </span>
              <span className="text-white/30 text-xs">{formatRelative(a.endedAt)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
