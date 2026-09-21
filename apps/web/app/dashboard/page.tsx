'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Flame, Trophy, BookOpen, Clock, Star, TrendingUp, Award, ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';

interface DashboardData {
  xp: number;
  streak: number;
  completedLessons: number;
  totalLessons: number;
  recentLessons: { id: string; title: string; completedAt: string }[];
  achievements: { id: string; title: string; icon: string }[];
  overallProgress: number;
}

const STAT_CARDS = (d: DashboardData) => [
  { label: 'Total XP', value: d.xp.toLocaleString(), icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  { label: 'Day Streak', value: `${d.streak} 🔥`, icon: Flame, color: 'text-orange-400', bg: 'bg-orange-400/10' },
  { label: 'Lessons Done', value: d.completedLessons, icon: BookOpen, color: 'text-primary-light', bg: 'bg-primary/10' },
  { label: 'Progress', value: `${d.overallProgress}%`, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
];

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    api.get('/users/dashboard').then((r) => setData(r.data.data)).catch(() => {});
  }, []);

  const initials = user?.name
    ?.split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '?';

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-10 mt-6"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-primary/20">
            {initials}
          </div>
          <div>
            <p className="text-gray-500 text-sm">Welcome back,</p>
            <h1 className="text-2xl font-black">{user?.name ?? 'Learner'}</h1>
          </div>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {data &&
            STAT_CARDS(data).map(({ label, value, icon: Icon, color, bg }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="glass rounded-2xl p-5 border border-white/5"
              >
                <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <p className="text-2xl font-black">{value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{label}</p>
              </motion.div>
            ))}
          {!data &&
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass rounded-2xl p-5 border border-white/5 animate-pulse h-24" />
            ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Progress section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 glass rounded-2xl p-6 border border-white/5"
          >
            <h2 className="font-bold text-lg mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-light" /> Learning Progress
            </h2>
            <div className="space-y-5">
              <ProgressBar value={data?.overallProgress ?? 0} label="Overall C++ Mastery" color="primary" />
              <ProgressBar value={70} label="Beginner Track" color="green" />
              <ProgressBar value={30} label="Intermediate Track" color="accent" />
              <ProgressBar value={0} label="Advanced Track" color="pink" />
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-semibold text-gray-400 mb-4">Recent Lessons</h3>
              {data?.recentLessons.length ? (
                <ul className="space-y-2">
                  {data.recentLessons.map((l) => (
                    <li key={l.id} className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-white/3 hover:bg-white/5 transition-all">
                      <div className="flex items-center gap-3">
                        <BookOpen className="w-4 h-4 text-primary-light" />
                        <span className="text-sm text-gray-300">{l.title}</span>
                      </div>
                      <span className="text-xs text-gray-600">
                        {new Date(l.completedAt).toLocaleDateString()}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-600 text-center py-6">
                  No lessons completed yet.{' '}
                  <Link href="/courses" className="text-primary-light hover:underline">
                    Start learning!
                  </Link>
                </p>
              )}
            </div>
          </motion.div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-5 border border-white/5"
            >
              <h2 className="font-bold mb-4 flex items-center gap-2 text-base">
                <Trophy className="w-4 h-4 text-yellow-400" /> Achievements
              </h2>
              {data?.achievements.length ? (
                <div className="flex flex-wrap gap-2">
                  {data.achievements.map((a) => (
                    <div
                      key={a.id}
                      title={a.title}
                      className="w-11 h-11 rounded-xl glass flex items-center justify-center text-xl cursor-default hover:scale-110 transition-transform"
                    >
                      {a.icon}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-600">Complete lessons to earn achievements.</p>
              )}
              <Link
                href="/achievements"
                className="mt-4 flex items-center gap-1 text-xs text-primary-light hover:underline"
              >
                View all <ChevronRight className="w-3 h-3" />
              </Link>
            </motion.div>

            {/* Quick actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 }}
              className="glass rounded-2xl p-5 border border-white/5"
            >
              <h2 className="font-bold mb-4 text-base">Quick Actions</h2>
              <div className="space-y-2">
                {[
                  { label: 'Continue Learning', href: '/courses', icon: '📖' },
                  { label: 'Try Compiler', href: '/compiler', icon: '⚡' },
                  { label: 'View Roadmap', href: '/roadmap', icon: '🗺️' },
                  { label: 'Leaderboard', href: '/leaderboard', icon: '🏆' },
                ].map(({ label, href, icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all text-sm text-gray-300 hover:text-white"
                  >
                    <span>{icon}</span>
                    {label}
                    <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-40" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
