import { MonitorPlay, Wifi, Users, Sparkles, ClipboardCheck, Wrench, GraduationCap, LifeBuoy } from 'lucide-react';
import { PageHero } from '../components/sections/PageHero';
import { ProcessTimeline } from '../components/sections/ProcessTimeline';
import { ProductCard } from '../components/ui/ProductCard';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../components/motion/RevealOnScroll';
import { Button } from '../components/ui/Button';
import { getProductsByCategory } from '../data/products';
import { getCategory } from '../data/categories';

const benefits = [
  {
    icon: MonitorPlay,
    title: 'Interactive Learning',
    desc: 'Android-powered touch displays turn lessons into interactive, multimedia experiences.',
  },
  {
    icon: Sparkles,
    title: 'Rich Multimedia Content',
    desc: 'Play videos, presentations and educational apps in HD, 4K and Ultra HD quality.',
  },
  {
    icon: Wifi,
    title: 'Easy Content Management',
    desc: 'Update lesson content via USB, LAN, FTP or cloud platforms - no technician needed.',
  },
  {
    icon: Users,
    title: 'Built for Classrooms',
    desc: 'Durable, classroom-ready hardware backed by warranty and AMC support from 2MM Care.',
  },
];

const steps = [
  { icon: ClipboardCheck, title: 'Site Assessment', description: 'We assess classroom layout, power points and viewing distances.' },
  { icon: Wrench, title: 'Installation & Setup', description: 'Displays are mounted, wired and configured by our technicians.' },
  { icon: GraduationCap, title: 'Teacher Onboarding', description: 'Hands-on orientation so teachers can use the displays from day one.' },
  { icon: LifeBuoy, title: 'Ongoing AMC Support', description: 'Scheduled maintenance and priority support keep classrooms running.' },
];

export function SmartClasses() {
  const signageProducts = getProductsByCategory('signage');
  const featuredTVs = getProductsByCategory('tvs').filter((p) => p.featured);
  const signageCategory = getCategory('signage');

  return (
    <div>
      <PageHero
        eyebrow="Smart Classes"
        title="Digital Classrooms for the Next Generation"
        description="Equip schools and colleges with AMKON Android Smart TVs and interactive digital displays - built for engaging, multimedia-rich learning, backed by installation and AMC support from 2MM Care."
        gradientFrom="#0EA5E9"
        gradientTo="#2563EB"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Smart Classes' }]}
      >
        <Button to="/contact" size="lg" className="!bg-white !text-primary hover:!shadow-[0_25px_70px_-15px_rgba(255,255,255,0.5)]">
          Plan Your Smart Classroom
        </Button>
      </PageHero>

      {/* Benefits */}
      <section className="container-app section-y">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Why Smart Classes</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">A Better Way to Teach & Learn</h2>
        </RevealOnScroll>
        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <StaggerItem key={b.title}>
              <div className="h-full rounded-2xl border border-border/60 p-6 transition-shadow hover:shadow-primary dark:border-white/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <b.icon className="h-6 w-6" />
                </div>
                <h3 className="text-h3 mt-4 text-ink dark:text-white">{b.title}</h3>
                <p className="mt-2 text-sm text-ink-secondary dark:text-white/60">{b.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Interactive displays */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">{signageCategory?.tagline}</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">Interactive Displays & Digital Signage</h2>
          <p className="text-body-lg mt-3 max-w-2xl text-ink-secondary dark:text-white/70">
            From compact reception displays to 75" classroom-ready panels, AMKON's signage range fits every
            room size and budget.
          </p>
        </RevealOnScroll>
        <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {signageProducts.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Smart TVs */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Also Available</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">AMKON Smart TVs for Classrooms</h2>
          <p className="text-body-lg mt-3 max-w-2xl text-ink-secondary dark:text-white/70">
            Android Smart TVs from 24" to 86" - a cost-effective option for classroom displays and AV setups.
          </p>
        </RevealOnScroll>
        <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {featuredTVs.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-8">
          <Button to="/products/tvs" variant="outline">
            View All Smart TVs
          </Button>
        </div>
      </section>

      {/* Deployment process */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Deployment Process</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">From Survey to a Live Smart Classroom</h2>
        </RevealOnScroll>
        <div className="mt-12">
          <ProcessTimeline steps={steps} accentFrom="#0EA5E9" accentTo="#2563EB" />
        </div>
      </section>

      {/* CTA */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-light p-10 text-center text-white lg:p-16">
            <h2 className="text-h2">Ready to Upgrade Your Classrooms?</h2>
            <p className="text-body-lg mx-auto mt-3 max-w-xl text-white/90">
              Talk to our team about smart classroom packages tailored to your institution's needs and budget.
            </p>
            <div className="mt-8">
              <Button to="/contact" size="lg" className="!bg-white !text-primary">
                Get in Touch
              </Button>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
