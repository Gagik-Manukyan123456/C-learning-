'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Search, Clock, BookOpen, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Input } from '@/components/ui/Input';
import api from '@/lib/api';
import { Difficulty } from '@shared';

interface Course {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  lessonCount: number;
  durationMinutes: number;
  progress: number;
  slug: string;
}

const DIFF_COLOR: Record<Difficulty, 'green' | 'primary' | 'pink'> = {
  BEGINNER: 'green',
  INTERMEDIATE: 'primary',
  ADVANCED: 'pink',
};

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'ALL' | Difficulty>('ALL');

  const FILTER_OPTIONS: Array<'ALL' | Difficulty> = [
    'ALL',
    Difficulty.BEGINNER,
    Difficulty.INTERMEDIATE,
    Difficulty.ADVANCED,
  ];

  useEffect(() => {
    api.get('/courses').then((r) => setCourses(r.data.data)).catch(() => {});
  }, []);

  const filtered = courses.filter((c) => {
    const matchQ = c.title.toLowerCase().includes(query.toLowerCase());
    const matchF = filter === 'ALL' || c.difficulty === filter;
    return matchQ && matchF;
  });

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="section-tag mb-3">All Courses</div>
          <h1 className="text-4xl font-black mb-2">Learn C++ Your Way</h1>
          <p className="text-gray-400">Choose a course and start building real skills today.</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <Input
              placeholder="Search courses…"
              icon={Search}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {FILTER_OPTIONS.map((d) => (
              <button
                key={d}
                onClick={() => setFilter(d)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  filter === d
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'glass text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                {d === 'ALL' ? 'All' : d.charAt(0) + d.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Course grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <Link
                href={`/courses/${course.slug}`}
                className="block glass rounded-2xl p-6 border border-white/5 hover:border-primary/20 transition-all h-full"
              >
                <div className="flex items-start justify-between mb-4">
                  <Badge label={course.difficulty} variant={DIFF_COLOR[course.difficulty]} />
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="w-3.5 h-3.5" />
                    {Math.round(course.durationMinutes / 60)}h
                  </div>
                </div>

                <h3 className="font-bold text-lg mb-2 group-hover:text-primary-light transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{course.description}</p>

                <div className="mt-auto">
                  <ProgressBar value={course.progress} size="sm" />
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      {course.lessonCount} lessons
                    </span>
                    <span className="text-xs text-primary-light flex items-center gap-1 font-medium">
                      Continue
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Skeleton fallback */}
          {!courses.length &&
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass rounded-2xl p-6 border border-white/5 animate-pulse h-52" />
            ))}
        </div>
      </div>
    </div>
  );
}
