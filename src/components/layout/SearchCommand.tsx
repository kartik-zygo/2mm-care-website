import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CornerDownLeft, PackageSearch, Search, X } from 'lucide-react';
import { products } from '../../data/products';
import { categories, getCategory } from '../../data/categories';
import { resolveProductImage } from '../../lib/productImages';
import { DynamicIcon } from '../ui/DynamicIcon';
import { cn } from '../../lib/cn';

interface SearchCommandProps {
  open: boolean;
  onClose: () => void;
}

interface ResultItem {
  type: 'product' | 'category';
  id: string;
  label: string;
  sublabel: string;
  to: string;
  image?: string;
  icon?: string;
  gradientFrom?: string;
  gradientTo?: string;
}

function buildResults(query: string): ResultItem[] {
  const q = query.trim().toLowerCase();

  const categoryItems: ResultItem[] = categories.map((c) => ({
    type: 'category',
    id: c.id,
    label: c.name,
    sublabel: c.tagline,
    to: `/products/${c.id}`,
    icon: c.icon,
    gradientFrom: c.gradientFrom,
    gradientTo: c.gradientTo,
  }));

  if (!q) {
    // Empty query: categories + featured picks
    const featured: ResultItem[] = products
      .filter((p) => p.featured)
      .slice(0, 5)
      .map((p) => ({
        type: 'product',
        id: p.id,
        label: p.name,
        sublabel: getCategory(p.category)?.shortName ?? p.category,
        to: `/products/${p.category}/${p.slug}`,
        image: resolveProductImage(p.imagePath),
      }));
    return [...categoryItems, ...featured];
  }

  const matchedCategories = categoryItems.filter(
    (c) => c.label.toLowerCase().includes(q) || c.sublabel.toLowerCase().includes(q)
  );

  const matchedProducts: ResultItem[] = products
    .filter((p) =>
      [p.name, p.brand, p.tagline, p.size ?? '', getCategory(p.category)?.name ?? '']
        .join(' ')
        .toLowerCase()
        .includes(q)
    )
    .slice(0, 8)
    .map((p) => ({
      type: 'product',
      id: p.id,
      label: p.name,
      sublabel: getCategory(p.category)?.shortName ?? p.category,
      to: `/products/${p.category}/${p.slug}`,
      image: resolveProductImage(p.imagePath),
    }));

  return [...matchedCategories, ...matchedProducts];
}

export function SearchCommand({ open, onClose }: SearchCommandProps) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => buildResults(query), [query]);

  // Reset the palette whenever it is (re)opened
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setQuery('');
      setActive(0);
    }
  }

  useEffect(() => {
    if (open) {
      // Wait a frame so the input exists before focusing
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const go = (item: ResultItem) => {
    onClose();
    navigate(item.to);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-night/60 px-4 pt-[12vh] backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-border/70 bg-white shadow-[0_40px_120px_-20px_rgba(6,10,20,0.5)] dark:border-white/10 dark:bg-dark-surface"
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-border/70 px-5 dark:border-white/10">
              <Search className="h-5 w-5 shrink-0 text-ink-tertiary" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Search chimneys, hobs, Smart TVs, signage…"
                className="w-full bg-transparent py-4 text-base text-ink outline-none placeholder:text-ink-tertiary dark:text-white"
              />
              <button
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-ink-tertiary transition-colors hover:bg-ink/5 hover:text-ink dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-14 text-center">
                  <PackageSearch className="h-10 w-10 text-ink-tertiary" strokeWidth={1.25} />
                  <p className="text-sm font-semibold text-ink dark:text-white">No results for “{query}”</p>
                  <p className="text-xs text-ink-tertiary">Try “chimney”, “4 burner”, “55 inch” or “signage”.</p>
                </div>
              ) : (
                <>
                  {!query && (
                    <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-tertiary">
                      Browse
                    </p>
                  )}
                  {results.map((item, i) => (
                    <button
                      key={`${item.type}-${item.id}`}
                      data-index={i}
                      onClick={() => go(item)}
                      onMouseMove={() => setActive(i)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                        i === active ? 'bg-primary/8 dark:bg-white/8' : 'bg-transparent'
                      )}
                    >
                      {item.type === 'category' ? (
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white"
                          style={{ background: `linear-gradient(135deg, ${item.gradientFrom}, ${item.gradientTo})` }}
                        >
                          <DynamicIcon name={item.icon ?? 'Package'} className="h-5 w-5" />
                        </span>
                      ) : item.image ? (
                        <img
                          src={item.image}
                          alt=""
                          className="h-10 w-10 shrink-0 rounded-lg border border-border/60 object-cover dark:border-white/10"
                        />
                      ) : (
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-variant dark:bg-white/10">
                          <PackageSearch className="h-5 w-5 text-ink-tertiary" />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink dark:text-white">
                          {item.label}
                        </span>
                        <span className="block truncate text-xs text-ink-tertiary">{item.sublabel}</span>
                      </span>
                      {i === active && (
                        <ArrowRight className="h-4 w-4 shrink-0 text-primary dark:text-primary-light" />
                      )}
                    </button>
                  ))}
                </>
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center gap-4 border-t border-border/70 px-5 py-2.5 text-[11px] text-ink-tertiary dark:border-white/10">
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-border/80 bg-surface-variant px-1.5 py-0.5 font-sans dark:border-white/15 dark:bg-white/10">↑↓</kbd>
                Navigate
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-border/80 bg-surface-variant px-1.5 py-0.5 font-sans dark:border-white/15 dark:bg-white/10">
                  <CornerDownLeft className="h-3 w-3" />
                </kbd>
                Open
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-border/80 bg-surface-variant px-1.5 py-0.5 font-sans dark:border-white/15 dark:bg-white/10">esc</kbd>
                Close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
