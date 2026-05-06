import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Music } from 'lucide-react';

// Free YouTube playlist IDs for ambient music
const PLAYLISTS = [
  { id: 'lofi',   label: 'Lo-fi Hip Hop',   ytId: 'jfKfPfyJRdk' },
  { id: 'rain',   label: 'Rain Sounds',      ytId: 'mPZkdNFkNps' },
  { id: 'nature', label: 'Nature Ambience',  ytId: 'eKFTSSKCzWA' },
];

export default function MusicPlayer() {
  const [selected, setSelected] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(50);
  const playerRef = useRef(null);
  const iframeRef = useRef(null);

  const handleSelect = (playlist) => {
    setSelected(playlist);
    setPlaying(true);
  };

  const togglePlay = () => setPlaying((p) => !p);

  // Update iframe src when selection or play state changes
  const getSrc = () => {
    if (!selected || !playing) return null;
    return `https://www.youtube.com/embed/${selected.ytId}?autoplay=1&loop=1&playlist=${selected.ytId}&controls=0&modestbranding=1&rel=0`;
  };

  return (
    <div className="flex flex-col gap-4 py-4 px-2">
      <div className="flex items-center gap-2 text-white/60 text-sm">
        <Music className="w-4 h-4 text-primary-400" />
        <span>Ambient Music</span>
        <span className="text-white/30 text-xs ml-auto">Local only — not synced</span>
      </div>

      {/* Playlist selector */}
      <div className="grid grid-cols-3 gap-2">
        {PLAYLISTS.map((p) => (
          <button key={p.id} onClick={() => handleSelect(p)}
            data-testid={`music-playlist-${p.id}`}
            className={`p-3 rounded-xl text-xs font-medium text-center transition-all
              ${selected?.id === p.id && playing
                ? 'bg-primary-600 text-white shadow-glow-purple'
                : 'bg-white/10 text-white/70 hover:bg-white/20'}`}>
            {p.id === 'lofi' ? '🎵' : p.id === 'rain' ? '🌧️' : '🌿'}<br />
            {p.label}
          </button>
        ))}
      </div>

      {/* Controls */}
      {selected && (
        <div className="flex items-center gap-3">
          <button onClick={togglePlay} data-testid="music-play-pause-btn"
            className="p-2.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white transition-colors">
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <span className="text-white/60 text-sm flex-1 truncate">{selected.label}</span>
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-white/40" />
            <input type="range" min={0} max={100} value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              data-testid="music-volume-slider"
              className="w-20 accent-primary-500" />
          </div>
        </div>
      )}

      {/* Hidden YouTube iframe */}
      {getSrc() && (
        <iframe ref={iframeRef} src={getSrc()} title="Ambient Music"
          className="hidden" allow="autoplay" />
      )}

      {!selected && (
        <p className="text-white/30 text-xs text-center py-4">
          Select a playlist to start ambient music
        </p>
      )}
    </div>
  );
}
