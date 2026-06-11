import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '../components/sections/PageHero';
import { RevealOnScroll } from '../components/motion/RevealOnScroll';
import { FloatingInput, FloatingTextarea } from '../components/ui/FloatingInput';
import { Button } from '../components/ui/Button';
import { siteConfig } from '../data/siteConfig';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(8, 'Enter a valid phone number'),
  subject: z.string().min(2, 'Please enter a subject'),
  message: z.string().min(10, 'Message should be at least 10 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    reset();
  };

  return (
    <div>
      <PageHero
        eyebrow="Get In Touch"
        title="We'd Love to Hear From You"
        description="Questions about a product, service request, or bulk enquiry - reach out and our team will respond promptly."
        gradientFrom="#0057FF"
        gradientTo="#4D8BFF"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="container-app section-y grid grid-cols-1 gap-12 lg:grid-cols-2">
        <RevealOnScroll>
          <h2 className="text-h2 text-ink dark:text-white">Send Us a Message</h2>
          <p className="mt-2 text-sm text-ink-secondary dark:text-white/60">
            Fill out the form and our team will get back to you within one business day.
          </p>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="mt-8 flex flex-col items-center rounded-2xl border border-secondary/30 bg-secondary/5 p-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                >
                  <CheckCircle2 className="h-16 w-16 text-secondary" />
                </motion.div>
                <h3 className="text-h3 mt-4 text-ink dark:text-white">Message Sent!</h3>
                <p className="mt-2 text-sm text-ink-secondary dark:text-white/60">
                  Thanks for reaching out - we'll be in touch shortly.
                </p>
                <button onClick={() => setSubmitted(false)} className="mt-4 text-sm font-semibold text-primary hover:underline">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="mt-8 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FloatingInput id="name" label="Full Name" error={errors.name?.message} {...register('name')} />
                  <FloatingInput id="email" label="Email Address" type="email" error={errors.email?.message} {...register('email')} />
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FloatingInput id="phone" label="Phone Number" error={errors.phone?.message} {...register('phone')} />
                  <FloatingInput id="subject" label="Subject" error={errors.subject?.message} {...register('subject')} />
                </div>
                <FloatingTextarea id="message" label="Your Message" error={errors.message?.message} {...register('message')} />
                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="space-y-4">
            {[
              { icon: MapPin, label: 'Address', value: siteConfig.address },
              { icon: Phone, label: 'Phone', value: siteConfig.phone },
              { icon: Mail, label: 'Email', value: siteConfig.email },
              { icon: Clock, label: 'Working Hours', value: siteConfig.hours },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-2xl border border-border/60 p-5 transition-shadow hover:shadow-primary dark:border-white/10"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-tertiary">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-ink dark:text-white">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-border/60 dark:border-white/10">
            <iframe
              title="2MM Care Location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address)}&output=embed`}
              className="h-[300px] w-full grayscale-[30%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
