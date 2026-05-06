import { useNavigate } from 'react-router-dom';
import { LogOut, Trash2, Users, Link2, Copy } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

export default function RoomHeader({ room, participants, onLeave }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isCreator = room?.creatorId === user?.id;

  const handleLeave = async () => {
    await onLeave();
    navigate('/rooms');
    toast.success('Left the room');
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${room.name}"? All members will be disconnected.`)) return;
    try {
      await api.delete(`/api/rooms/${room.id}`);
      toast.success('Room deleted');
      navigate('/rooms');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete room');
    }
  };

  const handleCopyLink = () => {
    const link = `${window.location.origin}/rooms?join=${room.id}`;
    navigator.clipboard.writeText(link).then(() => {
      toast.success('Room link copied! Share it with your friends 🔗');
    }).catch(() => {
      // Fallback for browsers that don't support clipboard API
      const el = document.createElement('textarea');
      el.value = link;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      toast.success('Room link copied!');
    });
  };

  const handleCopyPassword = () => {
    if (room?.isPrivate) {
      toast('Share the room password with your friends separately', { icon: '🔒' });
    }
  };

  return (
    <div className="glass-card p-4 flex items-center justify-between gap-4">
      <div className="flex-1 min-w-0">
        <h1 className="text-lg font-bold text-white truncate">{room?.name}</h1>
        {room?.description && (
          <p className="text-white/50 text-sm truncate">{room.description}</p>
        )}
        <div className="flex items-center gap-1 mt-1 text-white/50 text-xs">
          <Users className="w-3 h-3" />
          <span>{participants.length}/{room?.capacity} studying</span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Invite link button */}
        <button onClick={handleCopyLink} data-testid="room-copy-link-btn"
          className="flex items-center gap-1.5 text-sm text-primary-400 hover:text-primary-300 bg-primary-600/10 hover:bg-primary-600/20 px-3 py-2 rounded-lg transition-colors border border-primary-500/20"
          title="Copy invite link">
          <Copy className="w-4 h-4" /> Invite
        </button>

        {isCreator && (
          <button onClick={handleDelete} data-testid="room-delete-btn"
            className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
            title="Delete room">
            <Trash2 className="w-4 h-4" />
          </button>
        )}
        <button onClick={handleLeave} data-testid="room-leave-btn"
          className="flex items-center gap-1.5 text-sm text-white/70 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg transition-colors">
          <LogOut className="w-4 h-4" /> Leave
        </button>
      </div>
    </div>
  );
}
