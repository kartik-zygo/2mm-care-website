import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { CheckCircle2, ChevronRight, Headset, MessageCircle, ShieldCheck, Sparkles, Wrench, ZoomIn } from 'lucide-react';
import { getCategory } from '../data/categories';
import { getProduct, getProductsByCategory } from '../data/products';
import { resolveProductImage } from '../lib/productImages';
import { siteConfig } from '../data/siteConfig';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ui/ProductCard';
import { ImageLightbox } from '../components/ui/ImageLightbox';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../components/motion/RevealOnScroll';
import { fadeInLeft, fadeInRight, fadeInUp } from '../components/motion/variants';

const assurances = [
  { icon: ShieldCheck, label: 'Genuine Product' },
  { icon: Wrench, label: 'Expert Installation' },
  { icon: Headset, label: 'AMC & Spares Support' },
];

export function ProductDetail() {
  const { categoryId, slug } = useParams<{ categoryId: string; slug: string }>();
  const product = getProduct(slug ?? '');
  const category = getCategory(categoryId ?? '');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!product || !category || product.category !== category.id) {
    return <Navigate to="/products" replace />;
  }

  const image = resolveProductImage(product.imagePath);
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[category.icon] || Icons.Package;
  const related = getProductsByCategory(category.id).filter((p) => p.id !== product.id).slice(0, 3);

  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    `Hi! I'm interested in the ${product.name}. Please share the price and availability.`
  )}`;

  return (
    <div>
      <section className="container-app pt-10 pb-16 lg:pt-14">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-tertiary">
          <Link to="/" className="transition-colors hover:text-primary">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/products" className="transition-colors hover:text-primary">Electronics</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to={`/products/${category.id}`} className="transition-colors hover:text-primary">
            {category.shortName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-bold text-ink dark:text-white">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <motion.div initial="hidden" animate="visible" variants={fadeInLeft} className="lg:sticky lg:top-32 lg:self-start">
            <div className="relative">
              <div
                className="absolute inset-10 -z-10 rounded-full opacity-30 blur-[90px] dark:opacity-40"
                style={{ background: `linear-gradient(135deg, ${category.gradientFrom}, ${category.gradientTo})` }}
              />
              <div
                className="group relative aspect-square overflow-hidden rounded-[2rem] border border-border/60 bg-surface shadow-card dark:border-white/10 dark:bg-dark-surface"
                style={
                  image
                    ? undefined
                    : { background: `linear-gradient(135deg, ${category.gradientFrom}, ${category.gradientTo})` }
                }
              >
                {image ? (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`View full image of ${product.name}`}
                    className="block h-full w-full cursor-zoom-in"
                  >
                    <img
                      src={image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full border border-white/40 bg-white/85 px-3 py-1.5 text-[11px] font-bold text-ink opacity-0 shadow-card backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 dark:border-white/15 dark:bg-night/60 dark:text-white">
                      <ZoomIn className="h-3.5 w-3.5" /> View full image
                    </span>
                  </button>
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Icon className="h-32 w-32 text-white/70" strokeWidth={1} />
                  </div>
                )}
                <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/40 bg-white/85 px-3 py-1.5 text-[11px] font-bold text-ink shadow-card backdrop-blur-md dark:border-white/15 dark:bg-night/60 dark:text-white">
                  <Sparkles className="h-3.5 w-3.5 text-accent-dark dark:text-accent" /> 100% Genuine
                </div>
              </div>
            </div>
          </motion.div>

          {image && (
            <ImageLightbox
              src={image}
              alt={product.name}
              open={lightboxOpen}
              onClose={() => setLightboxOpen(false)}
            />
          )}

          {/* Info */}
          <motion.div initial="hidden" animate="visible" variants={fadeInRight}>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary">{product.brand}</Badge>
              {product.size && <Badge variant="neutral">{product.size}</Badge>}
            </div>

            <h1 className="text-h1 mt-5 text-ink dark:text-white">{product.name}</h1>
            <p className="text-body-lg mt-4 text-ink-secondary dark:text-white/70">{product.tagline}</p>

            {product.warranty && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-secondary/25 bg-secondary/8 px-4 py-3 text-sm font-bold text-secondary-dark dark:border-secondary/30 dark:bg-secondary/15 dark:text-secondary-light">
                <ShieldCheck className="h-5 w-5" /> {product.warranty} Warranty
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={whatsappHref} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
                <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Request a Quote
              </Button>
            </div>

            {/* Assurance strip */}
            <div className="mt-8 grid grid-cols-3 gap-3 rounded-2xl border border-border/60 bg-surface p-4 shadow-card dark:border-white/10 dark:bg-dark-surface">
              {assurances.map((a) => (
                <div key={a.label} className="flex flex-col items-center gap-2 text-center">
                  <a.icon className="h-5 w-5 text-primary dark:text-primary-light" />
                  <p className="text-[11px] font-semibold leading-tight text-ink-secondary dark:text-white/65">
                    {a.label}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="text-h3 mt-10 mb-4 text-ink dark:text-white">Key Features</h3>
            <StaggerGroup className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {product.features.map((f) => (
                <StaggerItem key={f} variants={fadeInUp}>
                  <div className="flex items-start gap-2.5 rounded-xl bg-surface-variant/70 px-3.5 py-2.5 text-sm text-ink-secondary dark:bg-white/5 dark:text-white/70">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" /> {f}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </motion.div>
        </div>

        {/* Specs */}
        <RevealOnScroll className="mt-20">
          <p className="text-eyebrow text-primary dark:text-primary-light">Technical Details</p>
          <h3 className="text-h2 mt-3 mb-7 text-ink dark:text-white">Specifications</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl border border-border/60 bg-surface p-5 shadow-card transition-colors hover:border-primary/30 dark:border-white/10 dark:bg-dark-surface dark:hover:border-primary/40"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-tertiary">{spec.label}</p>
                <p className="font-display mt-1.5 font-bold text-ink dark:text-white">{spec.value}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border/60 bg-surface/60 dark:border-white/10 dark:bg-white/[0.02]">
          <div className="container-app py-16 lg:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-eyebrow text-primary dark:text-primary-light">{category.shortName}</p>
                <h2 className="text-h2 mt-3 text-ink dark:text-white">You May Also Like</h2>
              </div>
              <Button to={`/products/${category.id}`} variant="outline">
                View All {category.shortName}
              </Button>
            </div>
            <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <StaggerItem key={p.id}>
                  <ProductCard product={p} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}
    </div>
  );
}
