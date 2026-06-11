import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ChevronDown, Headset, Menu, Phone, Search, ShieldCheck, X } from 'lucide-react';
import { categories } from '../../data/categories';
import { products } from '../../data/products';
import { resolveProductImage } from '../../lib/productImages';
import { siteConfig } from '../../data/siteConfig';
import { ThemeToggle } from './ThemeToggle';
import { SearchCommand } from './SearchCommand';
import { Button } from '../ui/Button';
import { DynamicIcon } from '../ui/DynamicIcon';
import logo from '../../assets/logo/2mm-logo.jpeg';
import { cn } from '../../lib/cn';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Smart Classes', to: '/smart-classes' },
  { label: 'Solar', to: '/solar' },
  { label: 'Government', to: '/government' },
  { label: 'Brands', to: '/brands' },
  { label: 'About', to: '/about' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  const [prevPathname, setPrevPathname] = useState(location.pathname);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }

  // Global ⌘K / Ctrl+K shortcut for search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // One representative image per category for the mega menu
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
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled || mobileOpen
            ? 'bg-white/80 shadow-[0_4px_30px_-10px_rgba(6,10,20,0.18)] backdrop-blur-xl dark:bg-night/85'
            : 'bg-transparent'
        )}
      >
        {/* Announcement bar */}
        <div
          className={cn(
            'hidden overflow-hidden bg-night text-white/80 transition-[height] duration-300 md:block',
            scrolled ? 'h-0' : 'h-9'
          )}
        >
          <div className="container-app flex h-9 items-center justify-between text-xs">
            <div className="flex items-center gap-5">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-primary-light" /> {siteConfig.phone}
              </a>
              <span className="hidden items-center gap-1.5 lg:flex">
                <Headset className="h-3.5 w-3.5 text-primary-light" /> {siteConfig.hours}
              </span>
            </div>
            <p className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-secondary-light" />
              Authorized AMKON Sales &amp; Service Partner · Pan-India Supply
            </p>
          </div>
        </div>

        <div className="container-app flex h-18 items-center justify-between gap-3 py-3">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <img
              src={logo}
              alt="2MM Care Pvt Ltd"
              className="h-11 w-11 rounded-xl object-cover ring-1 ring-border/60 sm:h-12 sm:w-12 dark:ring-white/10"
            />
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-base font-bold tracking-tight text-ink dark:text-white">
                2MM Care Pvt Ltd
              </span>
              <span className="text-[10px] font-semibold tracking-[0.22em] text-ink-tertiary">
                SALES · SERVICE · SPARES · AMC
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 lg:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  'rounded-full px-3.5 py-2 text-sm font-semibold transition-colors',
                  isActive
                    ? 'bg-primary/8 text-primary dark:bg-white/10 dark:text-white'
                    : 'text-ink-secondary hover:bg-ink/4 hover:text-ink dark:text-white/75 dark:hover:bg-white/8 dark:hover:text-white'
                )
              }
            >
              Home
            </NavLink>

            <div className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
              <button
                className={cn(
                  'flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors',
                  location.pathname.startsWith('/products')
                    ? 'bg-primary/8 text-primary dark:bg-white/10 dark:text-white'
                    : 'text-ink-secondary hover:bg-ink/4 hover:text-ink dark:text-white/75 dark:hover:bg-white/8 dark:hover:text-white'
                )}
              >
                Electronics
                <ChevronDown className={cn('h-4 w-4 transition-transform duration-200', megaOpen && 'rotate-180')} />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-3xl border border-border/60 bg-white/95 p-3 shadow-[0_40px_100px_-20px_rgba(6,10,20,0.35)] backdrop-blur-2xl dark:border-white/10 dark:bg-dark-surface/95">
                      <div className="grid grid-cols-2 gap-2">
                        {categories.map((cat) => {
                          const thumb = categoryThumbs.get(cat.id);
                          return (
                            <Link
                              key={cat.id}
                              to={`/products/${cat.id}`}
                              className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-surface-variant dark:hover:bg-white/6"
                            >
                              <div
                                className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"
                                style={{
                                  background: `linear-gradient(135deg, ${cat.gradientFrom}, ${cat.gradientTo})`,
                                }}
                              >
                                {thumb ? (
                                  <img
                                    src={thumb}
                                    alt=""
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                  />
                                ) : (
                                  <div className="flex h-full w-full items-center justify-center text-white">
                                    <DynamicIcon name={cat.icon} className="h-7 w-7" />
                                  </div>
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-ink transition-colors group-hover:text-primary dark:text-white dark:group-hover:text-primary-light">
                                  {cat.shortName}
                                </p>
                                <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-tertiary">
                                  {cat.tagline}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        to="/products"
                        className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-primary/6 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary/10 dark:bg-white/6 dark:text-primary-light dark:hover:bg-white/10"
                      >
                        View Full Catalog →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.slice(1).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3.5 py-2 text-sm font-semibold transition-colors',
                    isActive
                      ? 'bg-primary/8 text-primary dark:bg-white/10 dark:text-white'
                      : 'text-ink-secondary hover:bg-ink/4 hover:text-ink dark:text-white/75 dark:hover:bg-white/8 dark:hover:text-white'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            {/* Search trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 items-center gap-2 rounded-full px-2.5 text-ink-secondary transition-colors hover:bg-ink/5 hover:text-ink lg:border lg:border-border/70 lg:bg-white/60 lg:pl-3.5 lg:pr-2 dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white lg:dark:border-white/12 lg:dark:bg-white/5"
            >
              <Search className="h-[18px] w-[18px]" />
              <span className="hidden text-sm font-medium text-ink-tertiary xl:inline">Search products…</span>
              <kbd className="hidden rounded-md border border-border/80 bg-surface-variant px-1.5 py-0.5 text-[10px] font-semibold text-ink-tertiary lg:inline dark:border-white/15 dark:bg-white/10">
                Ctrl K
              </kbd>
            </button>
            <ThemeToggle />
            <Button to="/contact" size="sm" className="hidden sm:inline-flex">
              Get a Quote
            </Button>
            <button
              className="rounded-full p-2 text-ink lg:hidden dark:text-white"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-border/60 bg-white/95 backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-night/95"
            >
              <nav className="container-app flex flex-col gap-1 py-4">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Electronics Catalog', to: '/products' },
                  ...navLinks.slice(1),
                  { label: 'Contact', to: '/contact' },
                ].map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        cn(
                          'block rounded-xl px-4 py-3 text-base font-semibold',
                          isActive ? 'bg-primary/10 text-primary' : 'text-ink dark:text-white'
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border/60 pt-4 dark:border-white/10">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/products/${cat.id}`}
                      className="rounded-xl border border-border/60 px-3 py-2.5 text-xs font-semibold text-ink-secondary dark:border-white/10 dark:text-white/70"
                    >
                      {cat.shortName}
                    </Link>
                  ))}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchCommand open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
