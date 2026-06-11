import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ label, error, className, id, ...rest }, ref) => {
    return (
      <div className="relative">
        <motion.div animate={error ? { x: [0, -6, 6, -4, 4, 0] } : {}} transition={{ duration: 0.4 }}>
          <input
            ref={ref}
            id={id}
            placeholder=" "
            className={cn(
              'peer w-full rounded-xl border bg-surface px-4 pb-2.5 pt-5 text-sm text-ink outline-none transition-all placeholder-shown:pt-3.5 dark:bg-dark-surface dark:text-white',
              error
                ? 'border-error focus:ring-2 focus:ring-error/30'
                : 'border-border focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-white/10',
              className
            )}
            {...rest}
          />
        </motion.div>
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-2 text-xs font-semibold text-ink-tertiary transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary"
        >
          {label}
        </label>
        {error && <p className="mt-1.5 text-xs font-medium text-error">{error}</p>}
      </div>
    );
  }
);
FloatingInput.displayName = 'FloatingInput';

interface FloatingTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const FloatingTextarea = forwardRef<HTMLTextAreaElement, FloatingTextareaProps>(
  ({ label, error, className, id, ...rest }, ref) => {
    return (
      <div className="relative">
        <motion.div animate={error ? { x: [0, -6, 6, -4, 4, 0] } : {}} transition={{ duration: 0.4 }}>
          <textarea
            ref={ref}
            id={id}
            placeholder=" "
            rows={5}
            className={cn(
              'peer w-full resize-none rounded-xl border bg-surface px-4 pb-2.5 pt-5 text-sm text-ink outline-none transition-all placeholder-shown:pt-3.5 dark:bg-dark-surface dark:text-white',
              error
                ? 'border-error focus:ring-2 focus:ring-error/30'
                : 'border-border focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-white/10',
              className
            )}
            {...rest}
          />
        </motion.div>
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-2 text-xs font-semibold text-ink-tertiary transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary"
        >
          {label}
        </label>
        {error && <p className="mt-1.5 text-xs font-medium text-error">{error}</p>}
      </div>
    );
  }
);
FloatingTextarea.displayName = 'FloatingTextarea';
