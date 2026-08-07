export type UserRole = 'admin' | 'seller' | 'customer';

export type SizeLabel = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';

export type FitType = 'slim' | 'regular' | 'relaxed' | 'oversized';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
}

export interface BodyProfile {
  height: number; // cm
  weight: number; // kg
  chest: number; // cm
  waist: number; // cm
  hip?: number; // cm
  inseam?: number; // cm
  shoulder?: number; // cm
}

export interface SizeMeasurement {
  size: SizeLabel;
  chest: number;
  waist: number;
  hip: number;
  shoulder: number;
  length: number;
}

export interface GarmentPassport {
  fabric: string;
  composition: string;
  comfortScore: number; // 0-100
  stretchScore: number; // 0-100
  shrinkageRisk: 'low' | 'medium' | 'high';
  fitType: FitType;
  washInstructions: string;
  returnRisk: number; // 0-100
  breathability: number; // 0-100
  durability: number; // 0-100
}

export interface Product {
  id: string;
  sellerId: string;
  sellerName: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  currency: string;
  imageUrl: string;
  description: string;
  sizes: SizeLabel[];
  sizeChart: SizeMeasurement[];
  passport: GarmentPassport;
  inventory: number;
  rating: number;
  reviewCount: number;
  createdAt: string;
  status: 'draft' | 'published' | 'archived';
}

export interface RecommendationResult {
  recommendedSize: SizeLabel;
  confidence: number; // 0-100
  reasons: string[];
  stretchPrediction: number; // cm
  fitType: FitType;
  alternatives: { size: SizeLabel; match: number }[];
}

export interface FitDNA {
  bodyProfile: BodyProfile;
  preferredFit: FitType;
  brandMemory: { brand: string; size: SizeLabel; fit: 'good' | 'loose' | 'tight' }[];
  shoppingPattern: {
    preferredCategories: string[];
    avgOrderValue: number;
    returnRate: number;
  };
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  size: SizeLabel;
  quantity: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'returned';
  createdAt: string;
}

export interface WishlistItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  addedAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  sizeBought: SizeLabel;
  fitFeedback: 'small' | 'true' | 'large';
  createdAt: string;
}

export interface ReturnRecord {
  id: string;
  orderId: string;
  productName: string;
  reason: string;
  size: SizeLabel;
  createdAt: string;
}

export interface SellerAnalytics {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  returnRate: number;
  avgConfidence: number;
  topProducts: { name: string; sales: number; returns: number }[];
  returnReasons: { reason: string; count: number }[];
  revenueTrend: { month: string; revenue: number; returns: number }[];
}

export interface AdminAnalytics {
  totalUsers: number;
  totalSellers: number;
  totalCustomers: number;
  totalProducts: number;
  totalRevenue: number;
  platformReturns: number;
  aiAccuracy: number;
  userGrowth: { month: string; users: number }[];
  revenueByRole: { role: string; revenue: number }[];
}
