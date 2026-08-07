import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, AlertCircle } from 'lucide-react';
import { PageHeader, StatCard } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { mockProducts, mockAdminAnalytics } from '@/services/mockData';
import { formatCurrency, formatNumber } from '@/utils/format';

const filters = ['all', 'published', 'draft', 'archived'] as const;

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<typeof filters[number]>('all');

  const filtered = mockProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || p.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <PageHeader title="Products" description={`${formatNumber(mockAdminAnalytics.totalProducts)} products on the platform`} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Products" value={formatNumber(mockAdminAnalytics.totalProducts)} icon={<Package className="h-5 w-5" />} />
        <StatCard label="Published" value="2,840" icon={<Package className="h-5 w-5" />} />
        <StatCard label="Drafts" value="180" icon={<Package className="h-5 w-5" />} />
        <StatCard label="High Return Risk" value="42" icon={<AlertCircle className="h-5 w-5" />} />
      </div>

      <Card className="mb-6">
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <Input placeholder="Search products..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-lg px-3 py-2 text-sm font-medium capitalize transition-all ${
                  filter === f ? 'bg-primary-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState icon={<Package className="h-8 w-8" />} title="No products found" description="Try adjusting your search or filters." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className="card-hover overflow-hidden">
                <div className="relative h-40 overflow-hidden">
                  <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
                  <div className="absolute right-2 top-2">
                    <Badge variant={p.status === 'published' ? 'success' : p.status === 'draft' ? 'warning' : 'error'} className="capitalize">
                      {p.status}
                    </Badge>
                  </div>
                </div>
                <CardContent>
                  <p className="text-xs text-slate-400">{p.brand} - {p.category}</p>
                  <h3 className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{p.name}</h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-display text-base font-bold text-slate-900 dark:text-white">{formatCurrency(p.price)}</span>
                    <span className="text-xs text-slate-500">{p.inventory} in stock</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <Badge variant={p.passport.returnRisk < 15 ? 'success' : p.passport.returnRisk < 25 ? 'warning' : 'error'}>
                      {p.passport.returnRisk}% risk
                    </Badge>
                    <Badge variant="secondary" className="capitalize">{p.passport.fitType}</Badge>
                    <Badge variant="neutral">{p.sizes.length} sizes</Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
