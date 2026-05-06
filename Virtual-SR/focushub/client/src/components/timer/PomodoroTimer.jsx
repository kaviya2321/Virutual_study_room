import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTimer } from '../../hooks/useTimer';

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function PomodoroTimer({ roomId }) {
  const { mode, timeLeft, isRunning, progress, formattedTime, start, pause, reset } = useTimer(roomId);

  const strokeOffset = CIRCUMFERENCE * (1 - progress);
  const isFocus = mode === 'focus';

  return (
    <div className="flex flex-col items-center gap-6 py-6">
      {/* Mode badge */}
      <AnimatePresence mode="wait">
        <motion.div key={mode}
          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold border
            ${isFocus
              ? 'bg-primary-600/20 border-primary-500/40 text-primary-300'
              : 'bg-green-600/20 border-green-500/40 text-green-300'}`}>
          {isFocus ? <Brain className="w-4 h-4" /> : <Coffee className="w-4 h-4" />}
          {isFocus ? 'Focus Session' : 'Break Time'}
        </motion.div>
      </AnimatePresence>

      {/* Circular timer */}
      <div className="relative w-40 h-40" data-testid="pomodoro-timer-circle">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          {/* Track */}
          <circle cx="60" cy="60" r={RADIUS} fill="none"
            stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
          {/* Progress ring */}
          <circle cx="60" cy="60" r={RADIUS} fill="none"
            stroke={isFocus ? '#8b5cf6' : '#22c55e'}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeOffset}
            style={{ transition: 'stroke-dashoffset 1s linear' }}
          />
        </svg>

        {/* Time display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-mono font-bold text-white" data-testid="pomodoro-time-display">
            {formattedTime}
          </span>
          <span className="text-white/40 text-xs mt-0.5">
            {isRunning ? 'running' : 'paused'}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button onClick={reset} data-testid="timer-reset-btn"
          className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all"
          title="Reset">
          <RotateCcw className="w-5 h-5" />
        </button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={isRunning ? pause : start}
          data-testid={isRunning ? 'timer-pause-btn' : 'timer-start-btn'}
          className={`p-4 rounded-2xl font-semibold text-white transition-all shadow-glow-purple
            ${isFocus ? 'bg-primary-600 hover:bg-primary-500' : 'bg-green-600 hover:bg-green-500'}`}>
          {isRunning
            ? <Pause className="w-6 h-6" />
            : <Play className="w-6 h-6 ml-0.5" />}
        </motion.button>

        {/* Spacer to balance layout */}
        <div className="w-11" />
      </div>

      {/* Session info */}
      <p className="text-white/40 text-xs text-center">
        {isFocus ? '25 min focus · 5 min break' : 'Take a breather — you earned it!'}
      </p>
    </div>
  );
}
