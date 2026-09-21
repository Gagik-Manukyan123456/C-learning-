'use client';

import { motion } from 'framer-motion';
import {
  Cpu, Brain, Trophy, BarChart3, Shield, Users, Code2, BookOpen,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Cpu,
    title: 'Live C++ Compiler',
    desc: 'Write and run C++ code directly in your browser with our secure sandboxed execution environment.',
    color: 'from-primary to-indigo-400',
  },
  {
    icon: Brain,
    title: 'AI Coding Assistant',
    desc: 'Get real-time hints, explanations, and code reviews powered by AI, tailored for C++.',
    color: 'from-accent to-cyan-300',
  },
  {
    icon: BookOpen,
    title: 'Structured Roadmap',
    desc: 'A carefully designed learning path from beginner basics to advanced STL, templates, and systems programming.',
    color: 'from-emerald-400 to-teal-400',
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    desc: 'Detailed dashboards to visualize your learning velocity, streaks, and knowledge map.',
    color: 'from-accent-pink to-rose-400',
  },
  {
    icon: Trophy,
    title: 'Achievements & XP',
    desc: 'Earn XP, unlock badges, climb the leaderboard, and receive verified course certificates.',
    color: 'from-yellow-400 to-orange-400',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    desc: 'JWT auth, OAuth, rate limiting, CSRF protection, and input sanitization throughout.',
    color: 'from-violet-400 to-purple-400',
  },
  {
    icon: Users,
    title: 'Community Forum',
    desc: 'Ask questions, share solutions, and collaborate with 50,000+ fellow C++ developers.',
    color: 'from-sky-400 to-blue-400',
  },
  {
    icon: Code2,
    title: 'Interactive Quizzes',
    desc: 'Test your understanding after every lesson with adaptive quizzes and instant feedback.',
    color: 'from-fuchsia-400 to-pink-400',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="section-tag inline-flex mb-4">Everything you need</div>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Built for <span className="gradient-text">serious learners</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Every feature is carefully crafted to accelerate your C++ journey.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 cursor-default group border border-white/5 hover:border-white/10 transition-all"
            >
              <div
                className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-white mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
