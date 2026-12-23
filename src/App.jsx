import { lazy, Suspense, useEffect, useState } from 'react'
import LandingPage from '../pages/LandingPage'
import LoginPage from '../pages/LoginPage'
import ErrorBoundary from './components/common/ErrorBoundary'
import Loader from './components/common/Loader'
import ProtectedRoute from './components/auth/ProtectedRoute'

// Every page except the landing and login pages is loaded only when it is
// opened, so first-time visitors download less JavaScript.
const ForgotPassword = lazy(() => import('./components/auth/ForgotPassword'))
const SetPasswordPage = lazy(() => import('../pages/SetPasswordPage'))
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
  '/orders': lazy(() => import('../pages/OrdersDashboard')),
  '/notifications': lazy(() => import('../pages/NotificationsDashboard')),
  '/programs': lazy(() => import('../pages/ProgramsDashboard')),
  '/reports': lazy(() => import('../pages/ReportsDashboard')),
  '/meal-settings': lazy(() => import('../pages/MealSettingsDashboard')),
  '/settings': lazy(() => import('../pages/SettingsDashboard')),
  '/users': lazy(() => import('../pages/UsersDashboard')),
}

// Scanner staff can open the meal scanner and nothing else; admins can too.
const ScannerDashboard = lazy(() => import('../pages/ScannerDashboard'))
const TodaysScansDashboard = lazy(() => import('../pages/TodaysScansDashboard'))
const ScannerSettingsDashboard = lazy(() => import('../pages/ScannerSettingsDashboard'))
const ScannerNotificationsDashboard = lazy(() => import('../pages/ScannerNotificationsDashboard'))

function Page({ path, hash }) {
  const AdminPage = adminPages[path]
  if (AdminPage) return <ProtectedRoute role="admin"><AdminPage /></ProtectedRoute>

  if (path === '/scanner') {
    // Settings edit the scanner's own account; admins use /settings instead.
    if (hash === '#settings') return <ProtectedRoute role="scanner"><ScannerSettingsDashboard /></ProtectedRoute>
    // Scanner staff updates; admins have their own /notifications page.
    if (hash === '#notifications') return <ProtectedRoute role="scanner"><ScannerNotificationsDashboard /></ProtectedRoute>
    const ScannerPage = hash === '#todays-scans' ? TodaysScansDashboard : ScannerDashboard
    return <ProtectedRoute role={['admin', 'scanner']}><ScannerPage /></ProtectedRoute>
  }

  const CustomerPage = customerPages[path]
  if (CustomerPage) return <ProtectedRoute><CustomerPage /></ProtectedRoute>

  if (path === '/') return <LandingPage />
  if (path === '/login') return <LoginPage />
  if (path === '/forgot-password') return <ForgotPassword />
  if (path === '/set-password') return <ProtectedRoute><SetPasswordPage /></ProtectedRoute>
  return <NotFound />
}

function App() {
  // Treat "/members/" the same as "/members".
  const path = window.location.pathname.replace(/(.)\/+$/, '$1')

  // /scanner#todays-scans, /scanner#notifications and /scanner#settings are their own pages. Moving
  // between them only changes the #part, which does not reload the page, so watch for that.
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const updateHash = () => {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  return (
    <ErrorBoundary>
      <Suspense fallback={<Loader label="Loading page…" />}>
        <Page hash={hash} path={path} />
      </Suspense>
    </ErrorBoundary>
  )
}

export default App
