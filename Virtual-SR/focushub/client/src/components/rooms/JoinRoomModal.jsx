import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../services/api';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function JoinRoomModal({ room, onClose }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleJoin = async () => {
    setLoading(true);
    setError('');
    try {
      await api.post(`/api/rooms/${room.id}/join`, room.isPrivate ? { password } : {});
      toast.success(`Joined "${room.name}"!`);
      navigate(`/rooms/${room.id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to join room');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="glass-card p-6 w-full max-w-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white">Join "{room.name}"</h2>
            <button onClick={onClose} className="text-white/50 hover:text-white"><X className="w-5 h-5" /></button>
          </div>

          {room.isPrivate && (
            <div className="mb-4">
              <Input label="Room Password" type="password" placeholder="Enter room password"
                value={password} onChange={(e) => setPassword(e.target.value)}
                data-testid="join-room-password-input" />
            </div>
          )}

          {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

          <div className="flex gap-3">
            <Button variant="secondary" onClick={onClose} className="flex-1">Cancel</Button>
            <Button onClick={handleJoin} isLoading={loading} className="flex-1"
              data-testid="join-room-confirm-btn">
              Join
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
