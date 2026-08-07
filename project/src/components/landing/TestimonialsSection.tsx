import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'FitGen cut our return rate by 38% in the first quarter. The AI size charts are scary accurate.',
    name: 'Sarah Chen',
    role: 'Head of E-commerce, Lumina Apparel',
    avatar: 'SC',
    rating: 5,
  },
  {
    quote: 'The Seller Copilot caught a sizing issue on a new product before we launched. Saved us thousands.',
    name: 'Marcus Reid',
    role: 'Founder, Atlas Wear',
    avatar: 'MR',
    rating: 5,
  },
  {
    quote: 'I never have to guess my size anymore. The confidence score tells me exactly what to expect.',
    name: 'Priya Sharma',
    role: 'Verified Customer',
    avatar: 'PS',
    rating: 5,
  },
];

export function TestimonialsSection() {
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
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Loved by brands and customers
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card card-hover p-6"
            >
              <Quote className="h-8 w-8 text-primary-200 dark:text-primary-500/20" />
              <div className="mt-3 flex gap-1">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-accent-400 text-accent-400" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 text-sm font-bold text-white">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
