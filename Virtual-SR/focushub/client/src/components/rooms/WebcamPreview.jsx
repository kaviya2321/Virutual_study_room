import { useState, useRef, useEffect } from 'react';
import { Video, VideoOff } from 'lucide-react';

export default function WebcamPreview() {
  const [active, setActive] = useState(false);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const startCamera = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setActive(true);
    } catch (err) {
      setError('Camera access denied. Please allow camera in browser settings.');
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setActive(false);
  };

  // Cleanup on unmount
  useEffect(() => () => stopCamera(), []);

  return (
    <div className="flex flex-col items-center gap-3 py-4">
      {/* Video preview */}
      <div className="relative w-full max-w-xs aspect-video bg-dark-700 rounded-xl overflow-hidden border border-white/10">
        {active
          ? <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
          : <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <VideoOff className="w-8 h-8 text-white/20" />
              <p className="text-white/30 text-xs">Camera off</p>
            </div>
        }
        {active && (
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-red-500/80 rounded-full px-2 py-0.5">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            <span className="text-white text-xs">LIVE</span>
          </div>
        )}
      </div>

      {error && <p className="text-red-400 text-xs text-center">{error}</p>}

      <button onClick={active ? stopCamera : startCamera}
        data-testid="webcam-toggle-btn"
        className={`flex items-center gap-2 text-sm px-4 py-2 rounded-xl transition-all
          ${active ? 'bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600/30'
                   : 'bg-primary-600/20 text-primary-400 border border-primary-500/30 hover:bg-primary-600/30'}`}>
        {active ? <><VideoOff className="w-4 h-4" /> Turn Off Camera</>
                : <><Video className="w-4 h-4" /> Turn On Camera</>}
      </button>

      <p className="text-white/30 text-xs">Local preview only — not visible to others</p>
    </div>
  );
}
