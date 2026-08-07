import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Star,
  Ruler,
  Sparkles,
  Shirt,
  Zap,
  Loader2,
  ArrowLeft,
  ShoppingBag,
  Check,
  TrendingDown,
  Wind,
  Shield,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { ConfidenceMeter } from '@/components/ui/ConfidenceMeter';
import { Progress } from '@/components/ui/Progress';
import { recommendSize } from '@/services/aiService';
import { mockProducts, mockReviews } from '@/services/mockData';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency } from '@/utils/format';
import { cn } from '@/utils/cn';
import type { BodyProfile, RecommendationResult } from '@/types';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = mockProducts.find((p) => p.id === id) || mockProducts[0];
  const { wishlist, toggleWishlist } = useUIStore();
  const { bodyProfile, updateBodyProfile } = useAuthStore();

  const [body, setBody] = useState<BodyProfile>(
    bodyProfile || { height: 175, weight: 72, chest: 98, waist: 82, hip: 100, inseam: 80, shoulder: 44 }
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecommendationResult | null>(null);

  const reviews = mockReviews.filter((r) => r.productId === product.id);
  const inWishlist = wishlist.includes(product.id);

  const handleRecommend = async () => {
    setLoading(true);
    setResult(null);
    updateBodyProfile(body);
    const res = await recommendSize(body, product.sizeChart, product.passport);
    setResult(res);
    setLoading(false);
  };

  const handleAddToWishlist = () => {
    toggleWishlist(product.id);
  };

  const passport = product.passport;

  return (
    <div>
      <PageHeader
        title={product.name}
        description={`${product.brand} - ${product.category}`}
        action={
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Product image */}
        <div>
          <Card className="overflow-hidden">
            <div className="relative h-[500px]">
              <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
              <div className="absolute left-3 top-3 flex gap-2">
                <Badge variant="primary">{passport.fitType}</Badge>
                <Badge variant="success">{passport.returnRisk}% return risk</Badge>
              </div>
            </div>
          </Card>
        </div>

        {/* Product info + AI recommendation */}
        <div className="space-y-6">
          {/* Basic info */}
          <Card>
            <CardContent>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-400">{product.brand}</p>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">{product.name}</h2>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={cn('h-4 w-4', i < Math.floor(product.rating) ? 'fill-accent-400 text-accent-400' : 'text-slate-300 dark:text-slate-700')} />
                      ))}
                    </div>
                    <span className="text-sm text-slate-500">{product.rating} ({product.reviewCount} reviews)</span>
                  </div>
                </div>
                <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">{formatCurrency(product.price)}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{product.description}</p>
              <div className="mt-4 flex gap-2">
                <Button onClick={handleRecommend} loading={loading} disabled={loading}>
                  <Sparkles className="h-4 w-4" />
                  Get AI Size Recommendation
                </Button>
                <Button variant="secondary" onClick={handleAddToWishlist}>
                  <Heart className={cn('h-4 w-4', inWishlist && 'fill-error-500 text-error-500')} />
                  {inWishlist ? 'Saved' : 'Save'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* AI Live Fit Assistant */}
          <Card className="border-primary-200 dark:border-primary-500/30">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-secondary-500 text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <CardTitle>AI Live Fit Assistant</CardTitle>
                <Badge variant="success" className="ml-auto">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success-500" />
                  Live
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Input label="Height (cm)" type="number" value={body.height} onChange={(e) => setBody({ ...body, height: +e.target.value })} />
                <Input label="Weight (kg)" type="number" value={body.weight} onChange={(e) => setBody({ ...body, weight: +e.target.value })} />
                <Input label="Chest (cm)" type="number" value={body.chest} onChange={(e) => setBody({ ...body, chest: +e.target.value })} />
                <Input label="Waist (cm)" type="number" value={body.waist} onChange={(e) => setBody({ ...body, waist: +e.target.value })} />
              </div>

              {loading && (
                <div className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-slate-50 py-8 dark:bg-slate-800/50">
                  <Loader2 className="h-5 w-5 animate-spin text-primary-500" />
                  <span className="text-sm text-slate-500">Analyzing your measurements...</span>
                </div>
              )}

              <AnimatePresence>
                {result && !loading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 space-y-4 rounded-2xl border border-primary-200 bg-primary-50/50 p-5 dark:border-primary-500/20 dark:bg-primary-500/5"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-slate-500">Recommended Size</p>
                        <p className="font-display text-4xl font-extrabold text-slate-900 dark:text-white">{result.recommendedSize}</p>
                      </div>
                      <div className="text-right">
                        <ConfidenceMeter value={result.confidence} size="lg" label="confidence" />
                      </div>
                    </div>

                    {/* Reasons */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Why this size?</p>
                      {result.reasons.map((reason, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                          <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary-500" />
                          <span>{reason}</span>
                        </div>
                      ))}
                    </div>

                    {/* Stretch prediction */}
                    <div className="flex items-center justify-between rounded-xl bg-white/60 px-3 py-2 dark:bg-slate-900/40">
                      <span className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                        <Zap className="h-3.5 w-3.5 text-accent-500" />
                        Stretch prediction: +{result.stretchPrediction}cm
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                        <Ruler className="h-3.5 w-3.5 text-primary-500" />
                        Fit: {result.fitType}
                      </span>
                    </div>

                    {/* Alternatives */}
                    <div>
                      <p className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">Other sizes</p>
                      <div className="flex gap-2">
                        {result.alternatives.map((alt) => (
                          <div
                            key={alt.size}
                            className={cn(
                              'flex flex-col items-center rounded-lg border px-3 py-2',
                              alt.size === result.recommendedSize
                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
                                : 'border-slate-200 dark:border-slate-700'
                            )}
                          >
                            <span className="text-sm font-bold text-slate-900 dark:text-white">{alt.size}</span>
                            <span className="text-2xs text-slate-500">{alt.match}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full">
                      <ShoppingBag className="h-4 w-4" />
                      Add Size {result.recommendedSize} to Cart
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Digital Garment Passport */}
      <Card className="mt-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-400 to-accent-600 text-white">
              <Shirt className="h-4 w-4" />
            </div>
            <CardTitle>AI Digital Garment Passport</CardTitle>
            <Badge variant="warning" className="ml-auto">AI Analyzed</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-1 flex items-center gap-2 text-sm text-slate-500">
                <Sparkles className="h-4 w-4 text-primary-500" /> Comfort Score
              </div>
              <Progress value={passport.comfortScore} showLabel barClassName="bg-success-500" />
            </div>
            <div>
              <div className="mb-1 flex items-center gap-2 text-sm text-slate-500">
                <Zap className="h-4 w-4 text-accent-500" /> Stretch Score
              </div>
              <Progress value={passport.stretchScore} showLabel barClassName="bg-accent-500" />
            </div>
            <div>
              <div className="mb-1 flex items-center gap-2 text-sm text-slate-500">
                <Wind className="h-4 w-4 text-secondary-500" /> Breathability
              </div>
              <Progress value={passport.breathability} showLabel barClassName="bg-secondary-500" />
            </div>
            <div>
              <div className="mb-1 flex items-center gap-2 text-sm text-slate-500">
                <Shield className="h-4 w-4 text-primary-500" /> Durability
              </div>
              <Progress value={passport.durability} showLabel barClassName="bg-primary-500" />
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Fabric</p>
              <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">{passport.fabric}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Composition</p>
              <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">{passport.composition}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Shrinkage Risk</p>
              <div className="mt-0.5">
                <Badge variant={passport.shrinkageRisk === 'low' ? 'success' : passport.shrinkageRisk === 'medium' ? 'warning' : 'error'}>
                  {passport.shrinkageRisk}
                </Badge>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Fit Type</p>
              <p className="mt-0.5 text-sm font-medium capitalize text-slate-900 dark:text-white">{passport.fitType}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Wash Instructions</p>
              <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">{passport.washInstructions}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">Return Risk</p>
              <div className="mt-0.5 flex items-center gap-1.5">
                <TrendingDown className="h-4 w-4 text-error-500" />
                <span className="text-sm font-bold text-slate-900 dark:text-white">{passport.returnRisk}%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Size chart */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Size Chart</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className="px-4 py-2 text-left font-semibold text-slate-500">Size</th>
                  <th className="px-4 py-2 text-right font-semibold text-slate-500">Chest</th>
                  <th className="px-4 py-2 text-right font-semibold text-slate-500">Waist</th>
                  <th className="px-4 py-2 text-right font-semibold text-slate-500">Hip</th>
                  <th className="px-4 py-2 text-right font-semibold text-slate-500">Shoulder</th>
                  <th className="px-4 py-2 text-right font-semibold text-slate-500">Length</th>
                </tr>
              </thead>
              <tbody>
                {product.sizeChart.map((row) => (
                  <tr key={row.size} className={cn('border-b border-slate-100 dark:border-slate-800/50', result?.recommendedSize === row.size && 'bg-primary-50 dark:bg-primary-500/10')}>
                    <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-white">{row.size}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-600 dark:text-slate-400">{row.chest || '-'}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-600 dark:text-slate-400">{row.waist || '-'}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-600 dark:text-slate-400">{row.hip || '-'}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-600 dark:text-slate-400">{row.shoulder || '-'}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-600 dark:text-slate-400">{row.length || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Reviews */}
      {reviews.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Customer Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 text-xs font-bold text-white">
                        {review.userName[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{review.userName}</p>
                        <p className="text-xs text-slate-400">Size {review.sizeBought} - {review.fitFeedback === 'true' ? 'True to size' : review.fitFeedback === 'small' ? 'Runs small' : 'Runs large'}</p>
                      </div>
                    </div>
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={cn('h-3.5 w-3.5', i < review.rating ? 'fill-accent-400 text-accent-400' : 'text-slate-300 dark:text-slate-700')} />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{review.comment}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
