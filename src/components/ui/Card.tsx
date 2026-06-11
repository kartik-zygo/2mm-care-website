import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border/60 bg-surface dark:bg-dark-surface dark:border-white/10 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.15)]',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
