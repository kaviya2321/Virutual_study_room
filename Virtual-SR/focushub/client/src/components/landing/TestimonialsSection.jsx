import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  { name: 'Priya S.', role: 'Computer Science, Year 3', avatar: 'P',
    text: 'FocusHub completely changed how I study. The synced Pomodoro timer keeps our whole group on track!' },
  { name: 'Alex M.', role: 'Pre-Med Student', avatar: 'A',
    text: 'I love the gamification. Maintaining my streak and earning badges actually motivates me to study every day.' },
  { name: 'Jordan K.', role: 'Engineering, Year 2', avatar: 'J',
    text: 'The ambient music + study rooms combo is perfect. It feels like studying in a library with friends.' },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-4 bg-dark-900">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Loved by students</h2>
          <p className="text-white/60">Join thousands of students already using FocusHub</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, avatar, text }, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="glass-card p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-6">"{text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center font-bold">
                  {avatar}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{name}</div>
                  <div className="text-white/50 text-xs">{role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
