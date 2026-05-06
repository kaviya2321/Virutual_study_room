import { useState, useEffect, useCallback } from 'react';
import { Plus, Search, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import RoomCard from '../components/rooms/RoomCard';
import CreateRoomModal from '../components/rooms/CreateRoomModal';
import LoadingSpinner from '../components/ui/LoadingSpinner';

export default function StudyRoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [searchParams] = useSearchParams();

  const fetchRooms = useCallback(async (q = '') => {
    setLoading(true);
    try {
      const { data } = await api.get('/api/rooms', { params: q ? { search: q } : {} });
      setRooms(data.rooms);
    } catch (_) {
      setRooms([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => { fetchRooms(); }, [fetchRooms]);

  // Debounced search
  useEffect(() => {
    const t = setTimeout(() => fetchRooms(search), 300);
    return () => clearTimeout(t);
  }, [search, fetchRooms]);

  // Handle invite link: ?join=roomId — highlight the room
  const joinRoomId = searchParams.get('join');
  const highlightedRoom = joinRoomId ? rooms.find(r => String(r.id) === joinRoomId) : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Study Rooms</h1>
          <p className="text-white/50 text-sm mt-1">Find a room or create your own</p>
        </div>
        <button onClick={() => setShowCreate(true)} data-testid="create-room-btn"
          className="btn-primary flex items-center gap-2 self-start sm:self-auto">
          <Plus className="w-4 h-4" /> Create Room
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input
          type="text"
          placeholder="Search rooms..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-testid="rooms-search-input"
          className="input-field pl-10"
        />
      </div>

      {/* Room grid */}
      {loading ? (
        <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>
      ) : rooms.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-center py-20 glass-card">
          <BookOpen className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/50 font-medium">
            {search ? `No rooms matching "${search}"` : 'No study rooms yet'}
          </p>
          <p className="text-white/30 text-sm mt-1">Be the first to create one!</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rooms.map((room, i) => (
            <motion.div key={room.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={joinRoomId && String(room.id) === joinRoomId ? 'ring-2 ring-primary-500 rounded-2xl' : ''}>
              <RoomCard room={room} autoOpen={joinRoomId && String(room.id) === joinRoomId} />
            </motion.div>
          ))}
        </div>
      )}

      {showCreate && <CreateRoomModal onClose={() => setShowCreate(false)} />}
    </div>
  );
}
