'use client';

import { motion } from 'framer-motion';
import { Users, BookOpen, Code2, Trophy } from 'lucide-react';

const STATS = [
  { icon: Users, value: '50K+', label: 'Active Learners', color: 'text-primary-light' },
  { icon: BookOpen, value: '200+', label: 'Lessons', color: 'text-accent' },
  { icon: Code2, value: '1M+', label: 'Lines Compiled', color: 'text-accent-green' },
  { icon: Trophy, value: '12K+', label: 'Certificates Issued', color: 'text-accent-pink' },
];

export function StatsSection() {
  return (
    <section className="py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(({ icon: Icon, value, label, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 mb-3 ${color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-3xl font-black text-white">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
