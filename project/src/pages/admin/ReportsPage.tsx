import { motion } from 'framer-motion';
import { FileText, Download, TrendingDown, Package, Users, DollarSign, Sparkles, Calendar } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { mockAdminAnalytics, mockSellerAnalytics } from '@/services/mockData';
import { formatCurrency, formatNumber, formatPercent, formatDate } from '@/utils/format';

const reports = [
  { id: 'r1', name: 'Monthly Platform Summary', date: '2024-08-01', type: 'Summary', size: '2.4 MB' },
  { id: 'r2', name: 'Seller Performance Q2', date: '2024-07-01', type: 'Quarterly', size: '5.1 MB' },
  { id: 'r3', name: 'Return Analysis Report', date: '2024-07-15', type: 'Analysis', size: '1.8 MB' },
  { id: 'r4', name: 'AI Model Performance', date: '2024-07-20', type: 'AI', size: '3.2 MB' },
  { id: 'r5', name: 'User Engagement Report', date: '2024-06-30', type: 'Engagement', size: '4.7 MB' },
];

export default function ReportsPage() {
  return (
    <div>
      <PageHeader
        title="Reports"
        description="Generate and download platform reports"
        action={
          <Button>
            <FileText className="h-4 w-4" />
            Generate Report
          </Button>
        }
      />

      {/* Quick stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Reports Generated', value: '47', icon: FileText },
          { label: 'Total Revenue', value: formatCurrency(mockAdminAnalytics.totalRevenue), icon: DollarSign },
          { label: 'Platform Returns', value: formatPercent(mockAdminAnalytics.platformReturns), icon: TrendingDown },
          { label: 'AI Accuracy', value: formatPercent(mockAdminAnalytics.aiAccuracy), icon: Sparkles },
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

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Reports list */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Available Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {reports.map((r, i) => (
                  <motion.div
                    key={r.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{r.name}</p>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                        <Calendar className="h-3 w-3" />
                        {formatDate(r.date)}
                        <span>-</span>
                        <span>{r.size}</span>
                      </div>
                    </div>
                    <Badge variant="neutral">{r.type}</Badge>
                    <Button size="sm" variant="ghost">
                      <Download className="h-3.5 w-3.5" />
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Platform Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">User Growth</span>
                    <span className="font-bold text-success-600 dark:text-success-400">+15.3%</span>
                  </div>
                  <Progress value={75} size="sm" className="mt-1" barClassName="bg-success-500" />
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Revenue Growth</span>
                    <span className="font-bold text-success-600 dark:text-success-400">+18.7%</span>
                  </div>
                  <Progress value={82} size="sm" className="mt-1" barClassName="bg-primary-500" />
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Return Reduction</span>
                    <span className="font-bold text-success-600 dark:text-success-400">-2.1%</span>
                  </div>
                  <Progress value={68} size="sm" className="mt-1" barClassName="bg-secondary-500" />
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">AI Accuracy</span>
                    <span className="font-bold text-slate-900 dark:text-white">{formatPercent(mockAdminAnalytics.aiAccuracy)}</span>
                  </div>
                  <Progress value={mockAdminAnalytics.aiAccuracy} size="sm" className="mt-1" barClassName="bg-accent-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Performer</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-success-400 to-success-600 text-white">
                  <Package className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">AeroFlex Performance Tee</p>
                  <p className="text-xs text-slate-500">412 sold - 4.3% returns</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
