import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgePercent,
  Headset,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { AnimatedCounter } from '../components/motion/AnimatedCounter';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../components/motion/RevealOnScroll';
import { fadeInUp, staggerContainer } from '../components/motion/variants';
import { SectorsScroll } from '../components/sections/SectorsScroll';
import { FeaturedCarousel } from '../components/sections/FeaturedCarousel';
import { TestimonialsCarousel } from '../components/sections/TestimonialsCarousel';
import { BrandMarquee } from '../components/sections/BrandMarquee';
import { categories, getCategory } from '../data/categories';
import { products, getFeaturedProducts } from '../data/products';
import { resolveProductImage } from '../lib/productImages';
import { siteConfig } from '../data/siteConfig';
import { cn } from '../lib/cn';

const trustItems = [
  { icon: ShieldCheck, label: 'Genuine AMKON Products', sub: 'Full manufacturer warranty' },
  { icon: Wrench, label: 'Expert Installation & AMC', sub: 'Trained in-house technicians' },
  { icon: Truck, label: 'Pan-India Supply', sub: 'Retail, bulk & institutional' },
  { icon: Headset, label: 'Dedicated Support', sub: 'Call & WhatsApp assistance' },
];

const whyChooseUs = [
  { icon: ShieldCheck, title: 'Genuine AMKON Products', desc: 'Authorized sales partner - no duplicates, full manufacturer warranty on every unit.' },
  { icon: Wrench, title: 'Expert Installation & AMC', desc: 'Trained technicians handle setup, preventive maintenance and repairs.' },
  { icon: Truck, title: 'Pan-India Supply', desc: 'Bulk and institutional supply with reliable delivery timelines.' },
  { icon: Headset, title: 'Dedicated Support', desc: 'Quick response over call and WhatsApp whenever you need us.' },
  { icon: BadgePercent, title: 'Competitive Pricing', desc: 'Transparent, value-driven pricing for retail and bulk orders.' },
  { icon: Award, title: '8+ Brands Serviced', desc: 'Multi-brand sales, spares and AMC support beyond AMKON.' },
];

/** Auto-rotating featured product showcase used in the hero. */
function HeroShowcase() {
  const featured = useMemo(
    () => getFeaturedProducts().filter((p) => resolveProductImage(p.imagePath)),
    []
  );
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (featured.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % featured.length), 4200);
    return () => clearInterval(t);
  }, [featured.length]);

  if (featured.length === 0) return null;

  const product = featured[index];
  const category = getCategory(product.category);
  const image = resolveProductImage(product.imagePath);

  return (
    <div className="relative mx-auto w-full max-w-[480px]">
      {/* Glow backdrop */}
      <div
        className="absolute inset-8 -z-10 rounded-full opacity-40 blur-[80px] transition-colors duration-1000 dark:opacity-50"
        style={{ background: `linear-gradient(135deg, ${category?.gradientFrom}, ${category?.gradientTo})` }}
      />

      <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border border-border/60 bg-surface shadow-card-hover dark:border-white/10 dark:bg-dark-surface">
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Link to={`/products/${product.category}/${product.slug}`} aria-label={product.name}>
              <img src={image} alt={product.name} className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/85 via-night/40 to-transparent p-6 pt-16">
                <p className="text-eyebrow text-white/60">{category?.shortName}</p>
                <p className="font-display mt-1 text-xl font-bold text-white">{product.name}</p>
                {product.warranty && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-secondary-light">
                    <ShieldCheck className="h-3.5 w-3.5" /> {product.warranty}
                  </p>
                )}
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Floating "genuine" chip */}
        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/40 bg-white/85 px-3 py-1.5 text-[11px] font-bold text-ink shadow-card backdrop-blur-md dark:border-white/15 dark:bg-night/60 dark:text-white">
          <Sparkles className="h-3.5 w-3.5 text-accent-dark dark:text-accent" /> 100% Genuine
        </div>
      </div>

      {/* Progress dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {featured.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setIndex(i)}
            aria-label={`Show ${p.name}`}
            className={cn(
              'h-1.5 rounded-full transition-all duration-300',
              i === index
                ? 'w-8 bg-primary dark:bg-primary-light'
                : 'w-1.5 bg-ink/20 hover:bg-ink/40 dark:bg-white/20 dark:hover:bg-white/40'
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function Home() {
  const heroStats = [
    { value: products.length, suffix: '+', label: 'Products' },
    { value: categories.length, suffix: '', label: 'Categories' },
    { value: 8, suffix: '+', label: 'Brands Serviced' },
  ];

  const categoryThumbs = useMemo(() => {
    const map = new Map<string, string | undefined>();
    for (const cat of categories) {
      const rep =
        products.find((p) => p.category === cat.id && p.featured) ??
        products.find((p) => p.category === cat.id);
      map.set(cat.id, rep ? resolveProductImage(rep.imagePath) : undefined);
    }
    return map;
  }, []);

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div className="bg-grid-light dark:bg-grid-dark absolute inset-0 -z-20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent dark:from-dark-bg" />
        <div className="absolute -left-40 top-0 -z-10 h-[480px] w-[480px] animate-blob rounded-full bg-primary/12 blur-[100px] dark:bg-primary/20" />
        <div
          className="absolute -right-32 bottom-0 -z-10 h-[420px] w-[420px] animate-blob rounded-full bg-secondary/10 blur-[100px] dark:bg-secondary/15"
          style={{ animationDelay: '6s' }}
        />

        <div className="container-app grid grid-cols-1 items-center gap-14 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-24">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/6 px-4 py-1.5 text-xs font-bold text-primary dark:border-primary/30 dark:bg-primary/15 dark:text-primary-light"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
              </span>
              Authorized AMKON Sales &amp; Service Partner
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-display mt-6 text-ink dark:text-white">
              Premium Electronics,
              <br />
              <span className="gradient-text">Trusted Service.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-body-lg mt-6 max-w-lg text-ink-secondary dark:text-white/70">
              Kitchen chimneys, gas hobs, Smart TVs and digital signage — backed by genuine spares,
              expert installation and Annual Maintenance Contracts across India.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-9 flex flex-wrap items-center gap-4">
              <Button to="/products" size="lg">
                Explore Catalog <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </Button>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-12 flex max-w-md items-center justify-between gap-6 border-t border-border/70 pt-7 dark:border-white/10"
            >
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="font-display text-3xl font-bold tracking-tight text-ink dark:text-white"
                  />
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-tertiary">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroShowcase />
          </motion.div>
        </div>
      </section>

      {/* ============ TRUST BAR ============ */}
      <section className="border-y border-border/60 bg-surface/70 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.03]">
        <div className="container-app grid grid-cols-1 divide-y divide-border/60 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-white/10">
          {trustItems.map((item) => (
            <div key={item.label} className="flex items-center gap-3.5 px-2 py-5 lg:justify-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary dark:bg-primary/15 dark:text-primary-light">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink dark:text-white">{item.label}</p>
                <p className="text-xs text-ink-tertiary">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ SECTORS (GSAP horizontal scroll) ============ */}
      <SectorsScroll />

      {/* ============ CATEGORY SHOWCASE ============ */}
      <section className="container-app section-y">
        <RevealOnScroll>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-eyebrow text-primary dark:text-primary-light">Our Range</p>
              <h2 className="text-h2 mt-3 text-ink dark:text-white">Shop by Category</h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 text-sm font-bold text-primary dark:text-primary-light"
            >
              Full catalog
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[230px]">
          {categories.map((cat, i) => {
            const thumb = categoryThumbs.get(cat.id);
            const count = products.filter((p) => p.category === cat.id).length;
            return (
              <RevealOnScroll
                key={cat.id}
                className={cn(
                  'h-full min-h-[240px]',
                  i === 0 && 'lg:col-span-2 lg:row-span-2',
                  i === 1 && 'lg:col-span-2'
                )}
              >
                <Link
                  to={`/products/${cat.id}`}
                  className="group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl border border-border/40 dark:border-white/10"
                  style={{ background: `linear-gradient(135deg, ${cat.gradientFrom}, ${cat.gradientTo})` }}
                >
                  {thumb && (
                    <img
                      src={thumb}
                      alt={cat.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/35 to-night/5 transition-colors duration-300 group-hover:via-night/45" />

                  <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                    {count} models
                  </span>

                  <div className="relative p-6 lg:p-7">
                    <div
                      className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-white backdrop-blur-sm"
                      style={{ background: `linear-gradient(135deg, ${cat.gradientFrom}cc, ${cat.gradientTo}cc)` }}
                    >
                      <DynamicIcon name={cat.icon} className="h-5 w-5" />
                    </div>
                    <h3 className={cn('text-h3 text-white', i === 0 && 'lg:text-h2')}>{cat.shortName}</h3>
                    <p className="mt-1.5 max-w-sm text-sm text-white/75">{cat.tagline}</p>
                    <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white">
                      Explore
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-all duration-300 group-hover:bg-white group-hover:text-night">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-px group-hover:-translate-y-px" />
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* ============ FEATURED PRODUCTS ============ */}
      <section className="border-y border-border/60 bg-surface/60 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="container-app section-y !py-16 lg:!py-20">
          <RevealOnScroll>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-eyebrow text-primary dark:text-primary-light">Bestsellers</p>
                <h2 className="text-h2 mt-3 text-ink dark:text-white">Featured Products</h2>
              </div>
              <Button to="/products" variant="outline">
                View All Products
              </Button>
            </div>
          </RevealOnScroll>
          <div className="mt-10">
            <FeaturedCarousel />
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="container-app section-y">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <p className="text-eyebrow text-primary dark:text-primary-light">Why 2MM Care</p>
          <h2 className="text-h2 mt-3 text-ink dark:text-white">More Than a Store — A Service Partner</h2>
          <p className="mt-4 text-ink-secondary dark:text-white/60">
            We don't just sell electronics. We install them, maintain them and keep them running
            for years — that's the 2MM Care difference.
          </p>
        </RevealOnScroll>
        <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => (
            <StaggerItem key={item.title}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group h-full rounded-3xl border border-border/60 bg-surface p-7 shadow-card transition-all duration-300 hover:border-primary/30 hover:shadow-card-hover dark:border-white/10 dark:bg-dark-surface dark:hover:border-primary/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/8 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white dark:bg-primary/15 dark:text-primary-light dark:group-hover:bg-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-h3 mt-5 text-ink dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary dark:text-white/60">{item.desc}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ============ BRAND MARQUEE ============ */}
      <section className="container-app pb-20">
        <RevealOnScroll className="text-center">
          <p className="text-eyebrow text-primary dark:text-primary-light">Our Network</p>
          <h2 className="text-h2 mt-3 text-ink dark:text-white">Brands We Sell &amp; Service</h2>
        </RevealOnScroll>
        <div className="edge-fade-x mt-10">
          <BrandMarquee />
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-eyebrow text-primary dark:text-primary-light">Testimonials</p>
          <h2 className="text-h2 mt-3 text-ink dark:text-white">What Our Customers Say</h2>
        </RevealOnScroll>
        <div className="mt-10">
          <TestimonialsCarousel />
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="container-app pb-24">
        <RevealOnScroll>
          <div className="bg-grid-dark relative overflow-hidden rounded-[2.5rem] bg-night p-10 text-center lg:p-20">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/25 blur-[90px]" />
            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-secondary/20 blur-[90px]" />
            <div className="relative">
              <h2 className="text-h1 text-white">Ready to Upgrade Your Space?</h2>
              <p className="text-body-lg mx-auto mt-4 max-w-xl text-white/70">
                From a single chimney to a full institutional supply order — our team is ready to help.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Button to="/products" size="lg" className="!bg-white !text-night hover:!bg-white/90">
                  Browse Products
                </Button>
                <Button
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  className="!border-white/40 !text-white hover:!bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
