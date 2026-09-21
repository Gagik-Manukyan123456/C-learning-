'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle2, Circle, ChevronRight } from 'lucide-react';

const ROADMAP = [
  {
    level: 'Beginner',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10 border-emerald-400/20',
    topics: ['Hello World & Compilation', 'Variables & Data Types', 'Control Flow', 'Functions', 'Arrays & Strings'],
  },
  {
    level: 'Intermediate',
    color: 'text-primary-light',
    bg: 'bg-primary/10 border-primary/20',
    topics: ['Pointers & References', 'Object-Oriented Programming', 'Templates', 'STL Containers', 'File I/O'],
  },
  {
    level: 'Advanced',
    color: 'text-accent-pink',
    bg: 'bg-accent-pink/10 border-accent-pink/20',
    topics: ['Move Semantics', 'Smart Pointers', 'Concurrency', 'Meta-programming', 'Performance & Profiling'],
  },
];

export function RoadmapPreview() {
  return (
    <section className="py-24 bg-gradient-to-b from-transparent via-dark-800/50 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="section-tag inline-flex mb-4">Learning Path</div>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Your C++ <span className="gradient-text">Roadmap</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            A structured, progressive curriculum from your very first line to expert-level mastery.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {ROADMAP.map(({ level, color, bg, topics }, idx) => (
            <motion.div
              key={level}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass rounded-2xl p-6 border border-white/5"
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm font-semibold mb-5 ${bg} ${color}`}>
                <span className="w-2 h-2 rounded-full bg-current" />
                {level}
              </div>

              <ul className="space-y-3">
                {topics.map((topic, ti) => (
                  <li key={topic} className="flex items-center gap-3 text-sm text-gray-400">
                    {idx === 0 && ti < 2 ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-gray-600 shrink-0" />
                    )}
                    {topic}
                  </li>
                ))}
              </ul>

              <Link
                href={`/courses?level=${level.toLowerCase()}`}
                className={`mt-6 flex items-center gap-1 text-sm font-medium ${color} hover:underline`}
              >
                Start {level} track
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/roadmap" className="btn-ghost">
            View Full Roadmap
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
