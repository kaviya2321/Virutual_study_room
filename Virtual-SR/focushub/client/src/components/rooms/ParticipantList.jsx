import { Users } from 'lucide-react';
import { usePresence } from '../../hooks/usePresence';
import StatusDot from '../presence/StatusDot';

const LEVEL_COLORS = ['', 'text-gray-400', 'text-blue-400', 'text-purple-400', 'text-yellow-400', 'text-orange-400'];

export default function ParticipantList({ participants }) {
  const { getStatus } = usePresence();

  return (
    <div className="glass-card p-4">
      <h3 className="text-sm font-semibold text-white/70 mb-3 flex items-center gap-2">
        <Users className="w-4 h-4" /> Participants ({participants.length})
      </h3>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {participants.length === 0 ? (
          <p className="text-white/40 text-xs text-center py-4">No one here yet</p>
        ) : (
          participants.map((p) => (
            <div key={p.id} className="flex items-center gap-2">
              {/* Avatar with live status dot */}
              <div className="relative shrink-0">
                {p.avatarUrl
                  ? <img src={p.avatarUrl} alt={p.username} className="w-8 h-8 rounded-full object-cover" />
                  : <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold">
                      {p.username[0].toUpperCase()}
                    </div>
                }
                <StatusDot
                  status={getStatus(p.id)}
                  size="sm"
                  className="absolute -bottom-0.5 -right-0.5 border-2 border-dark-800 rounded-full"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{p.username}</p>
              </div>
              <span className={`text-xs font-medium ${LEVEL_COLORS[p.level] || 'text-white/50'}`}>
                Lv.{p.level}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
