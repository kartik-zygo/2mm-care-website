import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from '../icons/SocialIcons';
import { categories } from '../../data/categories';
import { brands } from '../../data/brands';
import { siteConfig } from '../../data/siteConfig';
import logo from '../../assets/logo/2mm-logo.jpeg';

const sectorLinks = [
  { label: 'Electronics', to: '/products' },
  { label: 'Smart Classes', to: '/smart-classes' },
  { label: 'Solar Solutions', to: '/solar' },
  { label: 'Government Supply', to: '/government' },
];

const quickLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Brands', to: '/brands' },
  { label: 'Contact', to: '/contact' },
];

const socials = [
  { Icon: FacebookIcon, href: siteConfig.social.facebook, label: 'Facebook' },
  { Icon: InstagramIcon, href: siteConfig.social.instagram, label: 'Instagram' },
  { Icon: YoutubeIcon, href: siteConfig.social.youtube, label: 'YouTube' },
  { Icon: LinkedinIcon, href: siteConfig.social.linkedin, label: 'LinkedIn' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-white">
      <div className="bg-grid-dark absolute inset-0 opacity-60" />
      <div className="absolute -top-40 left-1/3 h-80 w-80 rounded-full bg-primary/15 blur-[110px]" />

      {/* Contact strip */}
      <div className="relative border-b border-white/8">
        <div className="container-app flex flex-col items-center justify-between gap-5 py-8 sm:flex-row">
          <div>
            <p className="font-display text-xl font-bold tracking-tight">Need help choosing the right product?</p>
            <p className="mt-1 text-sm text-white/55">Talk to our team — sales, installation, spares &amp; AMC.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-[1.03] hover:bg-secondary-light"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-[1.03] hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="container-app relative py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <img src={logo} alt="2MM Care Pvt Ltd" className="h-12 w-12 rounded-xl object-cover ring-1 ring-white/15" />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-base font-bold tracking-tight">2MM Care Pvt Ltd</span>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-white/40">
                  SALES · SERVICE · SPARES · AMC
                </span>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Authorized retailer &amp; service partner for AMKON kitchen chimneys, hobs, Smart TVs and digital
              signage displays — plus sales, spares and AMC support for India's leading appliance brands.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white/55 transition-all hover:border-primary-light hover:bg-primary/15 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Sectors + Categories */}
          <div>
            <h4 className="text-eyebrow !tracking-[0.18em] text-white/40">Sectors</h4>
            <ul className="mt-5 space-y-3">
              {sectorLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-eyebrow !tracking-[0.18em] text-white/40">Catalog</h4>
            <ul className="mt-5 space-y-3">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products/${cat.id}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {cat.shortName}
                    <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className="text-eyebrow !tracking-[0.18em] text-white/40">Get In Touch</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-light" /> {siteConfig.address}
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary-light" /> {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 shrink-0 text-primary-light" /> {siteConfig.email}
                </a>
              </li>
            </ul>
            <form className="mt-6" onSubmit={(e) => e.preventDefault()}>
              <label className="text-sm font-semibold text-white">Newsletter</label>
              <p className="mt-1 text-xs text-white/45">New launches and offers, straight to your inbox.</p>
              <div className="mt-3 flex overflow-hidden rounded-full border border-white/15 bg-white/5 transition-colors focus-within:border-primary-light">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/35"
                />
                <button className="shrink-0 bg-primary px-4 text-sm font-bold text-white transition-colors hover:bg-primary-light">
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Brand partners */}
        <div className="mt-14 border-t border-white/8 pt-8">
          <p className="text-eyebrow text-center !tracking-[0.3em] text-white/35">Brands We Sell &amp; Service</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-9 gap-y-3">
            {brands.map((b) => (
              <span
                key={b.id}
                className="font-display text-sm font-bold text-white/30 transition-colors hover:text-white"
              >
                {b.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} 2MM Care Pvt Ltd. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-secondary" />
            Authorized AMKON Sales &amp; Service Partner
          </p>
        </div>
      </div>
    </footer>
  );
}
