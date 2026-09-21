'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, Clock, CheckCircle2, Circle, ChevronRight } from 'lucide-react';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import api from '@/lib/api';
import { Difficulty } from '@shared';

interface LessonItem {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  durationMinutes: number;
  order: number;
  completed: boolean;
}

interface CourseDetail {
  id: string;
  title: string;
  description: string;
  slug: string;
  difficulty: Difficulty;
  lessons: LessonItem[];
}

const DIFF_COLOR: Record<Difficulty, 'green' | 'primary' | 'pink'> = {
  [Difficulty.BEGINNER]: 'green',
  [Difficulty.INTERMEDIATE]: 'primary',
  [Difficulty.ADVANCED]: 'pink',
};

export default function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const [course, setCourse] = useState<CourseDetail | null>(null);

  useEffect(() => {
    api.get(`/courses/${slug}`).then((r) => setCourse(r.data.data)).catch(() => {});
  }, [slug]);

  if (!course) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const completed = course.lessons.filter((l) => l.completed).length;
  const progress = course.lessons.length
    ? Math.round((completed / course.lessons.length) * 100)
    : 0;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => router.push('/courses')}
          className="text-sm text-gray-500 hover:text-gray-300 mb-6"
        >
          ← Back to Courses
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Badge label={course.difficulty} variant={DIFF_COLOR[course.difficulty]} />
          <h1 className="text-4xl font-black mt-3 mb-2">{course.title}</h1>
          <p className="text-gray-400 mb-6">{course.description}</p>
          <ProgressBar value={progress} label="Course Progress" />
        </motion.div>

        <div className="mt-10 space-y-3">
          {course.lessons.map((lesson, i) => (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                href={`/courses/${slug}/${lesson.slug}`}
                className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 hover:border-primary/20 transition-all"
              >
                {lesson.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-600 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-200 truncate">{lesson.title}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                    <BookOpen className="w-3 h-3" />
                    Lesson {lesson.order}
                    <Clock className="w-3 h-3 ml-2" />
                    {lesson.durationMinutes} min
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
