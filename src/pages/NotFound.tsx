import { motion } from 'framer-motion';
import { PlugZap } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function NotFound() {
  return (
    <div className="container-app flex min-h-[70vh] flex-col items-center justify-center text-center">
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [0, -4, 4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-light text-white shadow-primary"
      >
        <PlugZap className="h-14 w-14" />
      </motion.div>
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-ink-tertiary">404</p>
      <h1 className="text-h1 mt-2 text-ink dark:text-white">Looks like this got disconnected</h1>
      <p className="text-body-lg mt-4 max-w-md text-ink-secondary dark:text-white/60">
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </p>
      <div className="mt-8">
        <Button to="/" size="lg">
          Back to Home
        </Button>
      </div>
    </div>
  );
}
