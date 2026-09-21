'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, User, LayoutDashboard, Settings, Trophy } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import type { UserPublic } from '@shared';

export function UserMenu({ user }: { user: UserPublic }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { clearAuth } = useAuthStore();

  // Close on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const ITEMS = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Profile', href: '/profile', icon: User },
    { label: 'Achievements', href: '/achievements', icon: Trophy },
    { label: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 px-2 py-1 rounded-xl hover:bg-white/5 transition-all"
      >
        {/* Avatar circle */}
        {user.avatar ? (
          <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
        ) : (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-white">
            {initials}
          </div>
        )}
        <span className="hidden sm:block text-sm font-medium text-gray-300 max-w-[100px] truncate">
          {user.name.split(' ')[0]}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-56 glass rounded-2xl p-1.5 shadow-2xl shadow-black/40 border border-white/10 z-50"
          >
            {/* User info header */}
            <div className="px-3 py-2.5 border-b border-white/10 mb-1">
              <p className="text-sm font-semibold text-gray-100 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-xs text-accent font-medium">⚡ {user.xp} XP</span>
              </div>
            </div>

            {ITEMS.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <Icon className="w-4 h-4 opacity-60" />
                {label}
              </Link>
            ))}

            <div className="border-t border-white/10 mt-1 pt-1">
              <button
                onClick={() => { clearAuth(); setOpen(false); }}
                className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all w-full"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
