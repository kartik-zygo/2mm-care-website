import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { PageHero } from '../components/sections/PageHero';
import { ProductCard } from '../components/ui/ProductCard';
import { StaggerGroup, StaggerItem } from '../components/motion/RevealOnScroll';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { cn } from '../lib/cn';

type SortKey = 'relevance' | 'name' | 'category';

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'name', label: 'Name (A-Z)' },
  { value: 'category', label: 'Category' },
];

export function Products() {
  const [query, setQuery] = useState('');
  const [activeCategories, setActiveCategories] = useState<string[]>([]);
  const [activeSizes, setActiveSizes] = useState<string[]>([]);
  const [sort, setSort] = useState<SortKey>('relevance');
  const [sortOpen, setSortOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const sizes = useMemo(
    () => Array.from(new Set(products.map((p) => p.size).filter(Boolean))) as string[],
    []
  );

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const catMatch = activeCategories.length === 0 || activeCategories.includes(p.category);
      const sizeMatch = activeSizes.length === 0 || (p.size && activeSizes.includes(p.size));
      const queryMatch =
        !q || [p.name, p.brand, p.tagline, p.size ?? ''].join(' ').toLowerCase().includes(q);
      return catMatch && sizeMatch && queryMatch;
    });

    if (sort === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'category') {
      list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [query, activeCategories, activeSizes, sort]);

  const filterSignature = JSON.stringify([activeCategories, activeSizes, sort]);
  const [prevFilterSignature, setPrevFilterSignature] = useState(filterSignature);
  if (filterSignature !== prevFilterSignature) {
    setPrevFilterSignature(filterSignature);
    setLoading(true);
  }

  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, [loading]);

  const toggle = (list: string[], setList: (v: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const hasFilters = activeCategories.length > 0 || activeSizes.length > 0 || query.trim().length > 0;

  return (
    <div>
      <PageHero
        eyebrow="2MM Care · AMKON"
        title="Electronics Catalog"
        description="Browse our full range of AMKON kitchen chimneys, gas hobs, induction cooktops, Smart TVs and digital signage displays."
        gradientFrom="#0057FF"
        gradientTo="#00B894"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Electronics' }]}
      />

      <div className="container-app section-y grid grid-cols-1 gap-10 !pt-12 lg:grid-cols-[280px_1fr]">
        {/* Filter sidebar */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-3xl border border-border/60 bg-surface p-6 shadow-card dark:border-white/10 dark:bg-dark-surface">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-ink dark:text-white">
                <SlidersHorizontal className="h-4 w-4 text-primary dark:text-primary-light" /> Filters
              </div>
              {hasFilters && (
                <button
                  onClick={() => {
                    setActiveCategories([]);
                    setActiveSizes([]);
                    setQuery('');
                  }}
                  className="flex items-center gap-1 text-xs font-bold text-primary hover:underline dark:text-primary-light"
                >
                  <X className="h-3 w-3" /> Clear all
                </button>
              )}
            </div>

            {/* Search */}
            <div className="relative mb-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-tertiary" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search this catalog…"
                className="w-full rounded-xl border border-border/70 bg-bg py-2.5 pl-10 pr-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-tertiary focus:border-primary/50 dark:border-white/12 dark:bg-white/5 dark:text-white dark:focus:border-primary/60"
              />
            </div>

            <p className="text-eyebrow mb-3 !tracking-[0.18em] text-ink-tertiary">Category</p>
            <div className="flex flex-col gap-1">
              {categories.map((cat) => {
                const active = activeCategories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    onClick={() => toggle(activeCategories, setActiveCategories, cat.id)}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
                      active
                        ? 'bg-primary/8 text-primary dark:bg-primary/15 dark:text-primary-light'
                        : 'text-ink-secondary hover:bg-surface-variant dark:text-white/70 dark:hover:bg-white/5'
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          'flex h-4.5 w-4.5 items-center justify-center rounded-md border transition-colors',
                          active
                            ? 'border-primary bg-primary text-white'
                            : 'border-border bg-transparent dark:border-white/20'
                        )}
                      >
                        {active && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                      {cat.shortName}
                    </span>
                    <span className="rounded-full bg-surface-variant px-2 py-0.5 text-[11px] font-bold text-ink-tertiary dark:bg-white/8">
                      {categoryCounts.get(cat.id) ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-eyebrow mb-3 mt-7 !tracking-[0.18em] text-ink-tertiary">Screen Size</p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => toggle(activeSizes, setActiveSizes, size)}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs font-semibold transition-all',
                    activeSizes.includes(size)
                      ? 'border-primary bg-primary text-white shadow-primary'
                      : 'border-border text-ink-secondary hover:border-primary/50 hover:text-primary dark:border-white/15 dark:text-white/60 dark:hover:border-primary/60'
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product grid */}
        <div>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-secondary dark:text-white/60">
              Showing <span className="font-display font-bold text-ink dark:text-white">{filtered.length}</span> of{' '}
              {products.length} products
            </p>
            <div className="relative">
              <button
                onClick={() => setSortOpen((o) => !o)}
                className="flex items-center gap-2 rounded-full border border-border/70 bg-surface px-4 py-2 text-sm font-semibold text-ink shadow-card transition-colors hover:border-primary/40 dark:border-white/12 dark:bg-dark-surface dark:text-white"
              >
                Sort: {sortOptions.find((o) => o.value === sort)?.label}
                <ChevronDown className={cn('h-4 w-4 transition-transform duration-200', sortOpen && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {sortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-full z-10 mt-2 w-48 overflow-hidden rounded-2xl border border-border/70 bg-surface p-1.5 shadow-card-hover dark:border-white/10 dark:bg-dark-surface"
                  >
                    {sortOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setSort(opt.value);
                          setSortOpen(false);
                        }}
                        className={cn(
                          'flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-primary/5 dark:hover:bg-white/5',
                          sort === opt.value
                            ? 'font-bold text-primary dark:text-primary-light'
                            : 'text-ink-secondary dark:text-white/70'
                        )}
                      >
                        {opt.label}
                        {sort === opt.value && <Check className="h-4 w-4" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-3xl border border-border/60 dark:border-white/10">
                  <div className="aspect-[4/3] animate-pulse bg-gradient-to-r from-surface-variant via-border/40 to-surface-variant bg-[length:200%_100%] dark:from-dark-surface-variant dark:via-white/10 dark:to-dark-surface-variant" />
                  <div className="space-y-2.5 p-5">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-border/60 dark:bg-white/10" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-border/60 dark:bg-white/10" />
                    <div className="h-3 w-full animate-pulse rounded bg-border/60 dark:bg-white/10" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <StaggerItem key={product.id}>
                  <ProductCard product={product} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}

          {!loading && filtered.length === 0 && (
            <div className="flex flex-col items-center gap-3 py-24 text-center">
              <Search className="h-10 w-10 text-ink-tertiary" strokeWidth={1.25} />
              <p className="font-display text-lg font-bold text-ink dark:text-white">No products found</p>
              <p className="text-sm text-ink-tertiary">Try a different search term or clear your filters.</p>
              <button
                onClick={() => {
                  setActiveCategories([]);
                  setActiveSizes([]);
                  setQuery('');
                }}
                className="mt-2 text-sm font-bold text-primary hover:underline dark:text-primary-light"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
