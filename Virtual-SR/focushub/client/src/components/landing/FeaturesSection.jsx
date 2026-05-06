import { motion } from 'framer-motion';
import { Timer, MessageSquare, BarChart3, Trophy, Music, Users } from 'lucide-react';

const features = [
  { icon: Users,         title: 'Virtual Study Rooms',    desc: 'Create or join public/private rooms. Study alongside others in real-time.' },
  { icon: Timer,         title: 'Synced Pomodoro Timer',  desc: '25-min focus sessions shared across your entire room via Socket.IO.' },
  { icon: MessageSquare, title: 'Live Group Chat',         desc: 'Real-time chat with typing indicators and emoji support.' },
  { icon: BarChart3,     title: 'Progress Dashboard',     desc: 'Track daily hours, weekly charts, streaks, and focus scores.' },
  { icon: Trophy,        title: 'Gamification',           desc: 'Earn XP, level up, unlock badges, and complete daily challenges.' },
  { icon: Music,         title: 'Ambient Music',          desc: 'Lo-fi, rain sounds, and nature ambience to keep you in the zone.' },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 bg-dark-800">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Everything you need to stay focused</h2>
          <p className="text-white/60 max-w-xl mx-auto">
            FocusHub combines the best productivity tools in one free platform built for students.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass-card p-6 hover:shadow-glow-purple transition-all duration-300 group">
              <div className="w-12 h-12 bg-primary-600/20 rounded-xl flex items-center justify-center mb-4
                              group-hover:bg-primary-600/40 transition-colors">
                <Icon className="w-6 h-6 text-primary-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
