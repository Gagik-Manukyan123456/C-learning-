'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, BookOpen, BarChart3, Settings, ShieldCheck,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Role } from '@shared';

const ADMIN_NAV = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Users', href: '/admin/users', icon: Users },
  { label: 'Courses', href: '/admin/courses', icon: BookOpen },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  // Guard: only admins allowed
  useEffect(() => {
    if (!user) { router.push('/auth/login'); return; }
    if (user.role !== Role.ADMIN) { router.push('/dashboard'); }
  }, [user, router]);

  if (!user || user.role !== Role.ADMIN) return null;

  return (
    <div className="min-h-screen flex pt-16">
      {/* Sidebar */}
      <aside className="hidden md:flex w-60 shrink-0 border-r border-white/5 bg-dark-800 flex-col pt-6 pb-4 px-3 fixed top-16 bottom-0">
        <div className="flex items-center gap-2 px-3 mb-6">
          <ShieldCheck className="w-5 h-5 text-primary-light" />
          <span className="text-sm font-bold text-gray-300">Admin Panel</span>
        </div>
        <nav className="space-y-1 flex-1">
          {ADMIN_NAV.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-primary/10 text-primary-light border border-primary/20'
                    : 'text-gray-500 hover:text-gray-100 hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-60 p-4 sm:p-8">{children}</main>
    </div>
  );
}
