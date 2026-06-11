import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Cpu, GraduationCap, Landmark, Sun } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const sectors = [
  {
    icon: Cpu,
    title: 'Electronics',
    tagline: 'Chimneys · Hobs · Smart TVs · Signage',
    description: 'Browse the full AMKON range - kitchen chimneys, gas hobs, Android Smart TVs and digital displays.',
    gradientFrom: '#0057FF',
    gradientTo: '#4D8BFF',
    link: '/products',
  },
  {
    icon: GraduationCap,
    title: 'Smart Classes',
    tagline: 'Digital Classrooms',
    description: 'Interactive displays and Smart TVs that turn classrooms into engaging digital learning spaces.',
    gradientFrom: '#0EA5E9',
    gradientTo: '#2563EB',
    link: '/smart-classes',
  },
  {
    icon: Sun,
    title: 'Solar Solutions',
    tagline: 'Clean Energy',
    description: 'Residential, commercial and industrial solar solutions designed to cut costs and carbon footprint.',
    gradientFrom: '#F59E0B',
    gradientTo: '#F97316',
    link: '/solar',
  },
  {
    icon: Landmark,
    title: 'Government Supply',
    tagline: 'Institutional Procurement',
    description: 'GeM-ready supply, installation and AMC for government departments, schools and PSUs.',
    gradientFrom: '#1E3A5F',
    gradientTo: '#1E40AF',
    link: '/government',
  },
];

export function SectorsScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const distance = track.scrollWidth - container.offsetWidth;
      if (distance <= 0) return;

      const tween = gsap.to(track, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: () => `+=${distance}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-ink dark:bg-dark-bg lg:h-screen">
      <div className="container-app flex h-full flex-col justify-center py-14 lg:py-0">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary-light">What We Do</p>
        <h2 className="text-h2 mt-2 max-w-xl text-white">Four Sectors, One Trusted Partner</h2>

        <div
          ref={trackRef}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:flex lg:w-max lg:flex-nowrap lg:gap-8"
        >
          {sectors.map((sector) => (
            <Link
              key={sector.title}
              to={sector.link}
              className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl p-8 text-white transition-transform hover:-translate-y-1 lg:w-[360px] lg:shrink-0"
              style={{ background: `linear-gradient(135deg, ${sector.gradientFrom}, ${sector.gradientTo})` }}
            >
              <div
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-125"
                aria-hidden
              />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <sector.icon className="h-7 w-7" />
              </div>
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">{sector.tagline}</p>
                <h3 className="text-h3 mt-2 text-white">{sector.title}</h3>
                <p className="mt-3 text-sm text-white/85">{sector.description}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                  Explore
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
