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
import { DollarSign, Package, TrendingDown, Sparkles } from 'lucide-react';
import { PageHeader, StatCard } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { mockSellerAnalytics } from '@/services/mockData';
import { formatCurrency, formatNumber, formatPercent } from '@/utils/format';

const PIE_COLORS = ['#10b981', '#0ea5e9', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function AnalyticsPage() {
  const a = mockSellerAnalytics;

  return (
    <div>
      <PageHeader title="Analytics" description="Deep dive into your store performance" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Revenue" value={formatCurrency(a.totalRevenue)} change="+18.2%" trend="up" icon={<DollarSign className="h-5 w-5" />} />
        <StatCard label="Orders" value={formatNumber(a.totalOrders)} change="+12.5%" trend="up" icon={<Package className="h-5 w-5" />} />
        <StatCard label="Return Rate" value={formatPercent(a.returnRate)} change="-3.1%" trend="down" icon={<TrendingDown className="h-5 w-5" />} />
        <StatCard label="AI Confidence" value={formatPercent(a.avgConfidence)} change="+2.4%" trend="up" icon={<Sparkles className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue vs Returns</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={a.revenueTrend}>
                <defs>
                  <linearGradient id="aRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ background: 'rgb(15 23 42)', border: '1px solid rgb(30 41 59)', borderRadius: '12px', color: 'white' }} />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} fill="url(#aRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Return Reasons Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={a.returnReasons}
                  dataKey="count"
                  nameKey="reason"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={50}
                  paddingAngle={3}
                >
                  {a.returnReasons.map((_, i) => (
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
          <CardTitle>Product Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={a.topProducts}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" height={60} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={{ background: 'rgb(15 23 42)', border: '1px solid rgb(30 41 59)', borderRadius: '12px', color: 'white' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="sales" fill="#10b981" radius={[6, 6, 0, 0]} name="Units Sold" />
              <Bar dataKey="returns" fill="#ef4444" radius={[6, 6, 0, 0]} name="Returns" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
