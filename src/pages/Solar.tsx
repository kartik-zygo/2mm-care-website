import { motion } from 'framer-motion';
import { Sun, ClipboardCheck, Wrench, Plug, TrendingDown, Home, Building2, Factory } from 'lucide-react';
import { SolarCalculator } from '../components/sections/SolarCalculator';
import { ProcessTimeline } from '../components/sections/ProcessTimeline';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../components/motion/RevealOnScroll';
import { Button } from '../components/ui/Button';
import { useReducedMotion } from '../hooks/useReducedMotion';

const ranges = [
  {
    icon: Home,
    title: 'Residential Solar Kits',
    desc: 'Rooftop solar solutions sized for homes - 1kW to 10kW systems with net-metering support.',
  },
  {
    icon: Building2,
    title: 'Commercial Solar Kits',
    desc: 'Reduce operating costs for shops, offices and showrooms with 10kW to 100kW installations.',
  },
  {
    icon: Factory,
    title: 'Industrial Solar Kits',
    desc: 'Large-scale solar plants for factories and warehouses, built for high energy demands.',
  },
];

const steps = [
  { icon: ClipboardCheck, title: 'Site Survey', description: 'Our team assesses your roof, energy usage and ideal system size.' },
  { icon: Wrench, title: 'Installation', description: 'Certified technicians install panels, inverters and mounting structures.' },
  { icon: Plug, title: 'Grid Connection', description: 'We handle net-metering paperwork and grid synchronization.' },
  { icon: TrendingDown, title: 'Savings', description: 'Start generating clean power and watch your electricity bills drop.' },
];

export function Solar() {
  const reducedMotion = useReducedMotion();

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }} />
        {!reducedMotion && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute -right-1/4 -top-1/4 -z-10 h-[150%] w-[150%] opacity-20"
          >
            <svg viewBox="0 0 200 200" className="h-full w-full">
              {Array.from({ length: 24 }).map((_, i) => (
                <rect key={i} x="99" y="0" width="2" height="100" fill="white" transform={`rotate(${i * 15} 100 100)`} />
              ))}
            </svg>
          </motion.div>
        )}
        <div className="container-app relative py-16 lg:py-24">
          <p className="mb-6 flex items-center gap-1.5 text-xs font-medium text-white/70">
            <span className="hover:text-white">Home</span> / <span className="text-white">Solar Solutions</span>
          </p>
          <div className="flex items-center gap-3">
            <Sun className="h-10 w-10 text-white" />
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/80">Clean Energy</p>
          </div>
          <h1 className="text-h1 mt-3 max-w-3xl text-white">Power Your World with Solar</h1>
          <p className="text-body-lg mt-4 max-w-2xl text-white/85">
            From residential rooftops to industrial plants, 2MM Care designs, supplies and installs solar
            solutions that cut your electricity bills and carbon footprint.
          </p>
          <div className="mt-8">
            <Button to="/contact" size="lg" className="!bg-white !text-accent-dark hover:!shadow-[0_25px_70px_-15px_rgba(255,255,255,0.5)]">
              Get a Free Site Assessment
            </Button>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="container-app section-y">
        <SolarCalculator />
      </section>

      {/* Product range */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent-dark dark:text-accent">Solar Range</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">Solutions for Every Scale</h2>
        </RevealOnScroll>
        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {ranges.map((r) => (
            <StaggerItem key={r.title}>
              <div className="h-full rounded-2xl border border-border/60 p-6 transition-shadow hover:shadow-accent dark:border-white/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-dark dark:text-accent">
                  <r.icon className="h-6 w-6" />
                </div>
                <h3 className="text-h3 mt-4 text-ink dark:text-white">{r.title}</h3>
                <p className="mt-2 text-sm text-ink-secondary dark:text-white/60">{r.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* How solar works */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent-dark dark:text-accent">How It Works</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">From Survey to Savings in 4 Steps</h2>
        </RevealOnScroll>
        <div className="mt-12">
          <ProcessTimeline steps={steps} accentFrom="#F59E0B" accentTo="#F97316" />
        </div>
      </section>

      {/* CTA */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent-dark p-10 text-center text-white lg:p-16">
            <h2 className="text-h2">Ready to Switch to Solar?</h2>
            <p className="text-body-lg mx-auto mt-3 max-w-xl text-white/90">
              Request a free, no-obligation site assessment from our solar experts.
            </p>
            <div className="mt-8">
              <Button to="/contact" size="lg" className="!bg-white !text-accent-dark">
                Get a Free Site Assessment
              </Button>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
