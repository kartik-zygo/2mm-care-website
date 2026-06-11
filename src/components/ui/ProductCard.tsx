import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import type { Product } from '../../data/types';
import { getCategory } from '../../data/categories';
import { resolveProductImage } from '../../lib/productImages';
import { DynamicIcon } from './DynamicIcon';

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const image = resolveProductImage(product.imagePath);

  const gradient = category
    ? `linear-gradient(135deg, ${category.gradientFrom}, ${category.gradientTo})`
    : undefined;

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="h-full">
      <Link
        to={`/products/${product.category}/${product.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-surface shadow-card transition-shadow duration-300 hover:border-primary/30 hover:shadow-card-hover dark:border-white/10 dark:bg-dark-surface dark:hover:border-primary/40"
      >
        {/* Image */}
        <div
          className="relative aspect-[4/3] overflow-hidden bg-surface-variant dark:bg-white/5"
          style={{ background: image ? undefined : gradient }}
        >
          {image ? (
            <img
              src={image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <DynamicIcon name={category?.icon ?? 'Package'} className="h-16 w-16 text-white/70" strokeWidth={1.25} />
            </div>
          )}

          {/* Brand chip */}
          <span className="absolute left-3 top-3 rounded-full bg-night/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            {product.brand}
          </span>
          {product.size && (
            <span className="absolute right-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold text-ink backdrop-blur-sm">
              {product.size}
            </span>
          )}

          {/* Quick-view bar rises on hover */}
          <div className="absolute inset-x-3 bottom-3 translate-y-14 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <span className="flex items-center justify-center gap-1.5 rounded-xl bg-night/80 py-2.5 text-xs font-bold text-white backdrop-blur-md">
              View Details <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <p
            className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em]"
            style={{ color: category?.gradientFrom }}
          >
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: gradient }}
            />
            {category?.shortName ?? product.category}
          </p>
          <h3 className="font-display mt-2 text-[15px] font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-primary dark:text-white dark:group-hover:text-primary-light">
            {product.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-tertiary">{product.tagline}</p>

          {/* Top spec chips */}
          {product.specs.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.specs.slice(0, 2).map((spec) => (
                <span
                  key={spec.label}
                  className="rounded-md bg-surface-variant px-2 py-1 text-[10px] font-semibold text-ink-secondary dark:bg-white/8 dark:text-white/60"
                >
                  {spec.value}
                </span>
              ))}
            </div>
          )}

          {product.warranty && (
            <p className="mt-auto flex items-center gap-1.5 pt-3 text-xs font-semibold text-secondary-dark dark:text-secondary-light">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              {product.warranty}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
