import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Dna,
  Ruler,
  ShoppingBag,
  Heart,
  ArrowLeftRight,
  Sparkles,
  Loader2,
  TrendingDown,
  Activity,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { generateFitDNA } from '@/services/aiService';
import { mockOrders, brandSizeMap } from '@/services/mockData';
import { useAuthStore } from '@/store/authStore';
import type { FitDNA, FitType, SizeLabel } from '@/types';

const brands = Object.keys(brandSizeMap);

export default function FitDnaPage() {
  const { bodyProfile, updateBodyProfile } = useAuthStore();
  const [body, setBody] = useState(
    bodyProfile || { height: 175, weight: 72, chest: 98, waist: 82, hip: 100, inseam: 80, shoulder: 44 }
  );
  const [preferredFit, setPreferredFit] = useState<FitType>('regular');
  const [fitDna, setFitDna] = useState<FitDNA | null>(null);
  const [loading, setLoading] = useState(false);

  // Brand converter state
  const [fromBrand, setFromBrand] = useState('Lumina');
  const [toBrand, setToBrand] = useState('Nike');
  const [fromSize, setFromSize] = useState<SizeLabel>('M');

  const handleGenerate = async () => {
    setLoading(true);
    setFitDna(null);
    updateBodyProfile(body);
    const result = await generateFitDNA(body, mockOrders, preferredFit);
    setFitDna(result);
    setLoading(false);
  };

  const convertSize = () => {
    const fromMap = brandSizeMap[fromBrand];
    const toMap = brandSizeMap[toBrand];
    if (!fromMap || !toMap) return '-';
    const numericFrom = fromMap[fromSize];
    // Find the size in toBrand that matches
    const match = Object.entries(toMap).find(([, v]) => v === numericFrom);
    return match ? match[1] : numericFrom || '-';
  };

  return (
    <div>
      <PageHeader
        title="Fit DNA"
        description="Your personalized fit profile and brand memory"
        action={<Badge variant="primary"><Dna className="h-3.5 w-3.5" /> AI Profile</Badge>}
      />

      {/* Body profile input */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Ruler className="h-5 w-5 text-primary-500" />
            <CardTitle>Body Profile</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Input label="Height (cm)" type="number" value={body.height} onChange={(e) => setBody({ ...body, height: +e.target.value })} />
            <Input label="Weight (kg)" type="number" value={body.weight} onChange={(e) => setBody({ ...body, weight: +e.target.value })} />
            <Input label="Chest (cm)" type="number" value={body.chest} onChange={(e) => setBody({ ...body, chest: +e.target.value })} />
            <Input label="Waist (cm)" type="number" value={body.waist} onChange={(e) => setBody({ ...body, waist: +e.target.value })} />
            <Input label="Hip (cm)" type="number" value={body.hip} onChange={(e) => setBody({ ...body, hip: +e.target.value })} />
            <Input label="Inseam (cm)" type="number" value={body.inseam} onChange={(e) => setBody({ ...body, inseam: +e.target.value })} />
            <Input label="Shoulder (cm)" type="number" value={body.shoulder} onChange={(e) => setBody({ ...body, shoulder: +e.target.value })} />
            <Select
              label="Preferred Fit"
              value={preferredFit}
              onChange={(e) => setPreferredFit(e.target.value as FitType)}
              options={[
                { value: 'slim', label: 'Slim' },
                { value: 'regular', label: 'Regular' },
                { value: 'relaxed', label: 'Relaxed' },
                { value: 'oversized', label: 'Oversized' },
              ]}
            />
          </div>
          <Button className="mt-4" onClick={handleGenerate} loading={loading} disabled={loading}>
            <Sparkles className="h-4 w-4" />
            Generate Fit DNA
          </Button>
        </CardContent>
      </Card>

      {loading && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
            <p className="mt-3 text-sm text-slate-500">Building your Fit DNA profile...</p>
          </CardContent>
        </Card>
      )}

      {fitDna && !loading && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6 lg:grid-cols-2">
          {/* Body profile summary */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Ruler className="h-5 w-5 text-primary-500" />
                <CardTitle>Body Measurements</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Height', value: `${fitDna.bodyProfile.height} cm` },
                  { label: 'Weight', value: `${fitDna.bodyProfile.weight} kg` },
                  { label: 'Chest', value: `${fitDna.bodyProfile.chest} cm` },
                  { label: 'Waist', value: `${fitDna.bodyProfile.waist} cm` },
                  { label: 'Hip', value: `${fitDna.bodyProfile.hip} cm` },
                  { label: 'Inseam', value: `${fitDna.bodyProfile.inseam} cm` },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                    <p className="text-xs text-slate-500">{m.label}</p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">{m.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl bg-primary-50 p-3 dark:bg-primary-500/10">
                <p className="text-xs font-semibold text-primary-700 dark:text-primary-300">Preferred Fit</p>
                <p className="mt-0.5 text-sm capitalize text-slate-700 dark:text-slate-300">{fitDna.preferredFit}</p>
              </div>
            </CardContent>
          </Card>

          {/* Brand memory */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-accent-500" />
                <CardTitle>Brand Memory</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {fitDna.brandMemory.map((bm, i) => (
                  <div key={i} className="flex items-center justify-between rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {bm.brand[0]}
                      </div>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{bm.brand}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="neutral">Size {bm.size}</Badge>
                      <Badge variant={bm.fit === 'good' ? 'success' : 'warning'}>
                        {bm.fit}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Shopping pattern */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-secondary-500" />
                <CardTitle>Shopping Pattern</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Return Rate</span>
                    <span className="font-bold text-slate-900 dark:text-white">{fitDna.shoppingPattern.returnRate}%</span>
                  </div>
                  <Progress value={fitDna.shoppingPattern.returnRate} size="sm" className="mt-1" barClassName={fitDna.shoppingPattern.returnRate < 15 ? 'bg-success-500' : 'bg-warning-500'} />
                </div>
                <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                  <p className="text-xs text-slate-500">Average Order Value</p>
                  <p className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">${fitDna.shoppingPattern.avgOrderValue}</p>
                </div>
                <div>
                  <p className="mb-2 text-xs text-slate-500">Preferred Categories</p>
                  <div className="flex flex-wrap gap-2">
                    {fitDna.shoppingPattern.preferredCategories.map((cat) => (
                      <Badge key={cat} variant="secondary">{cat}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fit DNA score */}
          <Card className="border-primary-200 dark:border-primary-500/30">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary-500" />
                <CardTitle>Fit DNA Score</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-5xl font-extrabold text-gradient">92</p>
                  <p className="text-xs text-slate-500">Excellent fit accuracy</p>
                </div>
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 text-white">
                  <Dna className="h-10 w-10" />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <TrendingDown className="h-3.5 w-3.5 text-success-500" />
                  Your return rate is 20% lower than average
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-primary-500" />
                  AI confidence improves with every purchase
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Brand Size Converter */}
      <Card className="mt-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="h-5 w-5 text-secondary-500" />
            <CardTitle>Brand Size Converter</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid items-end gap-4 sm:grid-cols-4">
            <Select label="From Brand" value={fromBrand} onChange={(e) => setFromBrand(e.target.value)} options={brands.map((b) => ({ value: b, label: b }))} />
            <Select label="Your Size" value={fromSize} onChange={(e) => setFromSize(e.target.value as SizeLabel)} options={(Object.keys(brandSizeMap[fromBrand] || {}) as SizeLabel[]).map((s) => ({ value: s, label: s }))} />
            <div className="flex items-center justify-center pb-2">
              <ArrowLeftRight className="h-5 w-5 text-slate-400" />
            </div>
            <Select label="To Brand" value={toBrand} onChange={(e) => setToBrand(e.target.value)} options={brands.map((b) => ({ value: b, label: b }))} />
          </div>
          <div className="mt-6 rounded-2xl bg-gradient-to-br from-primary-50 to-secondary-50 p-6 text-center dark:from-primary-500/10 dark:to-secondary-500/10">
            <p className="text-sm text-slate-500">Your size in {toBrand}</p>
            <p className="mt-1 font-display text-5xl font-extrabold text-gradient">{convertSize()}</p>
            <p className="mt-2 text-xs text-slate-400">
              {fromBrand} {fromSize} = {toBrand} {convertSize()}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
