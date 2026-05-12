import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout.jsx'
import { AuthLayout } from '../layouts/AuthLayout.jsx'
import { ProtectedRoute } from './ProtectedRoute.jsx'
import { HomePage } from '../pages/HomePage.jsx'
import { MenuPage } from '../pages/MenuPage.jsx'
import { ProductDetailPage } from '../pages/ProductDetailPage.jsx'
import { CartPage } from '../pages/CartPage.jsx'
import { CheckoutPage } from '../pages/CheckoutPage.jsx'
import { LoginPage } from '../pages/LoginPage.jsx'
import { RegisterPage } from '../pages/RegisterPage.jsx'
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage.jsx'
import { VerifyOtpPage } from '../pages/VerifyOtpPage.jsx'
import { ResetPasswordPage } from '../pages/ResetPasswordPage.jsx'
import { DashboardPage } from '../pages/DashboardPage.jsx'
import { OrdersPage } from '../pages/OrdersPage.jsx'
import { OrderDetailPage } from '../pages/OrderDetailPage.jsx'
import { NotFoundPage } from '../pages/NotFoundPage.jsx'
import { AdminProtectedRoute } from './AdminProtectedRoute.jsx'
import { AdminLayout } from '../layouts/AdminLayout.jsx'
import { AdminRouteFallback } from '../components/common/AdminRouteFallback.jsx'

const AdminDashboardPage = lazy(() =>
  import('../pages/admin/AdminDashboardPage.jsx').then((m) => ({
    default: m.AdminDashboardPage,
  }))
)
const AdminProductsPage = lazy(() =>
  import('../pages/admin/AdminProductsPage.jsx').then((m) => ({
    default: m.AdminProductsPage,
  }))
)
const AdminOrdersPage = lazy(() =>
  import('../pages/admin/AdminOrdersPage.jsx').then((m) => ({
    default: m.AdminOrdersPage,
  }))
)
const AdminUsersPage = lazy(() =>
  import('../pages/admin/AdminUsersPage.jsx').then((m) => ({
    default: m.AdminUsersPage,
  }))
)

function AdminSuspense({ children }) {
  return <Suspense fallback={<AdminRouteFallback />}>{children}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/admin',
    element: <AdminProtectedRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: (
              <AdminSuspense>
                <AdminDashboardPage />
              </AdminSuspense>
            ),
          },
          {
            path: 'products',
            element: (
              <AdminSuspense>
                <AdminProductsPage />
              </AdminSuspense>
            ),
          },
          {
            path: 'orders',
            element: (
              <AdminSuspense>
                <AdminOrdersPage />
              </AdminSuspense>
            ),
          },
          {
            path: 'users',
            element: (
              <AdminSuspense>
                <AdminUsersPage />
              </AdminSuspense>
            ),
          },
        ],
      },
    ],
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'menu', element: <MenuPage /> },
      { path: 'menu/:productId', element: <ProductDetailPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'orders', element: <OrdersPage /> },
          { path: 'orders/:orderId', element: <OrderDetailPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    path: '/login',
    element: <AuthLayout />,
    children: [{ index: true, element: <LoginPage /> }],
  },
  {
    path: '/register',
    element: <AuthLayout />,
    children: [{ index: true, element: <RegisterPage /> }],
  },
  {
    path: '/forgot-password',
    element: <AuthLayout />,
    children: [{ index: true, element: <ForgotPasswordPage /> }],
  },
  {
    path: '/verify-otp',
    element: <AuthLayout />,
    children: [{ index: true, element: <VerifyOtpPage /> }],
  },
  {
    path: '/reset-password',
    element: <AuthLayout />,
    children: [{ index: true, element: <ResetPasswordPage /> }],
  },
])
