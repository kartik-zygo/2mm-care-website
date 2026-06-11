import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '../components/sections/PageHero';
import { ProductCard } from '../components/ui/ProductCard';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { StaggerGroup, StaggerItem } from '../components/motion/RevealOnScroll';
import { getCategory, categories } from '../data/categories';
import { getProductsByCategory } from '../data/products';
import { cn } from '../lib/cn';

export function CategoryDetail() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = getCategory(categoryId ?? '');

  if (!category) return <Navigate to="/products" replace />;

  const items = getProductsByCategory(category.id);

  return (
    <div>
      <PageHero
        eyebrow="AMKON · 2MM Care"
        title={category.name}
        description={category.description}
        gradientFrom={category.gradientFrom}
        gradientTo={category.gradientTo}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Electronics', to: '/products' }, { label: category.shortName }]}
      >
        {/* Category switcher pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/products/${c.id}`}
              className={cn(
                'flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all',
                c.id === category.id
                  ? 'border-white/0 bg-white text-night'
                  : 'border-white/20 text-white/70 hover:border-white/50 hover:text-white'
              )}
            >
              <DynamicIcon name={c.icon} className="h-3.5 w-3.5" />
              {c.shortName}
            </Link>
          ))}
        </div>
      </PageHero>

      <div className="container-app section-y !pt-12">
        <p className="mb-7 text-sm text-ink-secondary dark:text-white/60">
          <span className="font-display font-bold text-ink dark:text-white">{items.length}</span> models available
        </p>
        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      {/* Other categories */}
      <div className="container-app pb-24">
        <h2 className="text-h3 mb-7 text-ink dark:text-white">Explore Other Categories</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {categories
            .filter((c) => c.id !== category.id)
            .map((c) => (
              <Link
                key={c.id}
                to={`/products/${c.id}`}
                className="group relative overflow-hidden rounded-3xl p-7 text-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                style={{ background: `linear-gradient(135deg, ${c.gradientFrom}, ${c.gradientTo})` }}
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <DynamicIcon name={c.icon} className="mb-3 h-6 w-6 text-white/85" />
                    <p className="font-display font-bold">{c.shortName}</p>
                    <p className="mt-1 text-xs text-white/75">{c.tagline}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-white/70 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
