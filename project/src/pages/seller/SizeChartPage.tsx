import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Ruler, Loader2, RefreshCw, ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Input';
import { generateDynamicSizeChart } from '@/services/aiService';
import { mockProducts } from '@/services/mockData';
import type { SizeMeasurement } from '@/types';

export default function SizeChartPage() {
  const [selectedId, setSelectedId] = useState(mockProducts[0].id);
  const [staticChart, setStaticChart] = useState<SizeMeasurement[]>(mockProducts[0].sizeChart);
  const [dynamicChart, setDynamicChart] = useState<SizeMeasurement[] | null>(null);
  const [loading, setLoading] = useState(false);

  const product = mockProducts.find((p) => p.id === selectedId)!;

  const handleGenerate = async () => {
    setLoading(true);
    setDynamicChart(null);
    const result = await generateDynamicSizeChart(product.sizeChart, product.passport);
    setDynamicChart(result);
    setLoading(false);
  };

  const handleProductChange = (id: string) => {
    setSelectedId(id);
    const p = mockProducts.find((p) => p.id === id)!;
    setStaticChart(p.sizeChart);
    setDynamicChart(null);
  };

  const measurements = ['chest', 'waist', 'hip', 'shoulder', 'length'] as const;

  return (
    <div>
      <PageHeader
        title="AI Size Chart"
        description="Generate intelligent, dynamic size charts powered by fabric analysis"
        action={
          <Button onClick={handleGenerate} loading={loading} disabled={loading}>
            <Sparkles className="h-4 w-4" />
            Generate Dynamic Chart
          </Button>
        }
      />

      {/* Product selector */}
      <Card className="mb-6">
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Select
              label="Select product"
              value={selectedId}
              onChange={(e) => handleProductChange(e.target.value)}
              options={mockProducts.map((p) => ({ value: p.id, label: p.name }))}
            />
          </div>
          <div className="flex gap-2">
            <Badge variant="secondary">{product.passport.fabric}</Badge>
            <Badge variant="warning">Stretch: {product.passport.stretchScore}%</Badge>
            <Badge variant={product.passport.shrinkageRisk === 'low' ? 'success' : product.passport.shrinkageRisk === 'medium' ? 'warning' : 'error'}>
              Shrinkage: {product.passport.shrinkageRisk}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Static chart */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ruler className="h-5 w-5 text-slate-400" />
                <CardTitle>Static Size Chart</CardTitle>
              </div>
              <Badge variant="neutral">Original</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="px-3 py-2 text-left font-semibold text-slate-500 dark:text-slate-400">Size</th>
                    {measurements.map((m) => (
                      <th key={m} className="px-3 py-2 text-right font-semibold capitalize text-slate-500 dark:text-slate-400">{m}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {staticChart.map((row) => (
                    <tr key={row.size} className="border-b border-slate-100 dark:border-slate-800/50">
                      <td className="px-3 py-2.5 font-bold text-slate-900 dark:text-white">{row.size}</td>
                      {measurements.map((m) => (
                        <td key={m} className="px-3 py-2.5 text-right tabular-nums text-slate-600 dark:text-slate-400">
                          {row[m] || '-'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Dynamic chart */}
        <Card className={dynamicChart ? 'border-primary-200 dark:border-primary-500/30' : ''}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-secondary-500 text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <CardTitle>Dynamic AI Chart</CardTitle>
              </div>
              {dynamicChart && <Badge variant="primary">AI Generated</Badge>}
            </div>
          </CardHeader>
          <CardContent>
            {loading && (
              <div className="flex flex-col items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
                <p className="mt-3 text-sm text-slate-500">Generating dynamic chart...</p>
              </div>
            )}

            {!loading && !dynamicChart && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Sparkles className="h-10 w-10 text-slate-300 dark:text-slate-700" />
                <p className="mt-3 max-w-xs text-sm text-slate-400">
                  Click "Generate Dynamic Chart" to create an AI-adjusted chart based on fabric stretch, shrinkage, and fit type.
                </p>
                <Button variant="secondary" className="mt-4" onClick={handleGenerate}>
                  <RefreshCw className="h-4 w-4" />
                  Generate
                </Button>
              </div>
            )}

            <AnimatePresence>
              {dynamicChart && !loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          <th className="px-3 py-2 text-left font-semibold text-slate-500 dark:text-slate-400">Size</th>
                          {measurements.map((m) => (
                            <th key={m} className="px-3 py-2 text-right font-semibold capitalize text-slate-500 dark:text-slate-400">{m}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {dynamicChart.map((row, i) => (
                          <motion.tr
                            key={row.size}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="border-b border-slate-100 dark:border-slate-800/50"
                          >
                            <td className="px-3 py-2.5 font-bold text-primary-600 dark:text-primary-400">{row.size}</td>
                            {measurements.map((m) => {
                              const original = staticChart[i]?.[m] || 0;
                              const adjusted = row[m] || 0;
                              const diff = adjusted - original;
                              return (
                                <td key={m} className="px-3 py-2.5 text-right tabular-nums">
                                  <span className="text-slate-900 dark:text-white">{adjusted}</span>
                                  {diff !== 0 && (
                                    <span className={`ml-1 text-xs ${diff > 0 ? 'text-success-500' : 'text-error-500'}`}>
                                      {diff > 0 ? '+' : ''}{diff}
                                    </span>
                                  )}
                                </td>
                              );
                            })}
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 rounded-xl bg-primary-50 p-3 dark:bg-primary-500/10">
                    <p className="text-xs font-semibold text-primary-700 dark:text-primary-300">AI Adjustments Applied</p>
                    <div className="mt-1.5 space-y-0.5 text-xs text-slate-600 dark:text-slate-400">
                      <p>Stretch factor: {product.passport.stretchScore}% — allows up to {(product.passport.stretchScore / 100 * 4).toFixed(1)}cm flex</p>
                      <p>Fit type: {product.passport.fitType} — {product.passport.fitType === 'oversized' ? '+4% room' : product.passport.fitType === 'slim' ? '-3% tighter' : 'standard'}</p>
                      <p>Shrinkage risk: {product.passport.shrinkageRisk} — {product.passport.shrinkageRisk === 'high' ? '+2% pre-shrink' : product.passport.shrinkageRisk === 'medium' ? '+1% pre-shrink' : 'no adjustment'}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>

      {/* Comparison arrow */}
      {dynamicChart && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400"
        >
          <span>Static</span>
          <ArrowRight className="h-4 w-4 text-primary-500" />
          <span className="font-semibold text-primary-600 dark:text-primary-400">Dynamic AI</span>
        </motion.div>
      )}
    </div>
  );
}
