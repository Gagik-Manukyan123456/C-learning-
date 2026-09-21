'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  color?: 'primary' | 'accent' | 'green' | 'pink';
  size?: 'sm' | 'md' | 'lg';
}

const COLOR_MAP = {
  primary: 'from-primary to-primary-light',
  accent: 'from-accent to-cyan-300',
  green: 'from-accent-green to-emerald-400',
  pink: 'from-accent-pink to-pink-400',
};

const SIZE_MAP = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };

export function ProgressBar({ value, label, color = 'primary', size = 'md' }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-xs text-gray-400 mb-1.5">
          <span>{label}</span>
          <span className="font-medium text-gray-300">{pct}%</span>
        </div>
      )}
      <div className={`w-full ${SIZE_MAP[size]} bg-white/5 rounded-full overflow-hidden`}>
        <motion.div
          className={`h-full bg-gradient-to-r ${COLOR_MAP[color]} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
