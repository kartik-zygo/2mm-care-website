import { Award, HeartHandshake, Target, Users } from 'lucide-react';
import { PageHero } from '../components/sections/PageHero';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../components/motion/RevealOnScroll';
import { fadeInLeft, fadeInRight } from '../components/motion/variants';
import { siteConfig } from '../data/siteConfig';

const milestones = [
  { year: 'Founded', title: 'Company Established', desc: '2MM Care Pvt Ltd was founded with a mission to bring reliable electronics sales & service to every home.' },
  { year: 'Partnership', title: 'Authorized AMKON Partner', desc: 'Became an authorized sales & service partner for AMKON kitchen chimneys, hobs, TVs and digital signage.' },
  { year: 'Expansion', title: 'Service Network Growth', desc: 'Expanded our trained technician network to deliver AMC, spares and after-sales support across the region.' },
  { year: 'Today', title: 'Trusted by Homes & Institutions', desc: 'Serving households, businesses and government institutions with sales, service, spares and AMC under one roof.' },
];

const values = [
  { icon: Target, title: 'Our Mission', desc: 'Deliver dependable electronics and appliances backed by genuine spares and responsive service.' },
  { icon: HeartHandshake, title: 'Our Vision', desc: 'Be the most trusted sales & service partner for homes, businesses and government institutions.' },
  { icon: Award, title: 'Quality First', desc: 'Every product and repair is backed by manufacturer-grade standards and warranty support.' },
  { icon: Users, title: 'Customer Centric', desc: 'Our trained team is committed to fast, transparent and friendly support at every step.' },
];

const team = [
  { name: 'Leadership Team', role: 'Founder & Director' },
  { name: 'Service Desk', role: 'Service & AMC Head' },
  { name: 'Sales Team', role: 'Sales Manager' },
  { name: 'Support Team', role: 'Customer Support Lead' },
];

export function About() {
  return (
    <div>
      <PageHero
        eyebrow="About 2MM Care"
        title="Sales, Service, Spares & AMC - All Under One Roof"
        description="2MM Care Pvt Ltd is an authorized AMKON sales & service partner, helping homes, businesses and government institutions with dependable electronics and after-sales support."
        gradientFrom="#1E3A5F"
        gradientTo="#1E40AF"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* Story timeline */}
      <section className="container-app section-y">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Our Journey</p>
          <h2 className="text-h2 mt-2 max-w-2xl text-ink dark:text-white">From a local service desk to a multi-brand electronics partner</h2>
        </RevealOnScroll>

        <div className="relative mt-12 space-y-10 border-l-2 border-primary/20 pl-8 lg:pl-12">
          {milestones.map((m, i) => (
            <RevealOnScroll key={m.title} variants={i % 2 === 0 ? fadeInLeft : fadeInRight} delay={i * 0.05}>
              <div className="relative">
                <span className="absolute -left-[39px] top-1 h-4 w-4 rounded-full border-4 border-bg bg-primary lg:-left-[55px] dark:border-dark-bg" />
                <p className="text-xs font-bold uppercase tracking-widest text-primary">{m.year}</p>
                <h3 className="text-h3 mt-1 text-ink dark:text-white">{m.title}</h3>
                <p className="mt-2 max-w-xl text-sm text-ink-secondary dark:text-white/60">{m.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Mission/Vision cards */}
      <section className="container-app pb-20">
        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <StaggerItem key={v.title}>
              <div className="h-full rounded-2xl border border-border/60 p-6 transition-shadow hover:shadow-primary dark:border-white/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="text-h3 mt-4 text-ink dark:text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-secondary dark:text-white/60">{v.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Team */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Our Team</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">The People Behind 2MM Care</h2>
        </RevealOnScroll>
        <StaggerGroup className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {team.map((member) => (
            <StaggerItem key={member.role}>
              <div className="group rounded-2xl border border-border/60 p-6 text-center transition-shadow hover:shadow-primary dark:border-white/10">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-xl font-extrabold text-white">
                  {member.name.split(' ').map((w) => w[0]).join('')}
                </div>
                <h3 className="mt-4 text-sm font-bold text-ink dark:text-white">{member.name}</h3>
                <p className="mt-1 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  {member.role}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Map */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Visit Us</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">{siteConfig.address}</h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-border/60 dark:border-white/10">
            <iframe
              title="2MM Care Location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address)}&output=embed`}
              className="h-[400px] w-full grayscale-[30%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
