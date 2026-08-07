import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/Card';

export function PagePlaceholder({ title, icon }: { title: string; icon?: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card>
        <CardContent className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          {icon && <div className="mb-4 text-primary-500">{icon}</div>}
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            {title}
          </h2>
          <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
            This page is being built. Check back soon.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
