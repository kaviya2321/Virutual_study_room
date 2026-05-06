import { motion } from 'framer-motion';
import { Timer, MessageSquare, BarChart3, Trophy, Music, Users, Shield, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Users, color: 'text-purple-400 bg-purple-600/20',
    title: 'Virtual Study Rooms',
    desc: 'Create or join public and private study rooms. Study alongside others in real-time with live presence indicators showing who\'s actively studying.',
  },
  {
    icon: Timer, color: 'text-blue-400 bg-blue-600/20',
    title: 'Synchronized Pomodoro Timer',
    desc: '25-minute focus sessions shared across your entire room via Socket.IO. Everyone starts and breaks together — no more studying out of sync.',
  },
  {
    icon: MessageSquare, color: 'text-green-400 bg-green-600/20',
    title: 'Live Group Chat',
    desc: 'Real-time chat with typing indicators, emoji support, and persistent message history. Stay connected without leaving your study environment.',
  },
  {
    icon: BarChart3, color: 'text-yellow-400 bg-yellow-600/20',
    title: 'Progress Dashboard',
    desc: 'Track daily study hours, weekly productivity charts, focus scores, and study streaks. Visualize your improvement over time.',
  },
  {
    icon: Trophy, color: 'text-orange-400 bg-orange-600/20',
    title: 'Gamification System',
    desc: 'Earn XP points, level up through 5 tiers, unlock achievement badges, and complete dynamic daily challenges tailored to your history.',
  },
  {
    icon: Music, color: 'text-pink-400 bg-pink-600/20',
    title: 'Ambient Music Player',
    desc: 'Built-in lo-fi hip hop, rain sounds, and nature ambience via YouTube. Set the perfect study atmosphere without leaving the app.',
  },
  {
    icon: Shield, color: 'text-red-400 bg-red-600/20',
    title: 'Private Rooms',
    desc: 'Password-protect your study rooms for focused group sessions. Share the room link and password with only the people you want.',
  },
  {
    icon: Zap, color: 'text-cyan-400 bg-cyan-600/20',
    title: 'Real-time Everything',
    desc: 'Powered by Socket.IO — participant lists, timer sync, chat, and notifications all update instantly without page refreshes.',
  },
  {
    icon: Globe, color: 'text-indigo-400 bg-indigo-600/20',
    title: '100% Free',
    desc: 'No subscriptions, no paywalls, no credit card required. FocusHub is completely free for students — forever.',
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-dark-900">
      {/* Hero */}
      <section className="py-20 px-4 text-center bg-hero-gradient">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-extrabold gradient-text mb-4">Everything you need to study better</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-8">
            FocusHub combines the best productivity tools in one free platform built specifically for students.
          </p>
          <Link to="/register" className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2">
            Get Started Free <Zap className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* Features grid */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, color, title, desc }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="glass-card p-6 hover:shadow-glow-purple transition-all duration-300 group">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color} group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white text-lg mb-2">{title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center bg-dark-800">
        <h2 className="text-3xl font-bold gradient-text mb-4">Ready to focus?</h2>
        <p className="text-white/60 mb-8">Join thousands of students already using FocusHub</p>
        <Link to="/register" className="btn-primary text-lg px-8 py-4 inline-block">
          Create Free Account
        </Link>
      </section>
    </div>
  );
}
