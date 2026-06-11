import { motion } from 'framer-motion';
import { useRef, type ReactNode, type MouseEvent } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  as?: 'button' | 'div';
}

export function MagneticButton({ children, className, onClick, as = 'button' }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement | HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.setProperty('--mx', `${x * 0.3}px`);
    ref.current.style.setProperty('--my', `${y * 0.3}px`);
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--mx', '0px');
    ref.current.style.setProperty('--my', '0px');
  };

  const Component = as === 'button' ? motion.button : motion.div;

  return (
    <Component
      ref={ref as never}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      style={{
        transform: 'translate(var(--mx, 0px), var(--my, 0px))',
        transition: 'transform 0.2s ease-out',
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
