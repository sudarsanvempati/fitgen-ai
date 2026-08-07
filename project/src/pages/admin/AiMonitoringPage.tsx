import { motion } from 'framer-motion';
import {
  Activity,
  Cpu,
  Zap,
  CheckCircle,
  AlertTriangle,
  Clock,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { PageHeader, StatCard } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { mockAdminAnalytics } from '@/services/mockData';
import { formatPercent } from '@/utils/format';

const modelLatencyData = [
  { time: '00:00', latency: 240 },
  { time: '04:00', latency: 220 },
  { time: '08:00', latency: 280 },
  { time: '12:00', latency: 310 },
  { time: '16:00', latency: 290 },
  { time: '20:00', latency: 250 },
];

const aiModels = [
  { name: 'Size Recommender', status: 'healthy', accuracy: 96.2, avgLatency: '240ms', requests: '12.4K' },
  { name: 'Garment Analyzer', status: 'healthy', accuracy: 94.8, avgLatency: '180ms', requests: '8.2K' },
  { name: 'Return Risk Predictor', status: 'healthy', accuracy: 91.5, avgLatency: '320ms', requests: '5.1K' },
  { name: 'Fit DNA Generator', status: 'degraded', accuracy: 88.3, avgLatency: '450ms', requests: '3.4K' },
  { name: 'Dynamic Size Chart', status: 'healthy', accuracy: 93.7, avgLatency: '290ms', requests: '4.8K' },
];

const recentEvents = [
  { id: 'e1', model: 'Size Recommender', event: 'Batch inference completed', status: 'success', time: '2m ago' },
  { id: 'e2', model: 'Fit DNA Generator', event: 'Latency spike detected (450ms)', status: 'warning', time: '15m ago' },
  { id: 'e3', model: 'Garment Analyzer', event: 'Model warmed up successfully', status: 'success', time: '32m ago' },
  { id: 'e4', model: 'Return Risk Predictor', event: 'New feedback incorporated', status: 'success', time: '1h ago' },
  { id: 'e5', model: 'Dynamic Size Chart', event: 'Scheduled retrain queued', status: 'info', time: '2h ago' },
  { id: 'e6', model: 'Size Recommender', event: 'Accuracy improved to 96.2%', status: 'success', time: '3h ago' },
];

export default function AiMonitoringPage() {
  return (
    <div>
      <PageHeader
        title="AI Monitoring"
        description="Real-time health and performance of AI models"
        action={<Badge variant="success"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success-500" /> All systems operational</Badge>}
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Overall Accuracy" value={formatPercent(mockAdminAnalytics.aiAccuracy)} change="+1.8%" trend="up" icon={<Sparkles className="h-5 w-5" />} />
        <StatCard label="Avg Latency" value="280ms" change="-12ms" trend="down" icon={<Zap className="h-5 w-5" />} />
        <StatCard label="Total Requests" value="34K" change="+22%" trend="up" icon={<Activity className="h-5 w-5" />} />
        <StatCard label="Uptime" value="99.98%" change="+0.02%" trend="up" icon={<CheckCircle className="h-5 w-5" />} />
      </div>

      {/* Latency chart */}
      <Card className="mt-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Model Latency (24h)</CardTitle>
            <Badge variant="primary">Real-time</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={modelLatencyData}>
              <defs>
                <linearGradient id="latencyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} unit="ms" />
              <Tooltip contentStyle={{ background: 'rgb(15 23 42)', border: '1px solid rgb(30 41 59)', borderRadius: '12px', color: 'white' }} />
              <Area type="monotone" dataKey="latency" stroke="#f59e0b" strokeWidth={2} fill="url(#latencyGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Model status table */}
      <Card className="mt-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-primary-500" />
            <CardTitle>AI Model Status</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className="px-4 py-3 text-left font-semibold text-slate-500">Model</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-500">Status</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-500">Accuracy</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-500">Avg Latency</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-500">Requests (24h)</th>
                </tr>
              </thead>
              <tbody>
                {aiModels.map((m, i) => (
                  <motion.tr
                    key={m.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-slate-100 dark:border-slate-800/50"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${m.status === 'healthy' ? 'bg-success-500' : 'bg-warning-500'}`} />
                        <span className="font-medium text-slate-900 dark:text-white">{m.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={m.status === 'healthy' ? 'success' : 'warning'} className="capitalize">{m.status}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Progress value={m.accuracy} size="sm" className="w-20" barClassName="bg-success-500" />
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{m.accuracy}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {m.avgLatency}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      <span className="flex items-center gap-1">
                        <TrendingUp className="h-3.5 w-3.5" />
                        {m.requests}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Recent events */}
      <Card className="mt-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-secondary-500" />
            <CardTitle>Recent AI Events</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {recentEvents.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
              >
                {e.status === 'success' ? (
                  <CheckCircle className="h-4 w-4 flex-shrink-0 text-success-500" />
                ) : e.status === 'warning' ? (
                  <AlertTriangle className="h-4 w-4 flex-shrink-0 text-warning-500" />
                ) : (
                  <Activity className="h-4 w-4 flex-shrink-0 text-secondary-500" />
                )}
                <div className="flex-1">
                  <p className="text-sm text-slate-900 dark:text-white">{e.event}</p>
                  <p className="text-xs text-slate-500">{e.model}</p>
                </div>
                <span className="text-xs text-slate-400">{e.time}</span>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
