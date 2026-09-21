'use client';

import { useEffect, useState } from 'react';
import { BarChart3, Users, BookOpen } from 'lucide-react';
import api from '@/lib/api';

interface Stats {
  totalUsers: number;
  totalCourses: number;
  totalLessons: number;
  activeUsersToday: number;
}

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api.get('/admin/stats').then((r) => setStats(r.data.data)).catch(() => {});
  }, []);

  const cards = stats
    ? [
        { label: 'Total Users', value: stats.totalUsers, icon: Users },
        { label: 'Courses', value: stats.totalCourses, icon: BookOpen },
        { label: 'Lessons', value: stats.totalLessons, icon: BookOpen },
        { label: 'Active Today', value: stats.activeUsersToday, icon: BarChart3 },
      ]
    : [];

  return (
    <div>
      <h1 className="text-2xl font-black mb-8 flex items-center gap-2">
        <BarChart3 className="w-6 h-6 text-primary-light" />
        Analytics
      </h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="glass rounded-2xl p-5 border border-white/5">
            <Icon className="w-5 h-5 text-primary-light mb-3" />
            <p className="text-2xl font-black">{value.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
        {!stats &&
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl p-5 border border-white/5 h-24 animate-pulse" />
          ))}
      </div>
    </div>
  );
}
