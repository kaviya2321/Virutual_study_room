import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Clock, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function HeroSection() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCTA = () => navigate(isAuthenticated ? '/dashboard' : '/register');

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient px-4">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-600/20 border border-primary-500/30 rounded-full px-4 py-1.5 text-sm text-primary-300 mb-6">
            <Zap className="w-3.5 h-3.5" /> The #1 virtual study room for students
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Study Together,{' '}
            <span className="gradient-text">Achieve More</span>
          </h1>

          <p className="text-xl text-white/60 max-w-2xl mx-auto mb-10">
            Join virtual study rooms, sync Pomodoro timers with friends, track your progress,
            and stay motivated with gamification — all completely free.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={handleCTA} data-testid="hero-cta-btn"
              className="btn-primary text-lg px-8 py-4 flex items-center gap-2 justify-center">
              Start Studying <ArrowRight className="w-5 h-5" />
            </button>
            <Link to="/rooms" className="btn-secondary text-lg px-8 py-4 flex items-center gap-2 justify-center">
              <Users className="w-5 h-5" /> Browse Rooms
            </Link>
          </div>
        </motion.div>

        {/* Animated study illustration */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 relative">
          <div className="glass-card p-6 max-w-2xl mx-auto shadow-glow-purple">
            {/* Mock study room UI */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-white/40 text-sm ml-2">Study Room — Deep Work Session</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 space-y-3">
                {/* Timer preview */}
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <div className="text-4xl font-mono font-bold gradient-text">24:37</div>
                  <div className="text-white/40 text-xs mt-1">Focus Session</div>
                </div>
                {/* Participants */}
                <div className="bg-white/5 rounded-xl p-3 flex items-center gap-2">
                  {['A','P','J'].map((l, i) => (
                    <div key={i} className="w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold">
                      {l}
                    </div>
                  ))}
                  <span className="text-white/50 text-xs">3 studying now</span>
                </div>
              </div>
              {/* Chat preview */}
              <div className="bg-white/5 rounded-xl p-3 space-y-2">
                {['Let\'s go! 🚀','On it 💪','Focus! 🎯'].map((msg, i) => (
                  <div key={i} className="text-xs text-white/60 bg-white/5 rounded-lg px-2 py-1">{msg}</div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-8 text-center">
          {[
            { icon: Users, value: '10,000+', label: 'Students' },
            { icon: Clock, value: '500K+', label: 'Study Hours' },
            { icon: Zap, value: '1M+', label: 'Pomodoros' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="w-5 h-5 text-primary-400" />
              <div>
                <div className="font-bold text-white">{value}</div>
                <div className="text-white/50 text-xs">{label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
