import { motion } from 'framer-motion';
import {
  Sparkles,
  Ruler,
  Shirt,
  Dna,
  ArrowLeftRight,
  Bot,
  TrendingDown,
  Eye,
  Gauge,
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI Live Fit Assistant',
    description: 'Customers enter measurements and get an instant size recommendation with confidence score and reasoning.',
    color: 'from-primary-400 to-primary-600',
  tag: 'For Customers',
  tagColor: 'primary',
  },
  {
    icon: Ruler,
    title: 'Dynamic AI Size Charts',
    description: 'Generate intelligent charts that adapt to fabric, measurements, and historical return feedback — not static tables.',
    color: 'from-secondary-400 to-secondary-600',
    tag: 'For Sellers',
    tagColor: 'secondary',
  },
  {
    icon: Shirt,
    title: 'AI Digital Garment Passport',
    description: 'Every product displays fabric intelligence, comfort score, stretch, shrinkage risk, fit type, and return risk.',
    color: 'from-accent-400 to-accent-600',
    tag: 'For Everyone',
    tagColor: 'warning',
  },
  {
    icon: Dna,
    title: 'Fit DNA',
    description: 'Each customer builds a body profile, brand memory, and fit preference history that improves every recommendation.',
    color: 'from-primary-500 to-secondary-500',
    tag: 'For Customers',
    tagColor: 'primary',
  },
  {
    icon: ArrowLeftRight,
    title: 'Brand Size Converter',
    description: 'Translate sizes across brands instantly — Nike M becomes Puma L, Levi\'s 32, H&M M — with one click.',
    color: 'from-secondary-500 to-primary-500',
    tag: 'For Customers',
    tagColor: 'secondary',
  },
  {
    icon: Bot,
    title: 'AI Seller Copilot',
    description: 'A chatbot that answers "why are returns increasing?" with data-driven insights and actionable recommendations.',
    color: 'from-primary-600 to-secondary-600',
    tag: 'For Sellers',
    tagColor: 'primary',
  },
  {
    icon: TrendingDown,
    title: 'Return Risk Predictor',
    description: 'Predict return probability before a product is published. Catch high-risk items before they cost you money.',
    color: 'from-error-400 to-error-600',
    tag: 'For Sellers',
    tagColor: 'error',
  },
  {
    icon: Eye,
    title: 'Explainable AI',
    description: 'Every recommendation explains why. Transparency builds trust and helps customers understand their fit.',
    color: 'from-primary-400 to-secondary-400',
    tag: 'Core AI',
    tagColor: 'primary',
  },
  {
    icon: Gauge,
    title: 'Confidence Meter',
    description: 'Every size recommendation displays a confidence score so customers know how much to trust the suggestion.',
    color: 'from-success-400 to-success-600',
    tag: 'Core AI',
    tagColor: 'success',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-sm font-bold uppercase tracking-wider text-primary-500">
            Platform
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything you need to solve fit
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Nine AI-powered features that work together to reduce returns, increase confidence,
            and delight every customer.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="card card-hover group p-6"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} text-white shadow-lg`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className={`badge badge-${feature.tagColor} mb-3`}>{feature.tag}</span>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
