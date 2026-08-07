import { motion } from 'framer-motion';
import { Users, Store, Package, DollarSign, TrendingDown, Sparkles, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { PageHeader, StatCard } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { mockAdminAnalytics } from '@/services/mockData';
import { formatCurrency, formatNumber, formatPercent } from '@/utils/format';

const PIE_COLORS = ['#10b981', '#0ea5e9', '#f59e0b'];

export default function DashboardPage() {
  const a = mockAdminAnalytics;

  return (
    <div>
      <PageHeader title="Admin Dashboard" description="Platform-wide overview and health metrics" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Users" value={formatNumber(a.totalUsers)} change="+15.3%" trend="up" icon={<Users className="h-5 w-5" />} />
        <StatCard label="Total Sellers" value={formatNumber(a.totalSellers)} change="+8.1%" trend="up" icon={<Store className="h-5 w-5" />} />
        <StatCard label="Total Products" value={formatNumber(a.totalProducts)} change="+22.4%" trend="up" icon={<Package className="h-5 w-5" />} />
        <StatCard label="Platform Revenue" value={formatCurrency(a.totalRevenue)} change="+18.7%" trend="up" icon={<DollarSign className="h-5 w-5" />} />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Platform Return Rate" value={formatPercent(a.platformReturns)} change="-2.1%" trend="down" icon={<TrendingDown className="h-5 w-5" />} />
        <StatCard label="AI Accuracy" value={formatPercent(a.aiAccuracy)} change="+1.8%" trend="up" icon={<Sparkles className="h-5 w-5" />} />
        <StatCard label="Customers" value={formatNumber(a.totalCustomers)} change="+16.2%" trend="up" icon={<Users className="h-5 w-5" />} />
        <StatCard label="Active Sellers" value="128" change="+5.4%" trend="up" icon={<Store className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={a.userGrowth}>
                <defs>
                  <linearGradient id="adminUserGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ background: 'rgb(15 23 42)', border: '1px solid rgb(30 41 59)', borderRadius: '12px', color: 'white' }} />
                <Area type="monotone" dataKey="users" stroke="#0ea5e9" strokeWidth={2} fill="url(#adminUserGrad)" />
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

      {/* Platform health */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Platform Health</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'API Uptime', value: '99.98%', status: 'success' },
              { label: 'Avg Response Time', value: '142ms', status: 'success' },
              { label: 'AI Model Latency', value: '280ms', status: 'success' },
              { label: 'Error Rate', value: '0.02%', status: 'success' },
            ].map((metric) => (
              <div key={metric.label} className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                <p className="text-sm text-slate-500">{metric.label}</p>
                <div className="mt-1 flex items-center gap-2">
                  <p className="font-display text-xl font-bold text-slate-900 dark:text-white">{metric.value}</p>
                  <Badge variant={metric.status as 'success'}>
                    <ArrowUpRight className="h-3 w-3" />
                    Healthy
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
