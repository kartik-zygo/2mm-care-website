import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'neutral';
}

const variants: Record<NonNullable<BadgeProps['variant']>, string> = {
  primary: 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light',
  secondary: 'bg-secondary/10 text-secondary-dark dark:bg-secondary/20 dark:text-secondary-light',
  accent: 'bg-accent/10 text-accent-dark dark:bg-accent/20 dark:text-accent-light',
  neutral: 'bg-ink/5 text-ink-secondary dark:bg-white/10 dark:text-white/70',
};

export function Badge({ children, className, variant = 'primary' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
