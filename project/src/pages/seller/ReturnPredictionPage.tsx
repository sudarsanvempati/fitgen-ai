import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingDown, Sparkles, Loader2, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Input';
import { predictReturnRisk } from '@/services/aiService';
import { mockProducts } from '@/services/mockData';

export default function ReturnPredictionPage() {
  const [selectedId, setSelectedId] = useState(mockProducts[0].id);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Awaited<ReturnType<typeof predictReturnRisk>> | null>(null);

  const product = mockProducts.find((p) => p.id === selectedId)!;

  const handlePredict = async () => {
    setLoading(true);
    setResult(null);
    const r = await predictReturnRisk({
      passport: product.passport,
      price: product.price,
      category: product.category,
    });
    setResult(r);
    setLoading(false);
  };

  return (
    <div>
      <PageHeader
        title="Return Risk Predictor"
        description="Predict return probability before publishing a product"
        action={
          <Button onClick={handlePredict} loading={loading} disabled={loading}>
            <Sparkles className="h-4 w-4" />
            Predict Return Risk
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Product selector */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Select Product</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select
                label="Product"
                value={selectedId}
                onChange={(e) => {
                  setSelectedId(e.target.value);
                  setResult(null);
                }}
                options={mockProducts.map((p) => ({ value: p.id, label: p.name }))}
              />
              <div className="overflow-hidden rounded-xl">
                <img src={product.imageUrl} alt={product.name} className="h-40 w-full object-cover" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{product.name}</p>
                <p className="text-xs text-slate-400">{product.category} - ${product.price}</p>
              </div>
              <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Fabric</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{product.passport.fabric}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Fit Type</span>
                  <span className="font-medium capitalize text-slate-700 dark:text-slate-300">{product.passport.fitType}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Stretch</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{product.passport.stretchScore}%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Shrinkage</span>
                  <Badge variant={product.passport.shrinkageRisk === 'low' ? 'success' : product.passport.shrinkageRisk === 'medium' ? 'warning' : 'error'}>
                    {product.passport.shrinkageRisk}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Prediction result */}
        <div className="lg:col-span-2">
          {loading && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-20">
                <Loader2 className="h-10 w-10 animate-spin text-primary-500" />
                <p className="mt-4 text-sm text-slate-500">Analyzing product for return risk...</p>
              </CardContent>
            </Card>
          )}

          {!loading && !result && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-20 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                  <TrendingDown className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">No prediction yet</h3>
                <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                  Select a product and click "Predict Return Risk" to analyze its likelihood of being returned before publishing.
                </p>
              </CardContent>
            </Card>
          )}

          <AnimatePresence>
            {result && !loading && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                {/* Risk score */}
                <Card className={result.riskLevel === 'low' ? 'border-success-200 dark:border-success-500/30' : result.riskLevel === 'medium' ? 'border-warning-200 dark:border-warning-500/30' : 'border-error-200 dark:border-error-500/30'}>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {result.riskLevel === 'low' ? (
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success-100 text-success-600 dark:bg-success-500/10">
                            <ShieldCheck className="h-6 w-6" />
                          </div>
                        ) : result.riskLevel === 'medium' ? (
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning-100 text-warning-600 dark:bg-warning-500/10">
                            <AlertTriangle className="h-6 w-6" />
                          </div>
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-error-100 text-error-600 dark:bg-error-500/10">
                            <TrendingDown className="h-6 w-6" />
                          </div>
                        )}
                        <div>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Predicted Return Risk</p>
                          <p className="font-display text-3xl font-bold text-slate-900 dark:text-white">{result.riskScore}%</p>
                        </div>
                      </div>
                      <Badge variant={result.riskLevel === 'low' ? 'success' : result.riskLevel === 'medium' ? 'warning' : 'error'}>
                        {result.riskLevel} risk
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Risk factors */}
                <Card>
                  <CardHeader>
                    <CardTitle>Risk Factors</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {result.factors.map((f, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-start gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
                        >
                          <div className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full ${
                            f.severity === 'high'
                              ? 'bg-error-100 text-error-600 dark:bg-error-500/10'
                              : f.severity === 'medium'
                                ? 'bg-warning-100 text-warning-600 dark:bg-warning-500/10'
                                : 'bg-success-100 text-success-600 dark:bg-success-500/10'
                          }`}>
                            {f.severity === 'high' ? <AlertTriangle className="h-3.5 w-3.5" /> : f.severity === 'medium' ? <AlertTriangle className="h-3.5 w-3.5" /> : <CheckCircle className="h-3.5 w-3.5" />}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{f.factor}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{f.impact}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recommendations */}
                {result.recommendations.length > 0 && (
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-primary-500" />
                        <CardTitle>AI Recommendations</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {result.recommendations.map((r, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-start gap-2 rounded-xl bg-primary-50 p-3 dark:bg-primary-500/10"
                          >
                            <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-500" />
                            <span className="text-sm text-slate-700 dark:text-slate-300">{r}</span>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
