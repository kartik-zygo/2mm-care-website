import { motion } from 'framer-motion';
import { Wrench, ShieldCheck, PackageCheck } from 'lucide-react';
import { PageHero } from '../components/sections/PageHero';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../components/motion/RevealOnScroll';
import { Button } from '../components/ui/Button';
import { getProductBrands, getServiceBrands } from '../data/brands';
import logo from '../assets/logo/2mm-logo.jpeg';

export function Brands() {
  const productBrands = getProductBrands();
  const serviceBrands = getServiceBrands();

  return (
    <div>
      <PageHero
        eyebrow="Our Partners"
        title="Brands We Sell & Service"
        description="2MM Care Pvt Ltd is an authorized AMKON sales & service partner, and provides sales, spares and AMC support for India's leading appliance brands."
        gradientFrom="#0057FF"
        gradientTo="#00B894"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Brands' }]}
      />

      {/* AMKON Featured */}
      <section className="container-app section-y">
        <RevealOnScroll>
          <div className="overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary/5 to-secondary/5 p-8 dark:border-white/10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[auto_1fr]">
              <img src={logo} alt="AMKON" className="h-28 w-28 rounded-2xl object-cover shadow-primary" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Our Flagship Product Line</p>
                <h2 className="text-h2 mt-2 text-ink dark:text-white">{productBrands[0]?.name}</h2>
                <p className="text-body-lg mt-3 max-w-2xl text-ink-secondary dark:text-white/70">
                  {productBrands[0]?.description}
                </p>
                <div className="mt-6">
                  <Button to="/products" variant="primary">
                    Explore AMKON Products
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Service brands */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Sales · Service · Spares · AMC</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">Brands We Service</h2>
          <p className="text-body-lg mt-3 max-w-2xl text-ink-secondary dark:text-white/70">
            Beyond AMKON, our trained technicians provide installation, repair, genuine spares and Annual
            Maintenance Contracts (AMC) for these leading brands.
          </p>
        </RevealOnScroll>

        <StaggerGroup className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {serviceBrands.map((brand) => (
            <StaggerItem key={brand.id}>
              <BrandCard name={brand.name} color={brand.color} description={brand.description} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Why service with us */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, title: 'Genuine Spares', desc: 'Only OEM-approved parts used for every repair & replacement.' },
              { icon: Wrench, title: 'Trained Technicians', desc: 'Factory-trained engineers for installation, service & AMC.' },
              { icon: PackageCheck, title: 'Annual Maintenance', desc: 'Flexible AMC plans to keep your appliances running year-round.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-border/60 p-6 dark:border-white/10">
                <item.icon className="h-8 w-8 text-primary" />
                <h3 className="text-h3 mt-4 text-ink dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-secondary dark:text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}

function BrandCard({ name, color, description }: { name: string; color: string; description: string }) {
  return (
    <motion.div
      whileHover="hover"
      className="group relative h-40 [perspective:1000px]"
    >
      <motion.div
        variants={{ hover: { rotateY: 180 } }}
        transition={{ duration: 0.5 }}
        className="relative h-full w-full [transform-style:preserve-3d]"
      >
        {/* Front */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-border/60 bg-surface text-center [backface-visibility:hidden] dark:bg-dark-surface dark:border-white/10"
        >
          <span className="text-xl font-extrabold" style={{ color }}>
            {name}
          </span>
          <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-ink-tertiary">
            Sales · Service · AMC
          </span>
        </div>
        {/* Back */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl p-4 text-center text-xs font-medium text-white [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{ background: color }}
        >
          {description}
        </div>
      </motion.div>
    </motion.div>
  );
}
