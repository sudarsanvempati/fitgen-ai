import { motion } from 'framer-motion';
import { PackageX, RefreshCw, Frown, TrendingDown } from 'lucide-react';

const stats = [
  { icon: RefreshCw, value: '30-40%', label: 'of online apparel orders are returned', color: 'error' },
  { icon: PackageX, value: '$218B', label: 'annual cost of returns to retailers', color: 'warning' },
  { icon: Frown, value: '70%', label: 'returns caused by poor fit or sizing', color: 'error' },
  { icon: TrendingDown, value: '12%', label: 'of returned items end up in landfills', color: 'warning' },
];

export function ProblemSection() {
  return (
    <section className="py-20">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-sm font-bold uppercase tracking-wider text-error-500">
            The Problem
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Sizing is broken. Everyone pays for it.
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Static size charts ignore fabric, fit, and body diversity. The result: billions in
            returns, frustrated customers, and mountains of waste.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card card-hover p-6"
              >
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${
                    stat.color === 'error'
                      ? 'bg-error-100 text-error-600 dark:bg-error-500/10 dark:text-error-400'
                      : 'bg-warning-100 text-warning-600 dark:bg-warning-500/10 dark:text-warning-400'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <p className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
