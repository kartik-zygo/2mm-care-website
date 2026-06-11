import { brands } from '../../data/brands';

export function BrandMarquee() {
  const items = [...brands, ...brands];

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-12 py-2 hover:[animation-play-state:paused]">
        {items.map((brand, i) => (
          <span
            key={`${brand.id}-${i}`}
            className="text-2xl font-extrabold tracking-tight text-ink-tertiary grayscale opacity-60 transition-all duration-300 hover:text-ink hover:opacity-100 hover:grayscale-0 dark:text-white/30 dark:hover:text-white"
          >
            {brand.name}
          </span>
        ))}
      </div>
    </div>
  );
}
