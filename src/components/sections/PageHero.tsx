import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { fadeInUp, staggerContainer } from '../motion/variants';

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  gradientFrom: string;
  gradientTo: string;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, gradientFrom, gradientTo, breadcrumbs, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-night">
      {/* Blueprint grid + color glows derived from the section's gradient */}
      <div className="bg-grid-dark absolute inset-0" />
      <div
        className="absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full opacity-30 blur-[110px]"
        style={{ background: gradientFrom }}
      />
      <div
        className="absolute -bottom-48 right-0 h-[420px] w-[520px] rounded-full opacity-25 blur-[110px]"
        style={{ background: gradientTo }}
      />
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />

      <div className="container-app relative py-16 lg:py-24">
        {breadcrumbs && (
          <motion.nav
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="mb-7 flex items-center gap-1.5 text-xs font-medium text-white/50"
          >
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5" />}
                {crumb.to ? (
                  <Link to={crumb.to} className="transition-colors hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-white">{crumb.label}</span>
                )}
              </span>
            ))}
          </motion.nav>
        )}
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          {eyebrow && (
            <motion.p variants={fadeInUp} className="text-eyebrow mb-4 flex items-center gap-2.5 text-white/60">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }}
              />
              {eyebrow}
            </motion.p>
          )}
          <motion.h1 variants={fadeInUp} className="text-h1 max-w-3xl text-white">
            {title}
          </motion.h1>
          {description && (
            <motion.p variants={fadeInUp} className="text-body-lg mt-5 max-w-2xl text-white/65">
              {description}
            </motion.p>
          )}
          {children && (
            <motion.div variants={fadeInUp} className="mt-8">
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
