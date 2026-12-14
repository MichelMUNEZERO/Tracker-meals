import { lazy, Suspense } from 'react'
import AdminDashboard from '../pages/AdminDashboard'
import LandingPage from '../pages/LandingPage'
import LoginPage from '../pages/LoginPage'
import ForgotPassword from './components/auth/ForgotPassword'
import ProtectedRoute from './components/auth/ProtectedRoute'
import MemberImportDashboard from '../pages/MemberImportDashboard'
import MealActivityDashboard from '../pages/MealActivityDashboard'
import MembersDashboard from '../pages/MembersDashboard'
import NotificationsDashboard from '../pages/NotificationsDashboard'
import ProgramsDashboard from '../pages/ProgramsDashboard'
import ReportsDashboard from '../pages/ReportsDashboard'
import ScannerDashboard from '../pages/ScannerDashboard'
import SettingsDashboard from '../pages/SettingsDashboard'
import UsersDashboard from '../pages/UsersDashboard'
const CustomerDashboard = lazy(() => import('../pages/CustomerDashboard'))
const CustomerActivityDashboard = lazy(() => import('../pages/CustomerActivityDashboard'))
const CustomerMealPassDashboard = lazy(() => import('../pages/CustomerMealPassDashboard'))
const CustomerNotificationsDashboard = lazy(() => import('../pages/CustomerNotificationsDashboard'))
const CustomerSettingsDashboard = lazy(() => import('../pages/CustomerSettingsDashboard'))

const customerPages = {
  '/customer': CustomerDashboard,
  '/customer/activity': CustomerActivityDashboard,
  '/customer/meal-pass': CustomerMealPassDashboard,
  '/customer/notifications': CustomerNotificationsDashboard,
  '/customer/settings': CustomerSettingsDashboard,
}

function App() {
  const path = window.location.pathname
  const CustomerPage = customerPages[path]

  if (path === '/admin') return <AdminDashboard />
  if (CustomerPage) {
    return (
      <ProtectedRoute>
        <Suspense fallback={<main className="grid min-h-screen place-items-center bg-[#f8f9fa] text-sm text-[#666666]">Loading your dashboard…</main>}>
          <CustomerPage />
        </Suspense>
      </ProtectedRoute>
    )
  }
  if (path === '/imports') return <MemberImportDashboard />
  if (path === '/activity') return <MealActivityDashboard />
  if (path === '/members') return <MembersDashboard />
  if (path === '/notifications') return <NotificationsDashboard />
  if (path === '/programs') return <ProgramsDashboard />
  if (path === '/reports') return <ReportsDashboard />
  if (path === '/scanner') return <ScannerDashboard />
  if (path === '/settings') return <SettingsDashboard />
  if (path === '/users') return <UsersDashboard />
  if (path === '/login') return <LoginPage />
  if (path === '/forgot-password') return <ForgotPassword />
  return <LandingPage />
}

export default App
