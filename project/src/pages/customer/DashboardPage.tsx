import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Package,
  Heart,
  Dna,
  Sparkles,
  ArrowRight,
  TrendingDown,
  ShoppingBag,
  Ruler,
} from 'lucide-react';
import { PageHeader, StatCard } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ConfidenceMeter } from '@/components/ui/ConfidenceMeter';
import { mockProducts, mockOrders } from '@/services/mockData';
import { formatCurrency, formatDate, timeAgo } from '@/utils/format';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { wishlist } = useUIStore();
  const recentOrders = mockOrders.slice(0, 3);
  const recommended = mockProducts.slice(0, 3);

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.fullName?.split(' ')[0] ?? 'there'}`}
        description="Your personalized fit dashboard"
        action={
          <Link to="/customer/search">
            <Button>
              <Sparkles className="h-4 w-4" />
              Find Your Fit
            </Button>
          </Link>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Orders" value="5" icon={<Package className="h-5 w-5" />} />
        <StatCard label="Wishlist Items" value={String(wishlist.length || 3)} icon={<Heart className="h-5 w-5" />} />
        <StatCard label="Return Rate" value="20%" change="Lower than avg" trend="down" icon={<TrendingDown className="h-5 w-5" />} />
        <StatCard label="Fit DNA Score" value="92" change="Excellent" trend="up" icon={<Dna className="h-5 w-5" />} />
      </div>

      {/* AI recommendation banner */}
      <Card className="mt-6 overflow-hidden border-primary-200 dark:border-primary-500/30">
        <div className="relative grid gap-6 p-6 lg:grid-cols-2 lg:p-8">
          <div className="mesh-bg absolute inset-0 -z-10 opacity-30" />
          <div>
            <Badge variant="primary" className="mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              AI Recommendation
            </Badge>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Your measurements match 3 new arrivals
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Based on your Fit DNA profile (175cm, 72kg, chest 98cm), we found products with 94%+ fit confidence.
            </p>
            <Link to="/customer/search" className="mt-4 inline-block">
              <Button variant="secondary" size="sm">
                Browse matches
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="flex gap-3">
            {recommended.map((p) => (
              <Link key={p.id} to={`/customer/product/${p.id}`} className="flex-1">
                <div className="overflow-hidden rounded-xl">
                  <img src={p.imageUrl} alt={p.name} className="h-24 w-full object-cover transition-transform hover:scale-105" />
                </div>
                <p className="mt-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">{p.name}</p>
                <p className="text-xs text-primary-600 dark:text-primary-400">{formatCurrency(p.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Recent orders */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Orders</CardTitle>
              <Link to="/customer/orders" className="text-sm font-medium text-primary-600 dark:text-primary-400">View all</Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order, i) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
                >
                  <img src={order.productImage} alt={order.productName} className="h-12 w-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{order.productName}</p>
                    <p className="text-xs text-slate-500">Size {order.size} - {formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{formatCurrency(order.total)}</p>
                    <Badge variant={order.status === 'delivered' ? 'success' : order.status === 'returned' ? 'error' : 'warning'}>
                      {order.status}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Fit DNA summary */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Fit DNA Summary</CardTitle>
              <Link to="/customer/fit-dna" className="text-sm font-medium text-primary-600 dark:text-primary-400">View details</Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600 dark:bg-primary-500/10">
                  <Ruler className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Body Profile</p>
                  <p className="text-xs text-slate-500">175cm - 72kg - Chest 98cm - Waist 82cm</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary-100 text-secondary-600 dark:bg-secondary-500/10">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Preferred Fit</p>
                  <p className="text-xs text-slate-500">Regular - values comfort and mobility</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-100 text-accent-600 dark:bg-accent-500/10">
                  <Dna className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Brand Memory</p>
                  <p className="text-xs text-slate-500">Lumina M - Nike M - H&M M</p>
                </div>
              </div>
              <div className="pt-2">
                <p className="mb-1.5 text-xs font-medium text-slate-500">Recommendation Confidence</p>
                <ConfidenceMeter value={92} size="lg" label="" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
