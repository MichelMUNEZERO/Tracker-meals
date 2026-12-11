import { lazy, Suspense } from 'react'
import AdminDashboard from '../pages/AdminDashboard'
import CustomerSettingsDashboard from '../pages/CustomerSettingsDashboard'
import LandingPage from '../pages/LandingPage'
import LoginPage from '../pages/LoginPage'
import ForgotPassword from './components/auth/ForgotPassword'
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

function App() {
  const path = window.location.pathname

  if (path === '/admin') return <AdminDashboard />
  if (path === '/customer/settings') return <CustomerSettingsDashboard />
  if (path === '/customer') {
    return (
      <Suspense fallback={<main className="grid min-h-screen place-items-center bg-[#f8f9fa] text-sm text-[#666666]">Loading your dashboard…</main>}>
        <CustomerDashboard />
      </Suspense>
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
