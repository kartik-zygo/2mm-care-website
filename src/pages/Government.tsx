import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  Award,
  FileCheck,
  ShieldCheck,
  Handshake,
  GraduationCap,
  ChefHat,
  MonitorPlay,
  Wrench,
  ClipboardList,
  FileText,
  Truck,
  LifeBuoy,
  School,
  Landmark,
  Building2,
  Briefcase,
  Hospital,
  Siren,
  CheckCircle2,
  UploadCloud,
  Paperclip,
} from 'lucide-react';
import { PageHero } from '../components/sections/PageHero';
import { ProcessTimeline } from '../components/sections/ProcessTimeline';
import { IndiaCoverageMap } from '../components/sections/IndiaCoverageMap';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../components/motion/RevealOnScroll';
import { AnimatedCounter } from '../components/motion/AnimatedCounter';
import { FloatingInput, FloatingTextarea } from '../components/ui/FloatingInput';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/cn';

// TODO: Confirm with the client which of these registrations/certifications actually apply.
const certifications = [
  { icon: BadgeCheck, title: 'GeM Registered Vendor', desc: 'Listed on the Government e-Marketplace for direct procurement.' },
  { icon: Award, title: 'ISO 9001:2015 Certified', desc: 'Quality management systems certified for consistent delivery.' },
  { icon: FileCheck, title: 'MSME (Udyam) Registered', desc: 'Recognized micro, small & medium enterprise.' },
  { icon: ShieldCheck, title: 'GST Compliant', desc: 'Fully compliant billing, invoicing and taxation.' },
  { icon: Handshake, title: 'Authorized AMKON Partner', desc: 'Direct channel partner for the AMKON product range.' },
];

const categoriesSupplied = [
  {
    title: 'Smart Classroom Solutions',
    icon: GraduationCap,
    description:
      'Transform government schools and colleges with AMKON Android Smart TVs and digital displays built for digital learning.',
    items: ['Android Smart TVs (24" to 86")', 'Interactive digital displays', 'Wall-mount installation & setup', 'Teacher orientation support'],
    link: '/smart-classes',
    linkLabel: 'View Smart Classroom Range',
  },
  {
    title: 'Kitchen & Canteen Equipment',
    icon: ChefHat,
    description:
      'Equip hostel kitchens, mid-day-meal canteens and institutional cafeterias with durable, easy-to-maintain chimneys and cooktops.',
    items: ['Heavy-duty kitchen chimneys', '3 & 4 burner gas hobs', 'Infrared induction cooktops', 'Bulk supply & on-site installation'],
    link: '/products/chimneys',
    linkLabel: 'View Kitchen Range',
  },
  {
    title: 'Digital Signage & Public Displays',
    icon: MonitorPlay,
    description:
      'Information kiosks, wayfinding displays and digital notice boards for government offices, public counters and campuses.',
    items: ['Digital signage displays (24"-75")', 'Standees & information kiosks', 'Content scheduling support', 'Indoor & outdoor-ready options'],
    link: '/products/signage',
    linkLabel: 'View Signage Range',
  },
  {
    title: 'AMC & Maintenance Contracts',
    icon: Wrench,
    description:
      'Comprehensive Annual Maintenance Contracts covering all supplied equipment, plus multi-brand servicing across departments.',
    items: ['Scheduled preventive maintenance', 'Genuine spares & replacements', 'Priority breakdown support', 'Multi-brand AMC coverage'],
    link: '/brands',
    linkLabel: 'View Service Brands',
  },
];

const steps = [
  { icon: ClipboardList, title: 'Requirement Submission', description: 'Share your tender details or submit the RFQ form below.' },
  { icon: FileText, title: 'Quotation & Approval', description: 'We share GeM-compliant quotations and specifications for sign-off.' },
  { icon: Truck, title: 'Supply & Installation', description: 'Equipment is delivered and installed by our certified technicians.' },
  { icon: LifeBuoy, title: 'AMC & Support', description: 'Ongoing maintenance, spares and support through flexible AMC plans.' },
];

const sectors = [
  { icon: School, title: 'Government Schools' },
  { icon: Landmark, title: 'Universities & Colleges' },
  { icon: Building2, title: 'Municipal Corporations' },
  { icon: Briefcase, title: 'PSUs & Govt. Offices' },
  { icon: Hospital, title: 'District Hospitals' },
  { icon: Siren, title: 'Police & Defence Establishments' },
];

const rfqSchema = z.object({
  organization: z.string().min(2, 'Please enter your organization / institution name'),
  department: z.string().min(2, 'Please enter your department or designation'),
  contactPerson: z.string().min(2, 'Please enter the contact person name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(8, 'Enter a valid phone number'),
  requirementType: z.string().min(1, 'Please select a requirement type'),
  details: z.string().min(10, 'Please provide a few more details (min 10 characters)'),
});

type RfqForm = z.infer<typeof rfqSchema>;

export function Government() {
  const [activeTab, setActiveTab] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RfqForm>({ resolver: zodResolver(rfqSchema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    reset();
    setFileName(null);
  };

  const ActiveTabIcon = categoriesSupplied[activeTab].icon;

  return (
    <div>
      <PageHero
        eyebrow="Government & Institutional Supply"
        title="Reliable Electronics Supply for Public Institutions"
        description="2MM Care Pvt Ltd partners with government departments, schools, colleges and PSUs to supply, install and maintain smart classroom, kitchen and digital signage equipment - backed by GeM-ready documentation and pan-India AMC support."
        gradientFrom="#1E3A5F"
        gradientTo="#1E40AF"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Government Supply' }]}
      >
        <div className="flex flex-wrap gap-4">
          <Button href="#rfq-form" size="lg" className="!bg-white !text-[#1E3A5F] hover:!shadow-[0_25px_70px_-15px_rgba(255,255,255,0.5)]">
            Submit a Requirement (RFQ)
          </Button>
          <Button to="/products" variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/10">
            Browse Products
          </Button>
        </div>
      </PageHero>

      {/* Certifications */}
      <section className="container-app section-y">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Compliance & Trust</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">Built for Public Procurement</h2>
        </RevealOnScroll>
        <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {certifications.map((cert, i) => (
            <StaggerItem key={cert.title}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border/60 bg-surface p-5 dark:border-white/10 dark:bg-dark-surface">
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent dark:via-white/10"
                  animate={{ x: ['-20%', '350%'] }}
                  transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut', delay: i * 0.4 }}
                />
                <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <cert.icon className="h-5 w-5" />
                </div>
                <h3 className="relative mt-4 text-sm font-bold text-ink dark:text-white">{cert.title}</h3>
                <p className="relative mt-1.5 text-xs text-ink-secondary dark:text-white/60">{cert.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Coverage map */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(135deg, #1E3A5F, #1E40AF)' }} />
        <div className="container-app section-y">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <RevealOnScroll>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/70">Pan-India Reach</p>
              <h2 className="text-h2 mt-2 text-white">Active Supply & Service Coverage</h2>
              <p className="text-body-lg mt-4 max-w-lg text-white/80">
                From our base in Chhattisgarh, our supply and AMC network reaches institutions across central, eastern
                and western India - with new states coming online regularly.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-6">
                {[
                  { value: 8, suffix: '+', label: 'States Covered' },
                  { value: 500, suffix: '+', label: 'Institutions Served' },
                  { value: 45, suffix: '+', label: 'Districts Reached' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} className="text-3xl font-extrabold text-white" />
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-white/60">{stat.label}</p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
            <RevealOnScroll>
              <IndiaCoverageMap />
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Categories supplied - tabs */}
      <section className="container-app section-y">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">What We Supply</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">Categories Supplied to Institutions</h2>
        </RevealOnScroll>

        <div className="mt-10 flex flex-wrap gap-1 border-b border-border/60 dark:border-white/10">
          {categoriesSupplied.map((cat, i) => (
            <button
              key={cat.title}
              onClick={() => setActiveTab(i)}
              className={cn(
                'relative px-4 py-3 text-sm font-semibold transition-colors',
                activeTab === i ? 'text-primary' : 'text-ink-secondary hover:text-ink dark:text-white/60 dark:hover:text-white'
              )}
            >
              {cat.title}
              {activeTab === i && (
                <motion.div layoutId="govTabIndicator" className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[auto_1fr]"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ActiveTabIcon className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-h3 text-ink dark:text-white">{categoriesSupplied[activeTab].title}</h3>
              <p className="text-body-lg mt-2 max-w-2xl text-ink-secondary dark:text-white/70">
                {categoriesSupplied[activeTab].description}
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {categoriesSupplied[activeTab].items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-ink dark:text-white/80">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button to={categoriesSupplied[activeTab].link} variant="outline">
                  {categoriesSupplied[activeTab].linkLabel}
                </Button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Process */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Procurement Process</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">From Requirement to Ongoing Support</h2>
        </RevealOnScroll>
        <div className="mt-12">
          <ProcessTimeline steps={steps} accentFrom="#1E3A5F" accentTo="#1E40AF" />
        </div>
      </section>

      {/* Sectors served */}
      <section className="container-app pb-20">
        <RevealOnScroll>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Who We Work With</p>
          <h2 className="text-h2 mt-2 text-ink dark:text-white">Sectors We Serve</h2>
        </RevealOnScroll>
        <StaggerGroup className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {sectors.map((sector) => (
            <StaggerItem key={sector.title}>
              <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-border/60 p-5 text-center transition-shadow hover:shadow-primary dark:border-white/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <sector.icon className="h-6 w-6" />
                </div>
                <p className="text-xs font-bold text-ink dark:text-white">{sector.title}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* RFQ Form */}
      <section id="rfq-form" className="container-app pb-20 scroll-mt-28">
        <RevealOnScroll>
          <div className="overflow-hidden rounded-3xl border border-border/60 bg-surface p-6 shadow-primary dark:border-white/10 dark:bg-dark-surface lg:p-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Request a Quote</p>
                <h2 className="text-h2 mt-2 text-ink dark:text-white">Submit Your Requirement</h2>
                <p className="text-body-lg mt-3 text-ink-secondary dark:text-white/70">
                  Tell us about your institution's requirements and our government supply team will respond with a
                  detailed, GeM-ready quotation.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center rounded-2xl border border-secondary/30 bg-secondary/5 p-10 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                    >
                      <CheckCircle2 className="h-16 w-16 text-secondary" />
                    </motion.div>
                    <h3 className="text-h3 mt-4 text-ink dark:text-white">Request Received!</h3>
                    <p className="mt-2 text-sm text-ink-secondary dark:text-white/60">
                      Our government supply team will get back to you with a quotation shortly.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="mt-4 text-sm font-semibold text-primary hover:underline">
                      Submit another request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FloatingInput id="organization" label="Organization / Institution Name" error={errors.organization?.message} {...register('organization')} />
                      <FloatingInput id="department" label="Department / Designation" error={errors.department?.message} {...register('department')} />
                    </div>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FloatingInput id="contactPerson" label="Contact Person Name" error={errors.contactPerson?.message} {...register('contactPerson')} />
                      <FloatingInput id="email" label="Email Address" type="email" error={errors.email?.message} {...register('email')} />
                    </div>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FloatingInput id="phone" label="Phone Number" error={errors.phone?.message} {...register('phone')} />
                      <div className="relative">
                        <select
                          id="requirementType"
                          defaultValue=""
                          {...register('requirementType')}
                          className={cn(
                            'w-full appearance-none rounded-xl border bg-surface px-4 py-3.5 text-sm text-ink outline-none transition-all dark:bg-dark-surface dark:text-white',
                            errors.requirementType
                              ? 'border-error focus:ring-2 focus:ring-error/30'
                              : 'border-border focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-white/10'
                          )}
                        >
                          <option value="" disabled>
                            Requirement Type
                          </option>
                          <option value="smart-classroom">Smart Classroom Solutions</option>
                          <option value="kitchen-canteen">Kitchen & Canteen Equipment</option>
                          <option value="digital-signage">Digital Signage & Displays</option>
                          <option value="amc">AMC / Maintenance Contract</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.requirementType && <p className="mt-1.5 text-xs font-medium text-error">{errors.requirementType.message}</p>}
                      </div>
                    </div>
                    <FloatingTextarea id="details" label="Requirement Details" error={errors.details?.message} {...register('details')} />

                    <label
                      htmlFor="document"
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border px-4 py-3.5 text-sm text-ink-secondary transition-colors hover:border-primary hover:text-primary dark:border-white/15 dark:text-white/60"
                    >
                      {fileName ? <Paperclip className="h-4 w-4 shrink-0" /> : <UploadCloud className="h-4 w-4 shrink-0" />}
                      <span className="truncate">{fileName ?? 'Attach tender document / specification sheet (optional)'}</span>
                      <input
                        id="document"
                        type="file"
                        className="sr-only"
                        onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                      />
                    </label>

                    <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting...' : 'Submit Request'}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
