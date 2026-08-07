import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { mockProducts } from '@/services/mockData';
import { useUIStore } from '@/store/uiStore';
import { formatCurrency } from '@/utils/format';

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useUIStore();
  const items = mockProducts.filter((p) => wishlist.includes(p.id));

  return (
    <div>
      <PageHeader title="Wishlist" description={`${items.length} items saved for later`} />

      {items.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-8 w-8" />}
          title="Your wishlist is empty"
          description="Save products you love and get AI size recommendations before you buy."
          action={
            <Link to="/customer/search">
              <Button>Browse products</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((p, i) => (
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
                    <div className="absolute left-2 top-2">
                      <Badge variant="primary">{p.passport.fitType}</Badge>
                    </div>
                  </div>
                </Link>
                <CardContent>
                  <p className="text-xs text-slate-400">{p.brand}</p>
                  <Link to={`/customer/product/${p.id}`}>
                    <h3 className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-white line-clamp-1 hover:text-primary-600">{p.name}</h3>
                  </Link>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-slate-900 dark:text-white">{formatCurrency(p.price)}</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary">
                        <ShoppingBag className="h-3.5 w-3.5" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => toggleWishlist(p.id)}>
                        <Trash2 className="h-3.5 w-3.5 text-error-500" />
                      </Button>
                    </div>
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
