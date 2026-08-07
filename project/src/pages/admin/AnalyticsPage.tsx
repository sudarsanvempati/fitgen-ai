import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Users, Store, Package, DollarSign, TrendingDown, Sparkles } from 'lucide-react';
import { PageHeader, StatCard } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { mockAdminAnalytics } from '@/services/mockData';
import { formatCurrency, formatNumber, formatPercent } from '@/utils/format';

const PIE_COLORS = ['#10b981', '#0ea5e9', '#f59e0b'];

export default function AnalyticsPage() {
  const a = mockAdminAnalytics;

  return (
    <div>
      <PageHeader title="Analytics" description="Platform-wide analytics and insights" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Users" value={formatNumber(a.totalUsers)} change="+15.3%" trend="up" icon={<Users className="h-5 w-5" />} />
        <StatCard label="Total Revenue" value={formatCurrency(a.totalRevenue)} change="+18.7%" trend="up" icon={<DollarSign className="h-5 w-5" />} />
        <StatCard label="Return Rate" value={formatPercent(a.platformReturns)} change="-2.1%" trend="down" icon={<TrendingDown className="h-5 w-5" />} />
        <StatCard label="AI Accuracy" value={formatPercent(a.aiAccuracy)} change="+1.8%" trend="up" icon={<Sparkles className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>User Growth Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={a.userGrowth}>
                <defs>
                  <linearGradient id="adminAnalyticsUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ background: 'rgb(15 23 42)', border: '1px solid rgb(30 41 59)', borderRadius: '12px', color: 'white' }} />
                <Area type="monotone" dataKey="users" stroke="#0ea5e9" strokeWidth={2} fill="url(#adminAnalyticsUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue by Source</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={a.revenueByRole} dataKey="revenue" nameKey="role" cx="50%" cy="50%" outerRadius={100} innerRadius={50} paddingAngle={3}>
                  {a.revenueByRole.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'rgb(15 23 42)', border: '1px solid rgb(30 41 59)', borderRadius: '12px', color: 'white' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Revenue by Source (Bar)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={a.revenueByRole}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
              <XAxis dataKey="role" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={{ background: 'rgb(15 23 42)', border: '1px solid rgb(30 41 59)', borderRadius: '12px', color: 'white' }} />
              <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                {a.revenueByRole.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Category breakdown */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Sellers', value: formatNumber(a.totalSellers), icon: Store },
          { label: 'Customers', value: formatNumber(a.totalCustomers), icon: Users },
          { label: 'Products', value: formatNumber(a.totalProducts), icon: Package },
          { label: 'Avg Order Value', value: formatCurrency(86), icon: DollarSign },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-500 dark:bg-primary-500/10">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{s.label}</p>
                  <p className="font-display text-xl font-bold text-slate-900 dark:text-white">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
