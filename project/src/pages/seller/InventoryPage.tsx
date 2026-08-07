import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, AlertCircle, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { mockProducts } from '@/services/mockData';
import { formatCurrency } from '@/utils/format';

export default function InventoryPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'published' | 'draft' | 'low'>('all');

  const filtered = mockProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === 'all' ||
      (filter === 'published' && p.status === 'published') ||
      (filter === 'draft' && p.status === 'draft') ||
      (filter === 'low' && p.inventory < 100);
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <PageHeader
        title="Inventory"
        description={`${mockProducts.length} products in your catalog`}
        action={
          <Link to="/seller/upload">
            <Button>
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </Link>
        }
      />

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search products..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'published', label: 'Published' },
              { id: 'draft', label: 'Drafts' },
              { id: 'low', label: 'Low Stock' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id as typeof filter)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  filter === f.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Product grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<Package className="h-8 w-8" />}
          title="No products found"
          description="Try adjusting your search or filters."
          action={
            <Link to="/seller/upload">
              <Button>Add a product</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="card-hover overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
                  <div className="absolute right-2 top-2">
                    <Badge variant={p.status === 'published' ? 'success' : 'neutral'}>
                      {p.status}
                    </Badge>
                  </div>
                </div>
                <CardContent>
                  <p className="text-xs text-slate-400">{p.category}</p>
                  <h3 className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-white">{p.name}</h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {formatCurrency(p.price)}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-medium ${p.inventory < 100 ? 'text-warning-600 dark:text-warning-400' : 'text-slate-500'}`}>
                        {p.inventory} in stock
                      </span>
                      {p.inventory < 100 && (
                        <AlertCircle className="h-3.5 w-3.5 text-warning-500" />
                      )}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <Badge variant="primary">{p.sizes.length} sizes</Badge>
                    <Badge variant="secondary">{p.passport.fitType}</Badge>
                    <Badge variant={p.passport.returnRisk < 15 ? 'success' : p.passport.returnRisk < 25 ? 'warning' : 'error'}>
                      {p.passport.returnRisk}% return risk
                    </Badge>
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
