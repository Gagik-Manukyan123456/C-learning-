'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Circle, ChevronRight } from 'lucide-react';
import { Difficulty } from '@shared';

const ROADMAP = [
  {
    level: Difficulty.BEGINNER,
    label: 'Beginner',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10 border-emerald-400/20',
    topics: [
      'Hello World & Compilation',
      'Variables & Data Types',
      'Control Flow',
      'Functions',
      'Arrays & Strings',
      'Pointers Basics',
    ],
  },
  {
    level: Difficulty.INTERMEDIATE,
    label: 'Intermediate',
    color: 'text-primary-light',
    bg: 'bg-primary/10 border-primary/20',
    topics: [
      'Pointers & References',
      'Object-Oriented Programming',
      'Templates',
      'STL Containers',
      'File I/O',
      'Exception Handling',
    ],
  },
  {
    level: Difficulty.ADVANCED,
    label: 'Advanced',
    color: 'text-accent-pink',
    bg: 'bg-accent-pink/10 border-accent-pink/20',
    topics: [
      'Move Semantics',
      'Smart Pointers',
      'Concurrency & Threads',
      'Template Meta-programming',
      'Performance & Profiling',
      'Systems Programming',
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="section-tag inline-flex mb-4">Learning Path</div>
          <h1 className="text-4xl sm:text-5xl font-black mb-4">
            Full C++ <span className="gradient-text">Roadmap</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            A structured path from your first line of code to expert-level mastery.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {ROADMAP.map(({ level, label, color, bg, topics }, idx) => (
            <motion.div
              key={level}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass rounded-2xl p-6 border border-white/5"
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm font-semibold mb-5 ${bg} ${color}`}>
                <span className="w-2 h-2 rounded-full bg-current" />
                {label}
              </div>
              <ul className="space-y-3">
                {topics.map((topic) => (
                  <li key={topic} className="flex items-center gap-3 text-sm text-gray-400">
                    <Circle className="w-4 h-4 text-gray-600 shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>
              <Link
                href={`/courses?level=${level.toLowerCase()}`}
                className={`mt-6 flex items-center gap-1 text-sm font-medium ${color} hover:underline`}
              >
                Start {label} track
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
