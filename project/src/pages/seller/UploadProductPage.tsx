import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  PackagePlus,
  Sparkles,
  Shirt,
  Loader2,
  CheckCircle,
  AlertTriangle,
  Upload,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { analyzeGarment, predictReturnRisk } from '@/services/aiService';
import type { GarmentPassport, FitType } from '@/types';

const schema = z.object({
  name: z.string().min(2, 'Product name is required'),
  brand: z.string().min(1, 'Brand is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.string().refine((v) => !isNaN(+v) && +v > 0, 'Enter a valid price'),
  fabric: z.string().min(2, 'Fabric is required'),
  composition: z.string().min(2, 'Composition is required'),
  fitType: z.string().min(1, 'Fit type is required'),
  description: z.string().min(10, 'Add a description (min 10 chars)'),
});

type FormData = z.infer<typeof schema>;

const categories = [
  { value: 'T-Shirts', label: 'T-Shirts' },
  { value: 'Shirts', label: 'Shirts' },
  { value: 'Hoodies', label: 'Hoodies' },
  { value: 'Sweaters', label: 'Sweaters' },
  { value: 'Jeans', label: 'Jeans' },
  { value: 'Pants', label: 'Pants' },
  { value: 'Jackets', label: 'Jackets' },
  { value: 'Dresses', label: 'Dresses' },
];

const fitTypes: { value: FitType; label: string }[] = [
  { value: 'slim', label: 'Slim' },
  { value: 'regular', label: 'Regular' },
  { value: 'relaxed', label: 'Relaxed' },
  { value: 'oversized', label: 'Oversized' },
];

export default function UploadProductPage() {
  const [passport, setPassport] = useState<GarmentPassport | null>(null);
  const [riskResult, setRiskResult] = useState<{
    riskScore: number;
    riskLevel: string;
    factors: { factor: string; impact: string; severity: string }[];
    recommendations: string[];
  } | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [published, setPublished] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      brand: 'Lumina',
      category: 'T-Shirts',
      price: '49',
      fabric: '',
      composition: '',
      fitType: 'regular',
      description: '',
    },
  });

  const fitType = watch('fitType') as FitType;

  const onAnalyze = async () => {
    setAnalyzing(true);
    setPassport(null);
    setRiskResult(null);
    const fabric = watch('fabric');
    const composition = watch('composition');
    if (!fabric || !composition) {
      setAnalyzing(false);
      return;
    }
    const result = await analyzeGarment({ fabric, composition, fitType });
    setPassport(result);
    const risk = await predictReturnRisk({
      passport: result,
      price: +watch('price') || 49,
      category: watch('category'),
    });
    setRiskResult(risk);
    setAnalyzing(false);
  };

  const onPublish = () => {
    setPublished(true);
    setTimeout(() => setPublished(false), 3000);
  };

  return (
    <div>
      <PageHeader
        title="Upload Product"
        description="Add a product and let AI analyze the garment instantly"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Product Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onPublish)} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Product name" placeholder="AeroFlex Performance Tee" error={errors.name?.message} {...register('name')} />
                  <Input label="Brand" placeholder="Lumina" error={errors.brand?.message} {...register('brand')} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Select label="Category" options={categories} error={errors.category?.message} {...register('category')} />
                  <Input label="Price (USD)" type="number" placeholder="49" error={errors.price?.message} {...register('price')} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Fabric" placeholder="Recycled Polyester + Elastane" error={errors.fabric?.message} {...register('fabric')} />
                  <Input label="Composition" placeholder="88% Polyester, 12% Elastane" error={errors.composition?.message} {...register('composition')} />
                </div>
                <Select
                  label="Fit type"
                  options={fitTypes.map((f) => ({ value: f.value, label: f.label }))}
                  error={errors.fitType?.message}
                  {...register('fitType')}
                />
                <Textarea label="Description" placeholder="Describe the product..." error={errors.description?.message} {...register('description')} />

                {/* Image upload placeholder */}
                <div className="rounded-xl border-2 border-dashed border-slate-200 p-8 text-center dark:border-slate-800">
                  <Upload className="mx-auto h-8 w-8 text-slate-400" />
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    Drag and drop product images, or click to browse
                  </p>
                  <p className="mt-1 text-xs text-slate-400">PNG, JPG up to 10MB</p>
                </div>

                <div className="flex gap-3">
                  <Button type="button" variant="secondary" onClick={onAnalyze} loading={analyzing} disabled={analyzing}>
                    <Sparkles className="h-4 w-4" />
                    Analyze with AI
                  </Button>
                  <Button type="submit">
                    <PackagePlus className="h-4 w-4" />
                    Publish Product
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* AI Analysis sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-secondary-500 text-white">
                  <Shirt className="h-4 w-4" />
                </div>
                <CardTitle className="text-base">AI Garment Passport</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {analyzing && (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
                  <p className="mt-3 text-sm text-slate-500">Analyzing fabric & fit...</p>
                </div>
              )}

              {!analyzing && !passport && (
                <div className="py-12 text-center">
                  <Shirt className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-700" />
                  <p className="mt-3 text-sm text-slate-400">
                    Fill in the fabric details and click "Analyze with AI" to generate the garment passport.
                  </p>
                </div>
              )}

              <AnimatePresence>
                {passport && !analyzing && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Comfort Score</span>
                        <span className="font-bold text-slate-900 dark:text-white">{passport.comfortScore}/100</span>
                      </div>
                      <Progress value={passport.comfortScore} size="sm" className="mt-1" barClassName="bg-success-500" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Stretch Score</span>
                        <span className="font-bold text-slate-900 dark:text-white">{passport.stretchScore}/100</span>
                      </div>
                      <Progress value={passport.stretchScore} size="sm" className="mt-1" barClassName="bg-secondary-500" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Breathability</span>
                        <span className="font-bold text-slate-900 dark:text-white">{passport.breathability}/100</span>
                      </div>
                      <Progress value={passport.breathability} size="sm" className="mt-1" barClassName="bg-primary-500" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Durability</span>
                        <span className="font-bold text-slate-900 dark:text-white">{passport.durability}/100</span>
                      </div>
                      <Progress value={passport.durability} size="sm" className="mt-1" barClassName="bg-accent-500" />
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/50">
                      <span className="text-sm text-slate-500 dark:text-slate-400">Shrinkage Risk</span>
                      <Badge variant={passport.shrinkageRisk === 'low' ? 'success' : passport.shrinkageRisk === 'medium' ? 'warning' : 'error'}>
                        {passport.shrinkageRisk}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/50">
                      <span className="text-sm text-slate-500 dark:text-slate-400">Fit Type</span>
                      <span className="text-sm font-semibold capitalize text-slate-900 dark:text-white">{passport.fitType}</span>
                    </div>
                    <div className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/50">
                      <p className="text-xs text-slate-500 dark:text-slate-400">Wash Instructions</p>
                      <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">{passport.washInstructions}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>

          {/* Return risk */}
          {riskResult && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className={riskResult.riskLevel === 'low' ? 'border-success-200 dark:border-success-500/30' : riskResult.riskLevel === 'medium' ? 'border-warning-200 dark:border-warning-500/30' : 'border-error-200 dark:border-error-500/30'}>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    {riskResult.riskLevel === 'low' ? (
                      <CheckCircle className="h-5 w-5 text-success-500" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-warning-500" />
                    )}
                    <CardTitle className="text-base">Return Risk Prediction</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-display text-3xl font-bold text-slate-900 dark:text-white">
                      {riskResult.riskScore}%
                    </span>
                    <Badge variant={riskResult.riskLevel === 'low' ? 'success' : riskResult.riskLevel === 'medium' ? 'warning' : 'error'}>
                      {riskResult.riskLevel} risk
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    {riskResult.factors.map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <div className={`mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${f.severity === 'high' ? 'bg-error-500' : f.severity === 'medium' ? 'bg-warning-500' : 'bg-success-500'}`} />
                        <div>
                          <p className="font-medium text-slate-700 dark:text-slate-300">{f.factor}</p>
                          <p className="text-slate-500 dark:text-slate-400">{f.impact}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {riskResult.recommendations.length > 0 && (
                    <div className="mt-4 rounded-xl bg-primary-50 p-3 dark:bg-primary-500/10">
                      <p className="mb-1.5 text-xs font-semibold text-primary-700 dark:text-primary-300">Recommendations</p>
                      <ul className="space-y-1">
                        {riskResult.recommendations.map((r, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                            <span className="text-primary-500">-</span>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {published && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 rounded-xl border border-success-200 bg-success-50 p-3 dark:border-success-500/30 dark:bg-success-500/10"
            >
              <CheckCircle className="h-5 w-5 text-success-500" />
              <p className="text-sm font-medium text-success-700 dark:text-success-400">Product published successfully!</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
