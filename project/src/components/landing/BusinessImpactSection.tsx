import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Leaf, Clock } from 'lucide-react';

const impacts = [
  {
    icon: TrendingUp,
    value: '40%',
    label: 'Reduction in return rate',
    description: 'AI-guided sizing dramatically cuts size-related returns.',
  },
  {
    icon: DollarSign,
    value: '$2.4M',
    label: 'Avg. annual savings',
    description: 'For mid-size brands processing 50k orders/month.',
  },
  {
    icon: Leaf,
    value: '60%',
    label: 'Less textile waste',
    description: 'Fewer returns means fewer garments in landfills.',
  },
  {
    icon: Clock,
    value: '3.2x',
    label: 'Faster size selection',
    description: 'Customers find their size in seconds, not minutes.',
  },
];

export function BusinessImpactSection() {
  return (
    <section id="business-impact" className="py-20">
      <div className="container-px">
        <div className="glass relative overflow-hidden rounded-3xl p-10 lg:p-16">
          <div className="mesh-bg absolute inset-0 -z-10 opacity-50" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="font-display text-sm font-bold uppercase tracking-wider text-primary-500">
              Business Impact
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Measurable results from day one
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              FitGen AI pays for itself by preventing returns before they happen.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {impacts.map((impact, i) => {
              const Icon = impact.icon;
              return (
                <motion.div
                  key={impact.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 text-primary-500 shadow-lg backdrop-blur dark:bg-slate-900/60">
                    <Icon className="h-7 w-7" />
                  </div>
                  <p className="font-display text-4xl font-extrabold text-gradient">{impact.value}</p>
                  <p className="mt-1 font-semibold text-slate-700 dark:text-slate-200">{impact.label}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{impact.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
