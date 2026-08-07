import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Store, Package, DollarSign, TrendingDown, Star } from 'lucide-react';
import { PageHeader, StatCard } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { mockAdminAnalytics } from '@/services/mockData';
import { formatCurrency, formatNumber, formatPercent } from '@/utils/format';

interface SellerRow {
  id: string;
  name: string;
  email: string;
  products: number;
  revenue: number;
  returnRate: number;
  rating: number;
  status: 'active' | 'pending' | 'suspended';
}

const sellers: SellerRow[] = [
  { id: 's1', name: 'Lumina Apparel', email: 'seller@fitgen.ai', products: 6, revenue: 89760, returnRate: 9.2, rating: 4.7, status: 'active' },
  { id: 's2', name: 'Nova Brand', email: 'nova@brand.com', products: 24, revenue: 142000, returnRate: 7.8, rating: 4.8, status: 'active' },
  { id: 's3', name: 'Apex Apparel', email: 'apex@brand.com', products: 18, revenue: 98000, returnRate: 12.4, rating: 4.5, status: 'active' },
  { id: 's4', name: 'Vertex Co.', email: 'vertex@co.com', products: 9, revenue: 42000, returnRate: 15.1, rating: 4.2, status: 'pending' },
  { id: 's5', name: 'Drift Studio', email: 'drift@studio.com', products: 31, revenue: 187000, returnRate: 6.5, rating: 4.9, status: 'active' },
  { id: 's6', name: 'Mono Lab', email: 'mono@lab.com', products: 4, revenue: 12000, returnRate: 22.3, rating: 3.8, status: 'suspended' },
];

const statusVariant = { active: 'success' as const, pending: 'warning' as const, suspended: 'error' as const };

export default function SellersPage() {
  const [search, setSearch] = useState('');
  const filtered = sellers.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <PageHeader title="Sellers" description={`${formatNumber(mockAdminAnalytics.totalSellers)} sellers on the platform`} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Sellers" value={formatNumber(mockAdminAnalytics.totalSellers)} icon={<Store className="h-5 w-5" />} />
        <StatCard label="Active" value="128" icon={<Store className="h-5 w-5" />} />
        <StatCard label="Pending" value="8" icon={<Package className="h-5 w-5" />} />
        <StatCard label="Avg Return Rate" value={formatPercent(mockAdminAnalytics.platformReturns)} change="-2.1%" trend="down" icon={<TrendingDown className="h-5 w-5" />} />
      </div>

      <Card className="mb-6">
        <CardContent>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <Input placeholder="Search sellers..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.map((s, i) => (
          <motion.div key={s.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="card-hover">
              <CardContent>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-secondary-500 text-lg font-bold text-white">
                      {s.name[0]}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">{s.name}</h3>
                      <p className="text-xs text-slate-500">{s.email}</p>
                    </div>
                  </div>
                  <Badge variant={statusVariant[s.status]} className="capitalize">{s.status}</Badge>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-slate-400">Products</p>
                    <p className="flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-white">
                      <Package className="h-3.5 w-3.5 text-slate-400" />
                      {s.products}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Revenue</p>
                    <p className="flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-white">
                      <DollarSign className="h-3.5 w-3.5 text-success-500" />
                      {formatCurrency(s.revenue)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Return Rate</p>
                    <p className="flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-white">
                      <TrendingDown className="h-3.5 w-3.5 text-error-500" />
                      {formatPercent(s.returnRate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Rating</p>
                    <p className="flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-white">
                      <Star className="h-3.5 w-3.5 fill-accent-400 text-accent-400" />
                      {s.rating}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <Button size="sm" variant="secondary">View Store</Button>
                  {s.status === 'pending' && <Button size="sm">Approve</Button>}
                  {s.status === 'active' && <Button size="sm" variant="ghost">Suspend</Button>}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
