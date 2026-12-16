import { lazy, Suspense } from 'react'
import LandingPage from '../pages/LandingPage'
import LoginPage from '../pages/LoginPage'
import ErrorBoundary from './components/common/ErrorBoundary'
import Loader from './components/common/Loader'
import ProtectedRoute from './components/auth/ProtectedRoute'

// Every page except the landing and login pages is loaded only when it is
// opened, so first-time visitors download less JavaScript.
const ForgotPassword = lazy(() => import('./components/auth/ForgotPassword'))
const NotFound = lazy(() => import('../pages/NotFound'))

const customerPages = {
  '/customer': lazy(() => import('../pages/CustomerDashboard')),
  '/customer/activity': lazy(() => import('../pages/CustomerActivityDashboard')),
  '/customer/meal-pass': lazy(() => import('../pages/CustomerMealPassDashboard')),
  '/customer/notifications': lazy(() => import('../pages/CustomerNotificationsDashboard')),
  '/customer/settings': lazy(() => import('../pages/CustomerSettingsDashboard')),
}

const adminPages = {
  '/admin': lazy(() => import('../pages/AdminDashboard')),
  '/imports': lazy(() => import('../pages/MemberImportDashboard')),
  '/activity': lazy(() => import('../pages/MealActivityDashboard')),
  '/members': lazy(() => import('../pages/MembersDashboard')),
  '/notifications': lazy(() => import('../pages/NotificationsDashboard')),
  '/programs': lazy(() => import('../pages/ProgramsDashboard')),
  '/reports': lazy(() => import('../pages/ReportsDashboard')),
  '/scanner': lazy(() => import('../pages/ScannerDashboard')),
  '/settings': lazy(() => import('../pages/SettingsDashboard')),
  '/users': lazy(() => import('../pages/UsersDashboard')),
}

function Page({ path }) {
  const AdminPage = adminPages[path]
  if (AdminPage) return <ProtectedRoute role="admin"><AdminPage /></ProtectedRoute>

  const CustomerPage = customerPages[path]
  if (CustomerPage) return <ProtectedRoute><CustomerPage /></ProtectedRoute>

  if (path === '/') return <LandingPage />
  if (path === '/login') return <LoginPage />
  if (path === '/forgot-password') return <ForgotPassword />
  return <NotFound />
}

function App() {
  // Treat "/members/" the same as "/members".
  const path = window.location.pathname.replace(/(.)\/+$/, '$1')

  return (
    <ErrorBoundary>
      <Suspense fallback={<Loader label="Loading page…" />}>
        <Page path={path} />
      </Suspense>
    </ErrorBoundary>
  )
}

export default App
