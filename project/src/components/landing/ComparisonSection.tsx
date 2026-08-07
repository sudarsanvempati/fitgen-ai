import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Table, Sparkles, X, Check, ArrowLeftRight } from 'lucide-react';

const staticPoints = [
  'Fixed measurements per size',
  'Ignores fabric stretch or shrinkage',
  'Same chart for every body type',
  'No context on fit type',
  'Updated manually — drifts over time',
];

const dynamicPoints = [
  'Adjusts to fabric stretch and shrinkage',
  'Factors in fit type (slim, relaxed, oversized)',
  'Personalized to each customer body profile',
  'Learns from real return feedback',
  'Regenerated instantly with AI',
];

export function ComparisonSection() {
  const [mode, setMode] = useState<'static' | 'dynamic'>('static');

  return (
    <section className="py-20">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-sm font-bold uppercase tracking-wider text-primary-500">
            The Difference
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Static charts vs. dynamic AI charts
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            One-size-fits-all tables are obsolete. See what changes when size charts get intelligent.
          </p>
        </motion.div>

        {/* Toggle */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              onClick={() => setMode('static')}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                mode === 'static'
                  ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
              }`}
            >
              <Table className="h-4 w-4" />
              Static
            </button>
            <button
              onClick={() => setMode('dynamic')}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                mode === 'dynamic'
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Dynamic AI
            </button>
          </div>
        </div>

        {/* Comparison cards */}
        <div className="mx-auto mt-10 max-w-3xl">
          <AnimatePresence mode="wait">
            {mode === 'static' ? (
              <motion.div
                key="static"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="card p-8"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800">
                    <Table className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Static Size Chart
                    </h3>
                    <p className="text-sm text-slate-500">The old way — rigid and impersonal</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {staticPoints.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-error-100 text-error-500 dark:bg-error-500/10">
                        <X className="h-3 w-3" />
                      </div>
                      <span className="text-sm text-slate-600 dark:text-slate-400">{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="dynamic"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="card border-primary-200 bg-gradient-to-br from-primary-50/50 to-secondary-50/30 p-8 dark:border-primary-500/20 dark:from-primary-500/5 dark:to-secondary-500/5"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-secondary-500 text-white">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Dynamic AI Size Chart
                    </h3>
                    <p className="text-sm text-slate-500">The FitGen way — intelligent and adaptive</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {dynamicPoints.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-success-100 text-success-600 dark:bg-success-500/10">
                        <Check className="h-3 w-3" />
                      </div>
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Animated arrow */}
        <div className="mt-6 flex justify-center">
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex items-center gap-2 text-sm text-slate-400"
          >
            <ArrowLeftRight className="h-4 w-4" />
            Toggle to see the difference
          </motion.div>
        </div>
      </div>
    </section>
  );
}
