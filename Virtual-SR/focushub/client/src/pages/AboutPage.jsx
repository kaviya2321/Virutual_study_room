import { motion } from 'framer-motion';
import { BookOpen, Heart, Users, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const values = [
  { icon: Heart,   title: 'Built for Students',  desc: 'Every feature is designed with college students in mind — free, simple, and effective.' },
  { icon: Users,   title: 'Community First',      desc: 'Studying is better together. FocusHub makes remote studying feel like being in the same room.' },
  { icon: Target,  title: 'Focus on What Matters', desc: 'No distractions, no ads, no paywalls. Just you, your goals, and your study group.' },
  { icon: BookOpen,'title': 'Open & Free',         desc: 'FocusHub is completely free. We believe productivity tools should be accessible to everyone.' },
];

const team = [
  { name: 'The FocusHub Team', role: 'Builders & Students', avatar: '🎓' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-dark-900">
      {/* Hero */}
      <section className="py-24 px-4 text-center bg-hero-gradient">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="w-16 h-16 bg-primary-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-8 h-8 text-primary-400" />
          </div>
          <h1 className="text-5xl font-extrabold gradient-text mb-4">About FocusHub</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            FocusHub was built by students, for students. We know how hard it is to stay focused
            when studying alone — so we built a place where you never have to.
          </p>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="glass-card p-10 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
          <p className="text-white/70 text-lg leading-relaxed">
            To make focused, productive studying accessible to every student — regardless of where they are.
            We combine the Pomodoro technique, social accountability, and gamification into one free platform
            that makes studying feel less like a chore and more like a shared journey.
          </p>
        </motion.div>
      </section>

      {/* Values */}
      <section className="py-10 px-4 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold gradient-text text-center mb-12">What we believe in</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 flex gap-4">
              <div className="w-12 h-12 bg-primary-600/20 rounded-xl flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6 text-primary-400" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">{title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-dark-800 mt-10">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '10,000+', label: 'Students' },
            { value: '500K+',   label: 'Study Hours' },
            { value: '1M+',     label: 'Pomodoros' },
            { value: '100%',    label: 'Free' },
          ].map(({ value, label }) => (
            <motion.div key={label} initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              className="glass-card p-6">
              <div className="text-3xl font-extrabold gradient-text">{value}</div>
              <div className="text-white/50 text-sm mt-1">{label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <h2 className="text-3xl font-bold gradient-text mb-4">Join the community</h2>
        <p className="text-white/60 mb-8">Start studying smarter today — it's completely free.</p>
        <Link to="/register" className="btn-primary text-lg px-8 py-4 inline-block">
          Get Started Free
        </Link>
      </section>
    </div>
  );
}
