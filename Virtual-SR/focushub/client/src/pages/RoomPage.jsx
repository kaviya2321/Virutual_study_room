import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Timer, MessageSquare, Music } from 'lucide-react';
import { useRoom } from '../hooks/useRoom';
import RoomHeader from '../components/rooms/RoomHeader';
import ParticipantList from '../components/rooms/ParticipantList';
import PomodoroTimer from '../components/timer/PomodoroTimer';
import LiveChat from '../components/chat/LiveChat';
import MusicPlayer from '../components/music/MusicPlayer';
import WebcamPreview from '../components/rooms/WebcamPreview';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const TABS = [
  { id: 'timer', label: 'Timer', icon: Timer },
  { id: 'chat',  label: 'Chat',  icon: MessageSquare },
  { id: 'music', label: 'Music', icon: Music },
];

export default function RoomPage() {
  const { id } = useParams();
  const { room, participants, loading, error, leaveRoom } = useRoom(id);
  const [activeTab, setActiveTab] = useState('timer');

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) return <Navigate to="/rooms" replace />;

  return (
    <div className="space-y-4">
      <RoomHeader room={room} participants={participants} onLeave={leaveRoom} />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Main content */}
        <div className="lg:col-span-3 space-y-4">
          {/* Tab bar */}
          <div className="flex gap-1 glass-card p-1">
            {TABS.map(({ id: tabId, label, icon: Icon }) => (
              <button key={tabId} onClick={() => setActiveTab(tabId)}
                data-testid={`room-tab-${tabId}`}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-sm font-medium transition-all
                  ${activeTab === tabId ? 'bg-primary-600 text-white shadow-glow-purple' : 'text-white/60 hover:text-white hover:bg-white/10'}`}>
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>

          {/* Tab content — stubs for Units 3, 4, 6 */}
          <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 text-center min-h-[300px] flex items-center justify-center">
            {activeTab === 'timer' && <PomodoroTimer roomId={parseInt(id)} />}
            {activeTab === 'chat'  && <LiveChat roomId={parseInt(id)} />}
            {activeTab === 'music' && <MusicPlayer />}
            {activeTab === 'chat' && (
              <div>
                <MessageSquare className="w-12 h-12 text-primary-400 mx-auto mb-3" />
                <p className="text-white/60">Live Chat — coming in Unit 4</p>
              </div>
            )}
            {activeTab === 'music' && (
              <div>
                <Music className="w-12 h-12 text-primary-400 mx-auto mb-3" />
                <p className="text-white/60">Music Player — coming in Unit 6</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <ParticipantList participants={participants} />
          <WebcamPreview />
        </div>
      </div>
    </div>
  );
}
