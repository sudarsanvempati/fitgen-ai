import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Star, Heart } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { mockProducts } from '@/services/mockData';
import { formatCurrency } from '@/utils/format';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/utils/cn';

const categories = ['All', 'T-Shirts', 'Shirts', 'Hoodies', 'Sweaters', 'Jeans', 'Pants'];

export default function SearchPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState<'recommended' | 'price-low' | 'price-high' | 'rating'>('recommended');
  const { wishlist, toggleWishlist } = useUIStore();

  let filtered = mockProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div>
      <PageHeader title="Search" description="Find your perfect fit with AI" />

      {/* Search bar */}
      <Card className="mb-6">
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-5 w-5 text-slate-400" />
            <Input
              placeholder="Search products, brands, categories..."
              className="pl-11 py-3 text-base"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  'rounded-full px-4 py-1.5 text-sm font-medium transition-all',
                  category === cat
                    ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
                )}
              >
                {cat}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-slate-400" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <option value="recommended">AI Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <p className="mb-4 text-sm text-slate-500">{filtered.length} products found</p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="card-hover group overflow-hidden">
              <Link to={`/customer/product/${p.id}`}>
                <div className="relative h-56 overflow-hidden">
                  <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute left-2 top-2 flex gap-1.5">
                    <Badge variant="primary">{p.passport.fitType}</Badge>
                    <Badge variant="success">{p.passport.returnRisk}% risk</Badge>
                  </div>
                </div>
              </Link>
              <button
                onClick={() => toggleWishlist(p.id)}
                className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 backdrop-blur transition-colors hover:bg-white dark:bg-slate-900/80"
              >
                <Heart className={cn('h-4 w-4', wishlist.includes(p.id) ? 'fill-error-500 text-error-500' : 'text-slate-400')} />
              </button>
              <CardContent>
                <p className="text-xs text-slate-400">{p.brand} - {p.category}</p>
                <Link to={`/customer/product/${p.id}`}>
                  <h3 className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-white line-clamp-1 hover:text-primary-600">{p.name}</h3>
                </Link>
                <div className="mt-1 flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-accent-400 text-accent-400" />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{p.rating}</span>
                  <span className="text-xs text-slate-400">({p.reviewCount})</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-display text-lg font-bold text-slate-900 dark:text-white">{formatCurrency(p.price)}</span>
                  <Link to={`/customer/product/${p.id}`}>
                    <Button size="sm" variant="secondary">View</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
