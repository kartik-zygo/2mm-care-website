import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import { ProductCard } from '../ui/ProductCard';
import { getFeaturedProducts } from '../../data/products';

export function FeaturedCarousel() {
  const products = getFeaturedProducts();

  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={{ prevEl: '.featured-prev', nextEl: '.featured-next' }}
        autoplay={{ delay: 4000, disableOnInteraction: true, pauseOnMouseEnter: true }}
        spaceBetween={20}
        slidesPerView={1.15}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          1024: { slidesPerView: 3.2 },
          1280: { slidesPerView: 4 },
        }}
        className="!overflow-visible !pb-2 lg:!overflow-hidden"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="h-auto !flex">
            <div className="w-full pb-2">
              <ProductCard product={product} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-6 flex justify-end gap-3">
        <button
          aria-label="Previous"
          className="featured-prev flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-surface text-ink shadow-card transition-all hover:border-primary hover:text-primary disabled:opacity-40 dark:border-white/12 dark:bg-dark-surface dark:text-white dark:hover:border-primary-light dark:hover:text-primary-light"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          aria-label="Next"
          className="featured-next flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-surface text-ink shadow-card transition-all hover:border-primary hover:text-primary disabled:opacity-40 dark:border-white/12 dark:bg-dark-surface dark:text-white dark:hover:border-primary-light dark:hover:text-primary-light"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
