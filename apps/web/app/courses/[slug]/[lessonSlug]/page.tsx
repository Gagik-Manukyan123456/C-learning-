'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, CheckCircle2, BookOpen, Code2, HelpCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface Lesson {
  id: string;
  title: string;
  content: string; // HTML/Markdown rendered server-side
  difficulty: string;
  durationMinutes: number;
  codeExample?: string;
  hasQuiz: boolean;
  prevSlug?: string;
  nextSlug?: string;
}

export default function LessonPage() {
  const { slug, lessonSlug } = useParams<{ slug: string; lessonSlug: string }>();
  const router = useRouter();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    api
      .get(`/courses/${slug}/lessons/${lessonSlug}`)
      .then((r) => setLesson(r.data.data))
      .catch(() => {});
  }, [slug, lessonSlug]);

  const markComplete = async () => {
    if (!lesson) return;
    setCompleting(true);
    try {
      await api.post(`/progress/complete`, { lessonId: lesson.id });
      toast.success('Lesson completed! +50 XP 🎉');
      if (lesson.hasQuiz) {
        router.push(`/courses/${slug}/${lessonSlug}/quiz`);
      } else if (lesson.nextSlug) {
        router.push(`/courses/${slug}/${lesson.nextSlug}`);
      } else {
        router.push(`/courses/${slug}`);
      }
    } catch {
      toast.error('Could not save progress.');
    } finally {
      setCompleting(false);
    }
  };

  if (!lesson) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mt-6 mb-8">
          <button onClick={() => router.back()} className="hover:text-gray-300 flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
          <span>/</span>
          <span className="text-gray-400">{lesson.title}</span>
        </div>

        {/* Lesson header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-3">
            <Badge label={lesson.difficulty} variant={lesson.difficulty === 'BEGINNER' ? 'green' : lesson.difficulty === 'INTERMEDIATE' ? 'primary' : 'pink'} />
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              {lesson.durationMinutes} min
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black mb-6">{lesson.title}</h1>
        </motion.div>

        {/* Lesson content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 sm:p-8 border border-white/5 mb-6"
        >
          <div
            className="prose prose-invert prose-sm sm:prose-base max-w-none
                        prose-headings:font-black prose-headings:text-white
                        prose-p:text-gray-400 prose-code:text-accent
                        prose-pre:bg-dark-700 prose-pre:rounded-xl"
            dangerouslySetInnerHTML={{ __html: lesson.content }}
          />
        </motion.div>

        {/* Code example */}
        {lesson.codeExample && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass rounded-2xl p-6 border border-primary/10 mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-4 h-4 text-primary-light" />
              <span className="text-sm font-semibold text-primary-light">Code Example</span>
            </div>
            <pre className="font-mono text-sm text-gray-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
              <code>{lesson.codeExample}</code>
            </pre>
            <Button
              variant="ghost"
              size="sm"
              className="mt-4"
              onClick={() => router.push(`/compiler?code=${encodeURIComponent(lesson.codeExample!)}`)}
            >
              <Code2 className="w-3.5 h-3.5" />
              Try in Compiler
            </Button>
          </motion.div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between gap-4 mt-8">
          {lesson.prevSlug ? (
            <Button
              variant="ghost"
              onClick={() => router.push(`/courses/${slug}/${lesson.prevSlug}`)}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
          ) : (
            <div />
          )}

          <Button loading={completing} onClick={markComplete} className="px-8">
            {lesson.hasQuiz ? (
              <>
                Complete & Take Quiz
                <HelpCircle className="w-4 h-4" />
              </>
            ) : (
              <>
                Mark Complete
                <CheckCircle2 className="w-4 h-4" />
              </>
            )}
          </Button>

          {lesson.nextSlug && (
            <Button
              variant="ghost"
              onClick={() => router.push(`/courses/${slug}/${lesson.nextSlug}`)}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
