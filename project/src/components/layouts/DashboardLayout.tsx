import { type ReactNode, useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  PackagePlus,
  Ruler,
  Boxes,
  BarChart3,
  Bot,
  TrendingDown,
  Search,
  Dna,
  Heart,
  Package,
  User,
  Users,
  Store,
  FileText,
  Activity,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Bell,
  type LucideIcon,
} from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/utils/cn';
import type { UserRole } from '@/types';

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  PackagePlus,
  Ruler,
  Boxes,
  BarChart3,
  Bot,
  TrendingDown,
  Search,
  Dna,
  Heart,
  Package,
  User,
  Users,
  Store,
  FileText,
  Activity,
};

interface NavItem {
  label: string;
  href: string;
  icon: string;
}

const navByRole: Record<UserRole, NavItem[]> = {
  seller: [
    { label: 'Dashboard', href: '/seller', icon: 'LayoutDashboard' },
    { label: 'Upload Product', href: '/seller/upload', icon: 'PackagePlus' },
    { label: 'AI Size Chart', href: '/seller/size-chart', icon: 'Ruler' },
    { label: 'Inventory', href: '/seller/inventory', icon: 'Boxes' },
    { label: 'Analytics', href: '/seller/analytics', icon: 'BarChart3' },
    { label: 'AI Copilot', href: '/seller/copilot', icon: 'Bot' },
    { label: 'Return Prediction', href: '/seller/returns', icon: 'TrendingDown' },
  ],
  customer: [
    { label: 'Dashboard', href: '/customer', icon: 'LayoutDashboard' },
    { label: 'Search', href: '/customer/search', icon: 'Search' },
    { label: 'Fit DNA', href: '/customer/fit-dna', icon: 'Dna' },
    { label: 'Wishlist', href: '/customer/wishlist', icon: 'Heart' },
    { label: 'Orders', href: '/customer/orders', icon: 'Package' },
    { label: 'Profile', href: '/customer/profile', icon: 'User' },
  ],
  admin: [
    { label: 'Dashboard', href: '/admin', icon: 'LayoutDashboard' },
    { label: 'Users', href: '/admin/users', icon: 'Users' },
    { label: 'Sellers', href: '/admin/sellers', icon: 'Store' },
    { label: 'Products', href: '/admin/products', icon: 'Package' },
    { label: 'Analytics', href: '/admin/analytics', icon: 'BarChart3' },
    { label: 'Reports', href: '/admin/reports', icon: 'FileText' },
    { label: 'AI Monitoring', href: '/admin/ai-monitoring', icon: 'Activity' },
  ],
};

const roleLabel: Record<UserRole, string> = {
  seller: 'Seller',
  customer: 'Customer',
  admin: 'Admin',
};

export function DashboardLayout({ role }: { role: UserRole }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { wishlist } = useUIStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = navByRole[role];

  const isActive = (href: string) => {
    if (href === `/${role}`) return location.pathname === href;
    return location.pathname.startsWith(href);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Sidebar — desktop */}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:flex">
        <div className="flex h-16 items-center border-b border-slate-200 px-5 dark:border-slate-800">
          <Logo />
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon];
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  active
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                )}
              >
                <Icon className={cn('h-[18px] w-[18px]', active && 'text-primary-500')} />
                <span className="flex-1">{item.label}</span>
                {item.label === 'Wishlist' && wishlist.length > 0 && (
                  <span className="rounded-full bg-error-500 px-1.5 py-0.5 text-2xs font-bold text-white">
                    {wishlist.length}
                  </span>
                )}
                {active && <ChevronRight className="h-4 w-4 text-primary-400" />}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-slate-200 p-3 dark:border-slate-800">
          <div className="flex items-center gap-3 rounded-xl px-3 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 text-sm font-bold text-white">
              {user?.fullName?.[0] ?? 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
                {user?.fullName ?? 'User'}
              </p>
              <p className="truncate text-xs text-slate-400">{roleLabel[role]}</p>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-error-500 dark:hover:bg-slate-800"
              aria-label="Log out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 z-50 h-screen w-64 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:hidden"
            >
              <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
                <Logo />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="space-y-1 p-3">
                {navItems.map((item) => {
                  const Icon = iconMap[item.icon];
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                        active
                          ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300'
                          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                      )}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {roleLabel[role]} Dashboard
              </p>
              <p className="text-xs text-slate-400">
                {navItems.find((n) => isActive(n.href))?.label ?? 'Overview'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent-500" />
            </button>
            <ThemeToggle />
            <div className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 text-sm font-bold text-white">
              {user?.fullName?.[0] ?? 'U'}
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
