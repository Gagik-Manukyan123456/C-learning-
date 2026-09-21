import { cn } from '@/lib/utils';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'accent' | 'green' | 'pink' | 'gray';
  size?: 'sm' | 'md';
}

const VARIANTS = {
  primary: 'bg-primary/15 text-primary-light border-primary/20',
  accent: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/20',
  green: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
  pink: 'bg-pink-500/15 text-pink-300 border-pink-500/20',
  gray: 'bg-white/5 text-gray-400 border-white/10',
};

const SIZES = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-3 py-1',
};

export function Badge({ label, variant = 'primary', size = 'sm' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-medium',
        VARIANTS[variant],
        SIZES[size]
      )}
    >
      {label}
    </span>
  );
}
