import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePresence } from '../../hooks/usePresence';
import { useAuth } from '../../context/AuthContext';
import StatusDot from './StatusDot';
import api from '../../services/api';

const STATUS_ORDER = { 'in-room': 0, 'online': 1, 'offline': 2 };

const STATUS_LABEL = {
  'online':  { text: 'Online',        color: 'text-green-400' },
  'in-room': { text: 'In Study Room', color: 'text-yellow-400' },
  'offline': { text: 'Offline',       color: 'text-white/30' },
};

export default function OnlineUsers() {
  const { presence, onlineCount } = usePresence();
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [collapsed, setCollapsed] = useState(false);

  // Fetch user details for all presence entries
  useEffect(() => {
    if (presence.size === 0) return;

    // Get unique userIds excluding self
    const ids = [...presence.keys()].filter((id) => id !== currentUser?.id);
    if (ids.length === 0) { setUsers([]); return; }

    // Fetch user info from leaderboard (already has username + avatarUrl)
    api.get('/api/leaderboard').then(({ data }) => {
      const leaderMap = new Map(data.leaderboard.map((u) => [u.userId, u]));

      const enriched = ids.map((userId) => {
        const info = leaderMap.get(userId);
        const presenceEntry = presence.get(userId);
        return {
          userId,
          username: info?.username || `User ${userId}`,
          avatarUrl: info?.avatarUrl || null,
          ...presenceEntry,
        };
      }).sort((a, b) => (STATUS_ORDER[a.status] ?? 2) - (STATUS_ORDER[b.status] ?? 2));

      setUsers(enriched);
    }).catch(() => {
      // Fallback: show presence without user details
      const fallback = ids.map((userId) => ({
        userId,
        username: `User ${userId}`,
        avatarUrl: null,
        ...presence.get(userId),
      })).sort((a, b) => (STATUS_ORDER[a.status] ?? 2) - (STATUS_ORDER[b.status] ?? 2));
      setUsers(fallback);
    });
  }, [presence, currentUser]);

  const onlineUsers  = users.filter((u) => u.status === 'online');
  const inRoomUsers  = users.filter((u) => u.status === 'in-room');
  const offlineUsers = users.filter((u) => u.status === 'offline');

  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-primary-400" />
          <span className="text-sm font-semibold text-white/70">Active Users</span>
          {onlineCount > 0 && (
            <span className="text-xs bg-green-500/20 text-green-400 border border-green-500/30 px-1.5 py-0.5 rounded-full">
              {onlineCount} online
            </span>
          )}
        </div>
        {collapsed ? <ChevronDown className="w-4 h-4 text-white/40" /> : <ChevronUp className="w-4 h-4 text-white/40" />}
      </button>

      <AnimatePresence>
        {!collapsed && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
            className="overflow-hidden">
            <div className="px-3 pb-3 space-y-0.5 max-h-80 overflow-y-auto">

              {users.length === 0 ? (
                <p className="text-white/30 text-xs text-center py-4">No other users online</p>
              ) : (
                <>
                  {/* In Room section */}
                  {inRoomUsers.length > 0 && (
                    <div className="mb-2">
                      <p className="text-yellow-400/60 text-xs font-semibold uppercase tracking-wider px-2 py-1">
                        📚 Studying Now — {inRoomUsers.length}
                      </p>
                      {inRoomUsers.map((u) => <UserRow key={u.userId} user={u} />)}
                    </div>
                  )}

                  {/* Online section */}
                  {onlineUsers.length > 0 && (
                    <div className="mb-2">
                      <p className="text-green-400/60 text-xs font-semibold uppercase tracking-wider px-2 py-1">
                        🟢 Online — {onlineUsers.length}
                      </p>
                      {onlineUsers.map((u) => <UserRow key={u.userId} user={u} />)}
                    </div>
                  )}

                  {/* Offline section */}
                  {offlineUsers.length > 0 && (
                    <div>
                      <p className="text-white/20 text-xs font-semibold uppercase tracking-wider px-2 py-1">
                        ⚫ Offline — {offlineUsers.length}
                      </p>
                      {offlineUsers.map((u) => <UserRow key={u.userId} user={u} />)}
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function UserRow({ user }) {
  const { text: statusText, color: statusColor } = STATUS_LABEL[user.status] || STATUS_LABEL['offline'];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-white/5 transition-colors group">

      {/* Avatar with status dot */}
      <div className="relative shrink-0">
        {user.avatarUrl
          ? <img src={user.avatarUrl} alt={user.username} className="w-8 h-8 rounded-full object-cover" />
          : <div className="w-8 h-8 rounded-full bg-primary-600/60 flex items-center justify-center text-xs font-bold text-white">
              {user.username[0]?.toUpperCase()}
            </div>
        }
        <StatusDot
          status={user.status}
          size="sm"
          className="absolute -bottom-0.5 -right-0.5 border-2 border-dark-800 rounded-full"
        />
      </div>

      {/* Name + status */}
      <div className="flex-1 min-w-0">
        <Link to={`/profile/${user.username}`}
          className="text-sm text-white/80 hover:text-white truncate block transition-colors group-hover:text-primary-300">
          {user.username}
        </Link>
        <p className={`text-xs truncate ${statusColor}`}>
          {user.status === 'in-room' && user.roomName
            ? `📚 ${user.roomName}`
            : statusText}
        </p>
      </div>

      {/* Last seen for offline */}
      {user.status === 'offline' && user.lastSeen && (
        <span className="text-white/20 text-xs shrink-0">
          {formatLastSeen(user.lastSeen)}
        </span>
      )}
    </motion.div>
  );
}

function formatLastSeen(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}
