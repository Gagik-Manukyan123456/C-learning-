'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface Question {
  id: string;
  text: string;
  options: { id: string; text: string }[];
  correctId: string;
  explanation: string;
}

interface QuizData {
  id: string;
  lessonId: string;
  title: string;
  questions: Question[];
}

export default function QuizPage() {
  const { slug, lessonSlug } = useParams<{ slug: string; lessonSlug: string }>();
  const router = useRouter();
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    api.get(`/courses/${slug}/lessons/${lessonSlug}/quiz`).then((r) => setQuiz(r.data.data)).catch(() => {});
  }, [slug, lessonSlug]);

  const question = quiz?.questions[current];
  const total = quiz?.questions.length ?? 0;

  const answer = (optId: string) => {
    if (answered) return;
    setSelected(optId);
    setAnswered(true);
    if (optId === question?.correctId) setScore((s) => s + 1);
  };

  const next = async () => {
    if (current + 1 < total) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setFinished(true);
      try {
        await api.post('/progress/quiz', { quizId: quiz!.id, score, total });
        toast.success(`Quiz done! ${score}/${total} correct 🎉`);
      } catch {
        // non-blocking
      }
    }
  };

  if (!quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / total) * 100);
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-3xl p-10 text-center max-w-md border border-white/10"
        >
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-3xl font-black mb-2">{pct >= 70 ? 'Great job! 🎉' : 'Keep going!'}</h2>
          <p className="text-gray-400 mb-6">
            You scored <span className="text-white font-bold">{score}/{total}</span> ({pct}%)
          </p>
          <ProgressBar value={pct} color={pct >= 70 ? 'green' : 'primary'} />
          <div className="flex flex-col gap-3 mt-8">
            <Button onClick={() => router.push(`/courses/${slug}`)}>Back to Course</Button>
            <Button variant="ghost" onClick={() => router.push('/dashboard')}>Dashboard</Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Question {current + 1} of {total}</span>
            <span>{score} correct</span>
          </div>
          <ProgressBar value={((current) / total) * 100} size="sm" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
          >
            <div className="glass rounded-2xl p-6 sm:p-8 border border-white/5 mb-5">
              <p className="text-lg font-semibold text-white mb-6">{question?.text}</p>
              <div className="space-y-3">
                {question?.options.map((opt) => {
                  let cls = 'border border-white/10 text-gray-300 hover:border-primary/40 hover:bg-white/5';
                  if (answered) {
                    if (opt.id === question.correctId) cls = 'border-emerald-400/60 bg-emerald-400/10 text-emerald-300';
                    else if (opt.id === selected) cls = 'border-red-400/60 bg-red-400/10 text-red-300';
                    else cls = 'border-white/5 text-gray-600 opacity-50';
                  } else if (opt.id === selected) {
                    cls = 'border-primary/60 bg-primary/10 text-primary-light';
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => answer(opt.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${cls} flex items-center gap-3`}
                    >
                      {answered && opt.id === question.correctId && <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />}
                      {answered && opt.id === selected && opt.id !== question.correctId && <XCircle className="w-4 h-4 shrink-0 text-red-400" />}
                      {opt.text}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Explanation */}
            <AnimatePresence>
              {answered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="glass rounded-xl p-4 border border-primary/10 text-sm text-gray-400 mb-5"
                >
                  <span className="font-semibold text-primary-light">Explanation: </span>
                  {question?.explanation}
                </motion.div>
              )}
            </AnimatePresence>

            <Button onClick={next} disabled={!answered} className="w-full">
              {current + 1 < total ? (
                <>Next Question <ArrowRight className="w-4 h-4" /></>
              ) : (
                <>Finish Quiz <Trophy className="w-4 h-4" /></>
              )}
            </Button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
