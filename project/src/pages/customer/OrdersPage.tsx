import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, RotateCcw } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { mockOrders } from '@/services/mockData';
import { formatCurrency, formatDate } from '@/utils/format';
import type { Order } from '@/types';

const statusConfig: Record<Order['status'], { variant: 'success' | 'warning' | 'neutral' | 'error'; icon: typeof Package; label: string }> = {
  delivered: { variant: 'success', icon: CheckCircle, label: 'Delivered' },
  shipped: { variant: 'warning', icon: Truck, label: 'Shipped' },
  processing: { variant: 'neutral', icon: Clock, label: 'Processing' },
  pending: { variant: 'neutral', icon: Clock, label: 'Pending' },
  returned: { variant: 'error', icon: RotateCcw, label: 'Returned' },
};

const filters = ['all', 'processing', 'shipped', 'delivered', 'returned'] as const;

export default function OrdersPage() {
  const [filter, setFilter] = useState<typeof filters[number]>('all');
  const filtered = filter === 'all' ? mockOrders : mockOrders.filter((o) => o.status === filter);

  return (
    <div>
      <PageHeader title="Orders" description={`${mockOrders.length} total orders`} />

      {/* Filter pills */}
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-all ${
              filter === f
                ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Package className="h-8 w-8" />}
          title="No orders found"
          description="Try a different filter or start shopping."
          action={<Link to="/customer/search"><Button>Browse products</Button></Link>}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((order, i) => {
            const cfg = statusConfig[order.status];
            const StatusIcon = cfg.icon;
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="card-hover">
                  <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <img src={order.productImage} alt={order.productName} className="h-20 w-20 rounded-xl object-cover" />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <Link to={`/customer/product/${order.productId}`}>
                            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white hover:text-primary-600">{order.productName}</h3>
                          </Link>
                          <p className="mt-0.5 text-xs text-slate-500">
                            Order #{order.id} - {formatDate(order.createdAt)}
                          </p>
                        </div>
                        <span className="font-display text-lg font-bold text-slate-900 dark:text-white">{formatCurrency(order.total)}</span>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <Badge variant={cfg.variant}>
                          <StatusIcon className="h-3.5 w-3.5" />
                          {cfg.label}
                        </Badge>
                        <span className="text-xs text-slate-500">Size {order.size}</span>
                        <span className="text-xs text-slate-500">Qty {order.quantity}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
