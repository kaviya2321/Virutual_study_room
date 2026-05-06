import { motion } from 'framer-motion';

export default function StatCard({ icon: Icon, label, value, sub, color = 'primary', delay = 0 }) {
  const colors = {
    primary: 'text-primary-400 bg-primary-600/20',
    green:   'text-green-400 bg-green-600/20',
    yellow:  'text-yellow-400 bg-yellow-600/20',
    blue:    'text-blue-400 bg-blue-600/20',
    orange:  'text-orange-400 bg-orange-600/20',
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay }} className="glass-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white/50 text-xs font-medium uppercase tracking-wide">{label}</p>
          <p className="text-3xl font-bold text-white mt-1">{value}</p>
          {sub && <p className="text-white/40 text-xs mt-1">{sub}</p>}
        </div>
        <div className={`p-2.5 rounded-xl ${colors[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </motion.div>
  );
}
