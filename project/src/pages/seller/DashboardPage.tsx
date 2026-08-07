import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  Package,
  TrendingDown,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import { PageHeader, StatCard } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Progress } from '@/components/ui/Progress';
import { mockSellerAnalytics, mockProducts } from '@/services/mockData';
import { formatCurrency, formatNumber, formatPercent } from '@/utils/format';

export default function DashboardPage() {
  const a = mockSellerAnalytics;

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Your store performance at a glance"
        action={
          <Link to="/seller/upload">
            <Button>
              <Sparkles className="h-4 w-4" />
              Upload Product
            </Button>
          </Link>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Revenue"
          value={formatCurrency(a.totalRevenue)}
          change="+18.2% vs last month"
          trend="up"
          icon={<DollarSign className="h-5 w-5" />}
        />
        <StatCard
          label="Total Orders"
          value={formatNumber(a.totalOrders)}
          change="+12.5% vs last month"
          trend="up"
          icon={<Package className="h-5 w-5" />}
        />
        <StatCard
          label="Return Rate"
          value={formatPercent(a.returnRate)}
          change="-3.1% vs last month"
          trend="down"
          icon={<TrendingDown className="h-5 w-5" />}
        />
        <StatCard
          label="Avg AI Confidence"
          value={formatPercent(a.avgConfidence)}
          change="+2.4% vs last month"
          trend="up"
          icon={<Sparkles className="h-5 w-5" />}
        />
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Revenue trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue & Returns Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={a.revenueTrend}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: 'rgb(15 23 42)',
                    border: '1px solid rgb(30 41 59)',
                    borderRadius: '12px',
                    color: 'white',
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} fill="url(#revGrad)" />
                <Area type="monotone" dataKey="returns" stroke="#ef4444" strokeWidth={2} fill="url(#retGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Return reasons */}
        <Card>
          <CardHeader>
            <CardTitle>Return Reasons</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={a.returnReasons} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis type="number" stroke="#94a3b8" fontSize={12} />
                <YAxis type="category" dataKey="reason" stroke="#94a3b8" fontSize={11} width={100} />
                <Tooltip
                  contentStyle={{
                    background: 'rgb(15 23 42)',
                    border: '1px solid rgb(30 41 59)',
                    borderRadius: '12px',
                    color: 'white',
                  }}
                />
                <Bar dataKey="count" fill="#f59e0b" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top products */}
      <Card className="mt-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Top Products</CardTitle>
            <Link to="/seller/inventory" className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400">
              View all
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {a.topProducts.map((p, i) => {
              const returnRate = (p.returns / p.sales) * 100;
              return (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-500 dark:bg-slate-800">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{p.name}</p>
                    <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                      <span>{formatNumber(p.sales)} sold</span>
                      <span>{p.returns} returns</span>
                    </div>
                  </div>
                  <div className="hidden w-32 sm:block">
                    <Progress
                      value={100 - returnRate}
                      size="sm"
                      barClassName={returnRate < 10 ? 'bg-success-500' : returnRate < 20 ? 'bg-warning-500' : 'bg-error-500'}
                    />
                  </div>
                  <Badge variant={returnRate < 10 ? 'success' : returnRate < 20 ? 'warning' : 'error'}>
                    {returnRate < 10 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {returnRate.toFixed(1)}%
                  </Badge>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick actions */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { title: 'AI Size Chart', desc: 'Generate dynamic charts', href: '/seller/size-chart', icon: 'Ruler' },
          { title: 'AI Copilot', desc: 'Ask about your data', href: '/seller/copilot', icon: 'Bot' },
          { title: 'Return Prediction', desc: 'Check risk before launch', href: '/seller/returns', icon: 'TrendingDown' },
        ].map((action) => (
          <Link key={action.title} to={action.href}>
            <Card className="card-hover h-full p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{action.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{action.desc}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
