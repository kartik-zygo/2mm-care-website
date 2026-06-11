import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay } from 'swiper/modules';
import { Quote, Star } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';

// TODO: Replace with real client testimonials once available.
const testimonials = [
  {
    name: 'Rajesh Verma',
    role: 'Principal, Govt. Higher Secondary School, Raipur',
    quote:
      'The smart classroom displays from 2MM Care transformed how our teachers deliver lessons. Installation was quick and their support team is always responsive.',
  },
  {
    name: 'Anita Sharma',
    role: 'Facilities Manager, Hotel Chain',
    quote:
      'We replaced kitchen chimneys across three properties with AMKON units. The auto-clean feature alone has cut our maintenance costs significantly.',
  },
  {
    name: 'Suresh Patel',
    role: 'Procurement Officer, Municipal Corporation',
    quote:
      'Their GeM-ready documentation and AMC plans made the entire procurement process smooth for our department.',
  },
  {
    name: 'Meena Joshi',
    role: 'Owner, Electronics Retail Store',
    quote:
      'AMKON Smart TVs have become one of our best-selling lines - great value, and 2MM Care\'s after-sales support keeps our customers happy.',
  },
];

export function TestimonialsCarousel() {
  return (
    <Swiper
      modules={[EffectCoverflow, Autoplay]}
      effect="coverflow"
      grabCursor
      centeredSlides
      slidesPerView={1.1}
      loop
      autoplay={{ delay: 5000, disableOnInteraction: true }}
      coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 1.5, slideShadows: false }}
      breakpoints={{
        768: { slidesPerView: 1.6 },
        1024: { slidesPerView: 2.4 },
      }}
      className="!pb-4"
    >
      {testimonials.map((t) => (
        <SwiperSlide key={t.name} className="h-auto">
          <div className="flex h-full flex-col rounded-2xl border border-border/60 bg-surface p-8 dark:border-white/10 dark:bg-dark-surface">
            <Quote className="h-8 w-8 text-primary/30" />
            <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-secondary dark:text-white/70">{t.quote}</p>
            <div className="mt-6 flex items-center gap-1 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-3 text-sm font-bold text-ink dark:text-white">{t.name}</p>
            <p className="text-xs text-ink-tertiary">{t.role}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
