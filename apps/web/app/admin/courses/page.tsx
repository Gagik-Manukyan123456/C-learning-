'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import api from '@/lib/api';
import { Difficulty } from '@shared';

interface AdminCourse {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  lessonCount: number;
  published: boolean;
}

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<AdminCourse[]>([]);

  useEffect(() => {
    api.get('/courses').then((r) => setCourses(r.data.data)).catch(() => {});
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-black">Manage Courses</h1>
        <Button size="sm">
          <Plus className="w-4 h-4" />
          Add Course
        </Button>
      </div>

      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-xs text-gray-500 uppercase tracking-widest">
              <th className="text-left px-6 py-3">Title</th>
              <th className="text-left px-6 py-3">Difficulty</th>
              <th className="text-left px-6 py-3">Lessons</th>
              <th className="text-right px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {courses.map((c) => (
              <tr key={c.id} className="hover:bg-white/2">
                <td className="px-6 py-3 font-medium text-gray-200">{c.title}</td>
                <td className="px-6 py-3">
                  <Badge label={c.difficulty} variant="gray" />
                </td>
                <td className="px-6 py-3 text-gray-500">{c.lessonCount}</td>
                <td className="px-6 py-3">
                  <div className="flex justify-end gap-2">
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-primary-light hover:bg-primary/10">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-red-400 hover:bg-red-400/10">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!courses.length && (
          <p className="text-center text-gray-600 py-10 text-sm">No courses yet. Run the seed script or add one.</p>
        )}
      </div>
    </div>
  );
}
