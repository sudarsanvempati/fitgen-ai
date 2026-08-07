import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-slate-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-primary-400 to-secondary-500 text-white shadow-xl shadow-primary-500/30">
          <Compass className="h-10 w-10" />
        </div>
        <h1 className="font-display text-6xl font-bold text-slate-900 dark:text-white">404</h1>
        <p className="mt-2 text-lg text-slate-500 dark:text-slate-400">
          This page wandered off the rack.
        </p>
        <Link to="/" className="mt-8 inline-block">
          <Button>Back to home</Button>
        </Link>
      </motion.div>
    </div>
  );
}
