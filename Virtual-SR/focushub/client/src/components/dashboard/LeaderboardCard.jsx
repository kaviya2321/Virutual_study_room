import { Trophy } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const RANK_COLORS = ['text-yellow-400', 'text-gray-300', 'text-orange-400'];

export default function LeaderboardCard({ title, entries = [] }) {
  const { user } = useAuth();

  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-white/70 mb-4 flex items-center gap-2">
        <Trophy className="w-4 h-4 text-yellow-400" /> {title}
      </h3>
      <div className="space-y-2">
        {entries.length === 0 ? (
          <p className="text-white/30 text-xs text-center py-4">No data yet</p>
        ) : (
          entries.map((entry) => (
            <div key={entry.userId}
              className={`flex items-center gap-3 p-2 rounded-xl transition-colors
                ${entry.userId === user?.id ? 'bg-primary-600/20 border border-primary-500/30' : 'hover:bg-white/5'}`}>
              <span className={`w-6 text-center text-sm font-bold ${RANK_COLORS[entry.rank - 1] || 'text-white/40'}`}>
                {entry.rank <= 3 ? ['🥇','🥈','🥉'][entry.rank - 1] : entry.rank}
              </span>
              {entry.avatarUrl
                ? <img src={entry.avatarUrl} alt={entry.username} className="w-7 h-7 rounded-full object-cover" />
                : <div className="w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold">
                    {entry.username[0].toUpperCase()}
                  </div>
              }
              <span className="flex-1 text-sm text-white truncate">{entry.username}</span>
              <span className="text-white/50 text-xs">{entry.totalHours}h</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
