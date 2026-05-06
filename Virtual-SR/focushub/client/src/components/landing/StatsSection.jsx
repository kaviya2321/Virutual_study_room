import { motion } from 'framer-motion';
import { Users, Clock, Zap, Trophy } from 'lucide-react';

const stats = [
  { icon: Users,  value: '10,000+', label: 'Active Students' },
  { icon: Clock,  value: '500K+',   label: 'Study Hours Logged' },
  { icon: Zap,    value: '1M+',     label: 'Pomodoros Completed' },
  { icon: Trophy, value: '50K+',    label: 'Badges Earned' },
];

export default function StatsSection() {
  return (
    <section className="py-20 px-4 bg-dark-700">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass-card p-6 text-center">
              <Icon className="w-8 h-8 text-primary-400 mx-auto mb-3" />
              <div className="text-3xl font-extrabold gradient-text">{value}</div>
              <div className="text-white/60 text-sm mt-1">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
