import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { StaggerGroup, StaggerItem } from '../motion/RevealOnScroll';
import { scaleIn } from '../motion/variants';

export interface ProcessStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function ProcessTimeline({ steps, accentFrom, accentTo }: { steps: ProcessStep[]; accentFrom: string; accentTo: string }) {
  return (
    <div className="relative">
      <div className="absolute left-1/2 top-8 hidden h-0.5 w-full max-w-[calc(100%-8rem)] -translate-x-1/2 lg:block">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: `linear-gradient(to right, ${accentFrom}, ${accentTo})`, transformOrigin: 'left' }}
          className="h-full w-full origin-left"
        />
      </div>

      <StaggerGroup className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {steps.map((step, i) => (
          <StaggerItem key={step.title} variants={scaleIn} className="relative flex flex-col items-center text-center">
            <div
              className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg"
              style={{ background: `linear-gradient(135deg, ${accentFrom}, ${accentTo})` }}
            >
              <step.icon className="h-7 w-7" />
              <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-white dark:bg-white dark:text-ink">
                {i + 1}
              </span>
            </div>
            <h3 className="text-h3 mt-4 text-ink dark:text-white">{step.title}</h3>
            <p className="mt-2 text-sm text-ink-secondary dark:text-white/60">{step.description}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
