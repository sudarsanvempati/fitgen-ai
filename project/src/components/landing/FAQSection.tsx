import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How does the AI recommend a size?',
    a: 'Customers enter their height, weight, chest, and waist measurements. The AI compares these against the product\'s dynamic size chart — which factors in fabric stretch, shrinkage risk, and fit type — then returns a recommended size with a confidence score and plain-language reasoning.',
  },
  {
    q: 'What is a Dynamic AI Size Chart?',
    a: 'Instead of a fixed table, FitGen generates size charts that adjust based on fabric properties (stretch, shrinkage), garment fit type (slim, regular, relaxed, oversized), and aggregated return feedback. The chart evolves as more data comes in.',
  },
  {
    q: 'Do I need to integrate any code as a seller?',
    a: 'No. Sellers upload products through the dashboard, enter fabric composition and base measurements, and the AI handles the rest — generating the size chart, garment passport, and return risk score automatically.',
  },
  {
    q: 'What is Fit DNA?',
    a: 'Fit DNA is a customer\'s evolving profile: body measurements, preferred fit, brand memory (which sizes worked across brands), and shopping patterns. It improves recommendation accuracy with every purchase.',
  },
  {
    q: 'How accurate is the AI?',
    a: 'Our current accuracy is 96.2% — meaning the recommended size results in a kept (non-returned) purchase 96% of the time. Every recommendation includes a confidence score so customers know how much to trust it.',
  },
  {
    q: 'Can the AI predict returns before I publish a product?',
    a: 'Yes. The Return Risk Predictor analyzes fabric, fit type, price, and category to score return risk before launch, along with specific factors driving the risk and recommendations to reduce it.',
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-sm font-bold uppercase tracking-wider text-primary-500">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Questions, answered
          </h2>
        </motion.div>

        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <span className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {faq.q}
                </span>
                <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown className="h-5 w-5 flex-shrink-0 text-slate-400" />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
