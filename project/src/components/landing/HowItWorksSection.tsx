import { motion } from 'framer-motion';
import { Upload, Cpu, Sparkles, ShoppingCart } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: 'Upload product',
    description: 'Sellers add product details, fabric composition, and base measurements. The AI analyzes the garment instantly.',
    step: '01',
  },
  {
    icon: Cpu,
    title: 'AI analyzes',
    description: 'FitGen generates a dynamic size chart, garment passport, and return risk score using fabric intelligence.',
    step: '02',
  },
  {
    icon: Sparkles,
    title: 'Customer gets fitted',
    description: 'Customers enter their measurements and receive a personalized recommendation with a confidence score.',
    step: '03',
  },
  {
    icon: ShoppingCart,
    title: 'Buy with confidence',
    description: 'The right size, the first time. Fewer returns, happier customers, better margins.',
    step: '04',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary-500">
            How It Works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            From upload to perfect fit in minutes
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <div className="card card-hover h-full p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-secondary-500 text-white shadow-lg shadow-primary-500/20">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-3xl font-extrabold text-slate-200 dark:text-slate-800">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.description}
                  </p>
                </div>
                {i < steps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center lg:flex">
                    <div className="h-px w-6 bg-gradient-to-r from-primary-300 to-transparent dark:from-primary-700" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
