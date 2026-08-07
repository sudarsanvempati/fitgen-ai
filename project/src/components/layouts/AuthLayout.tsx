import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { ThemeToggle } from '@/components/common/ThemeToggle';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  side: 'login' | 'register' | 'forgot';
}

const sideContent = {
  login: {
    heading: 'Welcome back to FitGen AI',
    points: [
      'AI-powered size recommendations with 96% accuracy',
      'Dynamic size charts that adapt to fabric and fit',
      'Reduce returns by up to 40%',
    ],
  },
  register: {
    heading: 'Join the fit revolution',
    points: [
      'Get personalized size recommendations in seconds',
      'Build your Fit DNA profile for smarter shopping',
      'Sellers: cut returns and boost customer confidence',
    ],
  },
  forgot: {
    heading: 'We\'ve got your back',
    points: [
      'Secure password recovery',
      'Your Fit DNA and history stay safe',
      'Back up and running in minutes',
    ],
  },
};

export function AuthLayout({ children, title, subtitle, side }: AuthLayoutProps) {
  const content = sideContent[side];

  return (
    <div className="flex min-h-screen bg-white dark:bg-slate-950">
      {/* Left — form */}
      <div className="flex w-full flex-col lg:w-[480px] lg:border-r lg:border-slate-200 lg:dark:border-slate-800">
        <div className="flex items-center justify-between p-6">
          <Logo />
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-sm"
          >
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-slate-700 dark:hover:text-slate-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Back home
            </Link>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </motion.div>
        </div>
      </div>

      {/* Right — brand panel */}
      <div className="relative hidden flex-1 overflow-hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-700" />
        <div className="bg-grid-pattern absolute inset-0 opacity-10" />
        <div className="mesh-bg absolute inset-0 opacity-30" />
        <div className="relative z-10 flex h-full flex-col justify-center p-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-tight text-white">
              {content.heading}
            </h2>
            <div className="mt-8 space-y-4">
              {content.points.map((point, i) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                    <svg className="h-3.5 w-3.5 text-white" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-lg text-primary-50">{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <div className="mt-16">
            <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
              <div className="flex -space-x-2">
                {['SC', 'MR', 'PS'].map((initials) => (
                  <div
                    key={initials}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary-500 bg-white/30 text-xs font-bold text-white"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Trusted by 140+ brands</p>
                <p className="text-xs text-primary-100">From startups to enterprises</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
