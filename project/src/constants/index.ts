import type { UserRole } from '@/types';

export const APP_NAME = 'FitGen AI';
export const APP_TAGLINE = 'Intelligent Dynamic Size & Fit Recommendations';

export const NAV_LINKS = [
  { label: 'Platform', href: '/#features' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Live Demo', href: '/#demo' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'FAQ', href: '/#faq' },
];

export const ROLES: {
  id: UserRole;
  label: string;
  description: string;
  icon: string;
  color: string;
}[] = [
  {
    id: 'customer',
    label: 'Customer',
    description: 'Get AI-powered size recommendations and build your Fit DNA.',
    icon: 'ShoppingBag',
    color: 'primary',
  },
  {
    id: 'seller',
    label: 'Seller / Brand',
    description: 'Upload products, generate dynamic size charts, and reduce returns.',
    icon: 'Store',
    color: 'secondary',
  },
  {
    id: 'admin',
    label: 'Admin',
    description: 'Monitor the platform, users, AI performance, and analytics.',
    icon: 'ShieldCheck',
    color: 'accent',
  },
];

export const SELLER_NAV = [
  { label: 'Dashboard', href: '/seller', icon: 'LayoutDashboard' },
  { label: 'Upload Product', href: '/seller/upload', icon: 'PackagePlus' },
  { label: 'AI Size Chart', href: '/seller/size-chart', icon: 'Ruler' },
  { label: 'Inventory', href: '/seller/inventory', icon: 'Boxes' },
  { label: 'Analytics', href: '/seller/analytics', icon: 'BarChart3' },
  { label: 'AI Copilot', href: '/seller/copilot', icon: 'Bot' },
  { label: 'Return Prediction', href: '/seller/returns', icon: 'TrendingDown' },
];

export const CUSTOMER_NAV = [
  { label: 'Dashboard', href: '/customer', icon: 'LayoutDashboard' },
  { label: 'Search', href: '/customer/search', icon: 'Search' },
  { label: 'Fit DNA', href: '/customer/fit-dna', icon: 'Dna' },
  { label: 'Wishlist', href: '/customer/wishlist', icon: 'Heart' },
  { label: 'Orders', href: '/customer/orders', icon: 'Package' },
  { label: 'Profile', href: '/customer/profile', icon: 'User' },
];

export const ADMIN_NAV = [
  { label: 'Dashboard', href: '/admin', icon: 'LayoutDashboard' },
  { label: 'Users', href: '/admin/users', icon: 'Users' },
  { label: 'Sellers', href: '/admin/sellers', icon: 'Store' },
  { label: 'Products', href: '/admin/products', icon: 'Package' },
  { label: 'Analytics', href: '/admin/analytics', icon: 'BarChart3' },
  { label: 'Reports', href: '/admin/reports', icon: 'FileText' },
  { label: 'AI Monitoring', href: '/admin/ai-monitoring', icon: 'Activity' },
];
