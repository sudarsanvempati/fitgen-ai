import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Users, Shield, Calendar, ArrowUpRight } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { mockUsers, mockAdminAnalytics } from '@/services/mockData';
import { formatDate, formatNumber } from '@/utils/format';

// Extended mock user list for admin view
const adminUsers = [
  ...mockUsers,
  { id: 'u-cust-2', email: 'jamie@gmail.com', fullName: 'Jamie Rivera', role: 'customer' as const, createdAt: '2024-03-12T10:00:00Z' },
  { id: 'u-cust-3', email: 'morgan@gmail.com', fullName: 'Morgan Yu', role: 'customer' as const, createdAt: '2024-03-15T10:00:00Z' },
  { id: 'u-cust-4', email: 'alex@gmail.com', fullName: 'Alex Ho', role: 'customer' as const, createdAt: '2024-04-01T10:00:00Z' },
  { id: 'u-seller-2', email: 'nova@brand.com', fullName: 'Nova Brand', role: 'seller' as const, createdAt: '2024-02-25T10:00:00Z' },
  { id: 'u-seller-3', email: 'apex@brand.com', fullName: 'Apex Apparel', role: 'seller' as const, createdAt: '2024-03-01T10:00:00Z' },
  { id: 'u-cust-5', email: 'chris@gmail.com', fullName: 'Chris Park', role: 'customer' as const, createdAt: '2024-04-10T10:00:00Z' },
  { id: 'u-cust-6', email: 'sam@gmail.com', fullName: 'Sam Reilly', role: 'customer' as const, createdAt: '2024-04-15T10:00:00Z' },
  { id: 'u-cust-7', email: 'pat@gmail.com', fullName: 'Pat Stone', role: 'customer' as const, createdAt: '2024-05-01T10:00:00Z' },
];

const filters = ['all', 'admin', 'seller', 'customer'] as const;

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<typeof filters[number]>('all');

  const filtered = adminUsers.filter((u) => {
    const matchesSearch = u.fullName.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || u.role === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <PageHeader title="Users" description={`${formatNumber(mockAdminAnalytics.totalUsers)} registered users`} />

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Total Users', value: formatNumber(mockAdminAnalytics.totalUsers), icon: Users },
          { label: 'Customers', value: formatNumber(mockAdminAnalytics.totalCustomers), icon: Users },
          { label: 'Sellers', value: formatNumber(mockAdminAnalytics.totalSellers), icon: Shield },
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

      {/* Search + filter */}
      <Card className="mb-6">
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <Input placeholder="Search users..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-lg px-3 py-2 text-sm font-medium capitalize transition-all ${
                  filter === f ? 'bg-primary-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* User table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className="px-4 py-3 text-left font-semibold text-slate-500">User</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-500">Email</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-500">Role</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-500">Joined</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <motion.tr
                    key={u.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-slate-100 dark:border-slate-800/50"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 text-xs font-bold text-white">
                          {u.fullName[0]}
                        </div>
                        <span className="font-medium text-slate-900 dark:text-white">{u.fullName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{u.email}</td>
                    <td className="px-4 py-3">
                      <Badge variant={u.role === 'admin' ? 'error' : u.role === 'seller' ? 'secondary' : 'primary'} className="capitalize">
                        {u.role}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(u.createdAt)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm" variant="ghost">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
