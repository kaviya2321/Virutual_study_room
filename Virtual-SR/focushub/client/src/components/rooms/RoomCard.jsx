import { useState } from 'react';
import { Users, Lock, Unlock } from 'lucide-react';
import { motion } from 'framer-motion';
import JoinRoomModal from './JoinRoomModal';

export default function RoomCard({ room, autoOpen = false }) {
  const [showJoin, setShowJoin] = useState(autoOpen);
  const isFull = room.memberCount >= room.capacity;
  const fillPct = Math.min((room.memberCount / room.capacity) * 100, 100);

  return (
    <>
      <motion.div whileHover={{ y: -2 }} className="glass-card p-5 flex flex-col gap-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              {room.isPrivate
                ? <Lock className="w-4 h-4 text-yellow-400 shrink-0" />
                : <Unlock className="w-4 h-4 text-green-400 shrink-0" />}
              <h3 className="font-semibold text-white truncate">{room.name}</h3>
            </div>
            {room.description && (
              <p className="text-white/50 text-xs mt-1 line-clamp-2">{room.description}</p>
            )}
          </div>
          {isFull && (
            <span className="shrink-0 text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full">
              Full
            </span>
          )}
        </div>

        {/* Capacity bar */}
        <div>
          <div className="flex justify-between text-xs text-white/50 mb-1">
            <span className="flex items-center gap-1"><Users className="w-3 h-3" />{room.memberCount} studying</span>
            <span>{room.memberCount}/{room.capacity}</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary-600 to-blue-500 rounded-full transition-all"
              style={{ width: `${fillPct}%` }} />
          </div>
        </div>

        {/* Join button */}
        <button
          onClick={() => setShowJoin(true)}
          disabled={isFull}
          data-testid={`room-card-join-btn-${room.id}`}
          className="btn-primary text-sm py-2 w-full disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100">
          {isFull ? 'Room Full' : room.isPrivate ? '🔒 Join with Password' : 'Join Room'}
        </button>
      </motion.div>

      {showJoin && <JoinRoomModal room={room} onClose={() => setShowJoin(false)} />}
    </>
  );
}
