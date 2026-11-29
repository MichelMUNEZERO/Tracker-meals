import AdminDashboard from '../pages/AdminDashboard'
import LandingPage from '../pages/LandingPage'
import LoginPage from '../pages/LoginPage'
import MemberImportDashboard from '../pages/MemberImportDashboard'
import MealActivityDashboard from '../pages/MealActivityDashboard'
import MembersDashboard from '../pages/MembersDashboard'
import ProgramsDashboard from '../pages/ProgramsDashboard'
import ReportsDashboard from '../pages/ReportsDashboard'
import ScannerDashboard from '../pages/ScannerDashboard'
import SettingsDashboard from '../pages/SettingsDashboard'
import UsersDashboard from '../pages/UsersDashboard'

function App() {
  const path = window.location.pathname

  if (path === '/admin') return <AdminDashboard />
  if (path === '/imports') return <MemberImportDashboard />
  if (path === '/activity') return <MealActivityDashboard />
  if (path === '/members') return <MembersDashboard />
  if (path === '/programs') return <ProgramsDashboard />
  if (path === '/reports') return <ReportsDashboard />
  if (path === '/scanner') return <ScannerDashboard />
  if (path === '/settings') return <SettingsDashboard />
  if (path === '/users') return <UsersDashboard />
  if (path === '/login') return <LoginPage />
  return <LandingPage />
}

export default App
