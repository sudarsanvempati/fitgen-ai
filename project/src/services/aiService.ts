import type {
  BodyProfile,
  RecommendationResult,
  SizeMeasurement,
  SizeLabel,
  GarmentPassport,
  FitDNA,
  Product,
} from '@/types';

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, v));
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Core size recommendation engine.
 * Compares body measurements against a size chart, factors in fabric stretch
 * and fit type, and returns a confidence-scored recommendation.
 */
export async function recommendSize(
  body: BodyProfile,
  sizeChart: SizeMeasurement[],
  passport: GarmentPassport
): Promise<RecommendationResult> {
  await delay(900);

  const stretchFactor = passport.stretchScore / 100; // 0..1
  const fitMultiplier =
    passport.fitType === 'oversized'
      ? 1.04
      : passport.fitType === 'relaxed'
        ? 1.02
        : passport.fitType === 'slim'
          ? 0.98
          : 1.0;

  const scores = sizeChart.map((row) => {
    const targetChest = body.chest * fitMultiplier;
    const targetWaist = body.waist * fitMultiplier;
    // Allow stretch to absorb up to 4cm of tightness
    const chestDiff = Math.abs(row.chest - targetChest) - stretchFactor * 4;
    const waistDiff = Math.abs(row.waist - targetWaist) - stretchFactor * 4;
    const chestScore = clamp(100 - chestDiff * 4);
    const waistScore = clamp(100 - waistDiff * 4);
    return { size: row.size, match: (chestScore + waistScore) / 2 };
  });

  scores.sort((a, b) => b.match - a.match);
  const best = scores[0];
  const second = scores[1];
  const confidence = clamp(best.match);

  const reasons: string[] = [];
  if (confidence > 90) {
    reasons.push('Your chest and waist measurements align closely with this size.');
  } else {
    reasons.push('This size provides the closest match to your measurements.');
  }
  if (stretchFactor > 0.7) {
    reasons.push(
      `The ${passport.fabric.toLowerCase()} has ${passport.stretchScore}% stretch, allowing comfortable flex.`
    );
  }
  if (passport.fitType === 'oversized') {
    reasons.push('This garment is designed with an oversized silhouette — consider your usual size.');
  } else if (passport.fitType === 'slim') {
    reasons.push('Slim fit runs closer to the body; size up if you prefer room.');
  }
  reasons.push(
    `Fabric comfort score of ${passport.comfortScore}/100 supports all-day wear.`
  );

  const stretchPrediction = Math.round(stretchFactor * 5 * 10) / 10;

  return {
    recommendedSize: best.size,
    confidence: Math.round(confidence),
    reasons,
    stretchPrediction,
    fitType: passport.fitType,
    alternatives: scores.slice(0, 4).map((s) => ({
      size: s.size,
      match: Math.round(s.match),
    })),
  };
}

/**
 * Generates a dynamic size chart from base measurements, fabric properties,
 * and a fit-type modifier. Returns adjusted measurements per size.
 */
export async function generateDynamicSizeChart(
  baseChart: SizeMeasurement[],
  passport: GarmentPassport
): Promise<SizeMeasurement[]> {
  await delay(700);
  const stretchFactor = passport.stretchScore / 100;
  const shrinkageAdjust =
    passport.shrinkageRisk === 'high'
      ? 1.02
      : passport.shrinkageRisk === 'medium'
        ? 1.01
        : 1.0;
  const fitAdjust =
    passport.fitType === 'oversized'
      ? 1.04
      : passport.fitType === 'relaxed'
        ? 1.02
        : passport.fitType === 'slim'
          ? 0.97
          : 1.0;

  return baseChart.map((row) => ({
    ...row,
    chest: Math.round(row.chest * fitAdjust * shrinkageAdjust),
    waist: Math.round(row.waist * fitAdjust * shrinkageAdjust),
    hip: Math.round(row.hip * fitAdjust * shrinkageAdjust),
    shoulder: Math.round(row.shoulder * fitAdjust * shrinkageAdjust),
    length: Math.round(row.length * shrinkageAdjust),
  }));
}

/**
 * Analyzes a garment and produces an AI Digital Garment Passport.
 */
export async function analyzeGarment(input: {
  fabric: string;
  composition: string;
  fitType: GarmentPassport['fitType'];
}): Promise<GarmentPassport> {
  await delay(1200);

  const hasStretch = /elastane|spandex|stretch|lycra/i.test(input.composition);
  const isNatural = /cotton|linen|wool|merino|silk/i.test(input.composition);
  const isSynthetic = /polyester|nylon|acrylic/i.test(input.composition);

  const stretchScore = hasStretch ? 70 + Math.floor(Math.random() * 25) : 10 + Math.floor(Math.random() * 20);
  const breathability = isNatural ? 80 + Math.floor(Math.random() * 18) : 50 + Math.floor(Math.random() * 30);
  const comfortScore = isNatural ? 85 + Math.floor(Math.random() * 12) : 70 + Math.floor(Math.random() * 20);
  const durability = isSynthetic ? 85 + Math.floor(Math.random() * 12) : 70 + Math.floor(Math.random() * 20);
  const shrinkageRisk: GarmentPassport['shrinkageRisk'] = isNatural
    ? Math.random() > 0.5
      ? 'medium'
      : 'high'
    : 'low';

  const returnRisk = clamp(
    Math.round(
      (100 - comfortScore) * 0.3 +
        (passport_fitRisk(input.fitType)) * 0.4 +
        (shrinkageRisk === 'high' ? 12 : shrinkageRisk === 'medium' ? 6 : 2)
    )
  );

  return {
    fabric: input.fabric,
    composition: input.composition,
    comfortScore,
    stretchScore,
    shrinkageRisk,
    fitType: input.fitType,
    washInstructions: isNatural
      ? 'Machine wash cold, hang dry'
      : 'Machine wash cold, tumble dry low',
    returnRisk,
    breathability,
    durability,
  };
}

function passport_fitRisk(fit: GarmentPassport['fitType']): number {
  if (fit === 'slim') return 18;
  if (fit === 'oversized') return 8;
  if (fit === 'relaxed') return 10;
  return 12;
}

/**
 * Builds a Fit DNA profile from a customer's body measurements,
 * past purchases, and preferences.
 */
export async function generateFitDNA(
  body: BodyProfile,
  orders: { productName: string; size: SizeLabel; status: string }[],
  preferredFit: FitDNA['preferredFit']
): Promise<FitDNA> {
  await delay(800);

  const brandMemory: FitDNA['brandMemory'] = orders.slice(0, 5).map((o) => ({
    brand: 'Lumina',
    size: o.size,
    fit: o.status === 'returned' ? 'tight' : 'good',
  }));

  const returnRate =
    orders.length > 0
      ? (orders.filter((o) => o.status === 'returned').length / orders.length) * 100
      : 0;

  return {
    bodyProfile: body,
    preferredFit,
    brandMemory,
    shoppingPattern: {
      preferredCategories: ['T-Shirts', 'Hoodies', 'Pants'],
      avgOrderValue: 128,
      returnRate: Math.round(returnRate),
    },
  };
}

/**
 * Predicts return risk for a product before publishing.
 */
export async function predictReturnRisk(
  product: Pick<Product, 'passport' | 'price' | 'category'>
): Promise<{
  riskScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  factors: { factor: string; impact: string; severity: 'low' | 'medium' | 'high' }[];
  recommendations: string[];
}> {
  await delay(1000);

  const factors: { factor: string; impact: string; severity: 'low' | 'medium' | 'high' }[] = [];
  let risk = product.passport.returnRisk;

  if (product.passport.shrinkageRisk === 'high') {
    factors.push({
      factor: 'High shrinkage risk',
      impact: 'Garment may shrink after wash, leading to fit complaints',
      severity: 'high',
    });
    risk += 8;
  } else if (product.passport.shrinkageRisk === 'medium') {
    factors.push({
      factor: 'Moderate shrinkage risk',
      impact: 'Minor shrinkage possible — include care guidance',
      severity: 'medium',
    });
    risk += 3;
  }

  if (product.passport.stretchScore < 30) {
    factors.push({
      factor: 'Low stretch fabric',
      impact: 'Rigid fabric tolerates less measurement variance',
      severity: 'medium',
    });
    risk += 6;
  }

  if (product.passport.fitType === 'slim') {
    factors.push({
      factor: 'Slim fit profile',
      impact: 'Slim fits have a narrower acceptable range',
      severity: 'medium',
    });
    risk += 5;
  }

  if (product.price > 100) {
    factors.push({
      factor: 'Premium price point',
      impact: 'Higher expectations increase return sensitivity',
      severity: 'low',
    });
    risk += 3;
  }

  factors.push({
    factor: 'Base fabric assessment',
    impact: `${product.passport.comfortScore}/100 comfort score`,
    severity: 'low',
  });

  const riskScore = clamp(Math.round(risk));
  const riskLevel = riskScore < 15 ? 'low' : riskScore < 30 ? 'medium' : 'high';

  const recommendations: string[] = [];
  if (product.passport.shrinkageRisk !== 'low') {
    recommendations.push('Add prominent wash-care labels to reduce shrinkage-related returns.');
  }
  if (product.passport.stretchScore < 40) {
    recommendations.push('Consider adding 1-2% elastane to improve fit tolerance.');
  }
  if (product.passport.fitType === 'slim') {
    recommendations.push('Provide a "size up for relaxed fit" note on the product page.');
  }
  recommendations.push('Enable the AI Live Fit Assistant to guide customers pre-purchase.');

  return { riskScore, riskLevel, factors, recommendations };
}

/**
 * AI Seller Copilot — answers natural-language questions about returns
 * and performance using the seller's analytics data.
 */
export async function sellerCopilotQuery(
  question: string,
  analytics: {
    returnRate: number;
    topProducts: { name: string; sales: number; returns: number }[];
    returnReasons: { reason: string; count: number }[];
    revenueTrend: { month: string; revenue: number; returns: number }[];
  }
): Promise<string> {
  await delay(800);

  const q = question.toLowerCase();
  const topReturnProduct = [...analytics.topProducts].sort(
    (a, b) => b.returns / b.sales - a.returns / a.sales
  )[0];
  const topReason = [...analytics.returnReasons].sort((a, b) => b.count - a.count)[0];
  const lastMonth = analytics.revenueTrend[analytics.revenueTrend.length - 1];
  const prevMonth = analytics.revenueTrend[analytics.revenueTrend.length - 2];
  const revenueDelta = lastMonth
    ? ((lastMonth.revenue - (prevMonth?.revenue ?? lastMonth.revenue)) /
        (prevMonth?.revenue ?? lastMonth.revenue)) *
      100
    : 0;

  if (q.includes('return') && q.includes('increas')) {
    return `Your overall return rate is ${analytics.returnRate}%. The product driving the most returns is "${topReturnProduct?.name}" with a ${(topReturnProduct ? (topReturnProduct.returns / topReturnProduct.sales) * 100 : 0).toFixed(1)}% return rate. The top reason is "${topReason?.reason}" (${topReason?.count} cases). I recommend reviewing the size chart for that product and enabling the AI Live Fit Assistant to guide customers before purchase.`;
  }
  if (q.includes('return')) {
    return `Your return rate is ${analytics.returnRate}%. The most common return reason is "${topReason?.reason}" with ${topReason?.count} occurrences. Focus on improving size guidance for "${topReturnProduct?.name}" which has the highest return ratio.`;
  }
  if (q.includes('revenue') || q.includes('sales')) {
    return `Revenue is trending ${revenueDelta >= 0 ? 'up' : 'down'} ${Math.abs(revenueDelta).toFixed(1)}% month-over-month. Last month you earned $${lastMonth?.revenue.toLocaleString()}. Your top seller is "${analytics.topProducts[0]?.name}" with ${analytics.topProducts[0]?.sales} units sold.`;
  }
  if (q.includes('best') || q.includes('top')) {
    return `Your best-performing product is "${analytics.topProducts[0]?.name}" with ${analytics.topProducts[0]?.sales} sales and only ${analytics.topProducts[0]?.returns} returns — a ${(analytics.topProducts[0] ? (analytics.topProducts[0].returns / analytics.topProducts[0].sales) * 100 : 0).toFixed(1)}% return rate. Consider promoting it on the storefront.`;
  }
  if (q.includes('improve') || q.includes('reduce')) {
    return `To reduce returns, focus on: 1) Adding dynamic AI size charts to high-return products, 2) Highlighting fabric stretch and shrinkage info on product pages, 3) Enabling the AI Live Fit Assistant for personalized pre-purchase guidance. Target product: "${topReturnProduct?.name}".`;
  }
  return `I analyzed your store data. Current return rate: ${analytics.returnRate}%. Top return reason: "${topReason?.reason}". Best seller: "${analytics.topProducts[0]?.name}". Ask me about returns, revenue, or specific products for deeper insights.`;
}
