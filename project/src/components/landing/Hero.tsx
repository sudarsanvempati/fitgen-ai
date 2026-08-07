import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Ruler,
  Weight,
  User as UserIcon,
  Zap,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ConfidenceMeter } from '@/components/ui/ConfidenceMeter';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Spinner } from '@/components/ui/Spinner';
import { recommendSize } from '@/services/aiService';
import { mockProducts } from '@/services/mockData';
import type { BodyProfile, RecommendationResult } from '@/types';

const demoProduct = mockProducts[0];

export function Hero() {
  const [body, setBody] = useState<BodyProfile>({
    height: 175,
    weight: 72,
    chest: 98,
    waist: 82,
  hip: 100,
  inseam: 80,
    shoulder: 44,
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecommendationResult | null>(null);

  const handleRecommend = async () => {
    setLoading(true);
    setResult(null);
    const res = await recommendSize(body, demoProduct.sizeChart, demoProduct.passport);
    setResult(res);
    setLoading(false);
  };

  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      {/* Background mesh */}
      <div className="mesh-bg absolute inset-0 -z-10" />
      <div className="bg-grid-pattern absolute inset-0 -z-10 opacity-30 dark:opacity-20" />

      <div className="container-px">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="primary" className="mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Fit Intelligence
            </Badge>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              The end of
              <br />
              <span className="text-gradient">guesswork sizing.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              FitGen AI generates dynamic size charts and personalized recommendations
              using fabric intelligence, body measurements, and real-world feedback —
              cutting apparel returns by up to 40%.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/register">
                <Button size="lg">
                  Start free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#demo">
                <Button variant="secondary" size="lg">
                  Try the live demo
                </Button>
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-success-500" />
                96% AI accuracy
              </span>
              <span className="flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-primary-500" />
                40% fewer returns
              </span>
              <span className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-accent-500" />
                Instant results
              </span>
            </div>
          </motion.div>

          {/* Right — AI Live Demo card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-strong rounded-3xl p-6 shadow-2xl shadow-primary-500/10">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-secondary-500 text-white">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      AI Live Fit Assistant
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Powered by FitGen AI
                    </p>
                  </div>
                </div>
                <Badge variant="success">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success-500" />
                  Live
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Height (cm)"
                  type="number"
                  value={body.height}
                  onChange={(e) => setBody({ ...body, height: +e.target.value })}
                />
                <Input
                  label="Weight (kg)"
                  type="number"
                  value={body.weight}
                  onChange={(e) => setBody({ ...body, weight: +e.target.value })}
                />
                <Input
                  label="Chest (cm)"
                  type="number"
                  value={body.chest}
                  onChange={(e) => setBody({ ...body, chest: +e.target.value })}
                />
                <Input
                  label="Waist (cm)"
                  type="number"
                  value={body.waist}
                  onChange={(e) => setBody({ ...body, waist: +e.target.value })}
                />
              </div>

              <Button
                className="mt-4 w-full"
                onClick={handleRecommend}
                loading={loading}
                disabled={loading}
              >
                {loading ? 'Analyzing...' : 'Get my size'}
                {!loading && <Zap className="h-4 w-4" />}
              </Button>

              {/* Result */}
              {loading && (
                <div className="mt-5 flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 py-8 dark:border-slate-800 dark:bg-slate-800/50">
                  <Spinner />
                  <span className="text-sm text-slate-500">Running fit analysis...</span>
                </div>
              )}

              {result && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 rounded-2xl border border-primary-200 bg-primary-50/50 p-5 dark:border-primary-500/20 dark:bg-primary-500/5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Recommended size
                      </p>
                      <p className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                        {result.recommendedSize}
                      </p>
                    </div>
                    <div className="text-right">
                      <ConfidenceMeter value={result.confidence} size="lg" label="" />
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    {result.reasons.slice(0, 2).map((reason, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <Ruler className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary-500" />
                        <span>{reason}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-white/60 px-3 py-2 dark:bg-slate-900/40">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Weight className="h-3.5 w-3.5" /> Stretch: +{result.stretchPrediction}cm
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-slate-500">
                      <UserIcon className="h-3.5 w-3.5" /> Fit: {result.fitType}
                    </span>
                  </div>
                </motion.div>
              )}

              <p className="mt-4 text-center text-2xs text-slate-400">
                Demo uses {demoProduct.name}. No data stored.
              </p>
            </div>

            {/* Floating accent */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-4 -top-4 hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900 lg:block"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success-100 text-success-600 dark:bg-success-500/10">
                  <TrendingDown className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">-40% returns</p>
                  <p className="text-2xs text-slate-400">avg. reduction</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
