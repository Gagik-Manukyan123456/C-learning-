'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, Code2, TrendingUp, Activity } from 'lucide-react';
import api from '@/lib/api';

interface AdminStats {
  totalUsers: number;
  totalCourses: number;
  totalLessons: number;
  totalCompilations: number;
  activeUsersToday: number;
  recentSignups: { id: string; name: string; email: string; createdAt: string }[];
}

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    api.get('/admin/stats').then((r) => setStats(r.data.data)).catch(() => {});
  }, []);

  const CARDS = stats
    ? [
        { label: 'Total Users', value: stats.totalUsers.toLocaleString(), icon: Users, color: 'text-primary-light', bg: 'bg-primary/10' },
        { label: 'Courses', value: stats.totalCourses, icon: BookOpen, color: 'text-accent', bg: 'bg-accent/10' },
        { label: 'Lessons', value: stats.totalLessons, icon: BookOpen, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
        { label: 'Compilations Today', value: stats.totalCompilations.toLocaleString(), icon: Code2, color: 'text-accent-pink', bg: 'bg-accent-pink/10' },
        { label: 'Active Today', value: stats.activeUsersToday, icon: Activity, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
        { label: 'Growth', value: '+12%', icon: TrendingUp, color: 'text-teal-400', bg: 'bg-teal-400/10' },
      ]
    : [];

  return (
    <div>
      <h1 className="text-2xl font-black mb-8">Platform Overview</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {CARDS.map(({ label, value, icon: Icon, color, bg }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="glass rounded-2xl p-5 border border-white/5"
          >
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <p className="text-2xl font-black">{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </motion.div>
        ))}
        {!stats &&
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl p-5 border border-white/5 h-24 animate-pulse" />
          ))}
      </div>

      {/* Recent signups */}
      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5">
          <h2 className="font-semibold">Recent Sign-ups</h2>
        </div>
        <div className="divide-y divide-white/5">
          {stats?.recentSignups.map((u) => (
            <div key={u.id} className="flex items-center justify-between px-6 py-3">
              <div>
                <p className="text-sm font-medium text-gray-200">{u.name}</p>
                <p className="text-xs text-gray-500">{u.email}</p>
              </div>
              <span className="text-xs text-gray-600">
                {new Date(u.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))}
          {!stats?.recentSignups?.length && (
            <p className="text-sm text-gray-600 text-center py-8">No data yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
