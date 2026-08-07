import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Spinner } from '@/components/ui/Spinner';
import type { UserRole } from '@/types';

const LandingPage = lazy(() => import('@/pages/landing/LandingPage'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

// Seller pages
const SellerDashboard = lazy(() => import('@/pages/seller/DashboardPage'));
const UploadProductPage = lazy(() => import('@/pages/seller/UploadProductPage'));
const SizeChartPage = lazy(() => import('@/pages/seller/SizeChartPage'));
const InventoryPage = lazy(() => import('@/pages/seller/InventoryPage'));
const SellerAnalyticsPage = lazy(() => import('@/pages/seller/AnalyticsPage'));
const CopilotPage = lazy(() => import('@/pages/seller/CopilotPage'));
const ReturnPredictionPage = lazy(() => import('@/pages/seller/ReturnPredictionPage'));

// Customer pages
const CustomerDashboard = lazy(() => import('@/pages/customer/DashboardPage'));
const SearchPage = lazy(() => import('@/pages/customer/SearchPage'));
const ProductDetailPage = lazy(() => import('@/pages/customer/ProductDetailPage'));
const FitDnaPage = lazy(() => import('@/pages/customer/FitDnaPage'));
const WishlistPage = lazy(() => import('@/pages/customer/WishlistPage'));
const OrdersPage = lazy(() => import('@/pages/customer/OrdersPage'));
const ProfilePage = lazy(() => import('@/pages/customer/ProfilePage'));

// Admin pages
const AdminDashboard = lazy(() => import('@/pages/admin/DashboardPage'));
const AdminUsersPage = lazy(() => import('@/pages/admin/UsersPage'));
const AdminSellersPage = lazy(() => import('@/pages/admin/SellersPage'));
const AdminProductsPage = lazy(() => import('@/pages/admin/ProductsPage'));
const AdminAnalyticsPage = lazy(() => import('@/pages/admin/AnalyticsPage'));
const AdminReportsPage = lazy(() => import('@/pages/admin/ReportsPage'));
const AiMonitoringPage = lazy(() => import('@/pages/admin/AiMonitoringPage'));

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <Spinner size="lg" />
    </div>
  );
}

function ProtectedRoute({ role, children }: { role: UserRole; children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Seller */}
          <Route
            path="/seller"
            element={
              <ProtectedRoute role="seller">
                <DashboardLayout role="seller" />
              </ProtectedRoute>
            }
          >
            <Route index element={<SellerDashboard />} />
            <Route path="upload" element={<UploadProductPage />} />
            <Route path="size-chart" element={<SizeChartPage />} />
            <Route path="inventory" element={<InventoryPage />} />
            <Route path="analytics" element={<SellerAnalyticsPage />} />
            <Route path="copilot" element={<CopilotPage />} />
            <Route path="returns" element={<ReturnPredictionPage />} />
          </Route>

          {/* Customer */}
          <Route
            path="/customer"
            element={
              <ProtectedRoute role="customer">
                <DashboardLayout role="customer" />
              </ProtectedRoute>
            }
          >
            <Route index element={<CustomerDashboard />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="product/:id" element={<ProductDetailPage />} />
            <Route path="fit-dna" element={<FitDnaPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <DashboardLayout role="admin" />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="sellers" element={<AdminSellersPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="analytics" element={<AdminAnalyticsPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="ai-monitoring" element={<AiMonitoringPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
