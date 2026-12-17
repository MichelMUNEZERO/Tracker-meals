import { useEffect } from 'react'
import { isAdminAuthenticated } from '../../services/adminAuth'
import { isCustomerAuthenticated } from '../../services/customerAuth'
import { isScannerAuthenticated } from '../../services/scannerAuth'

const authChecks = {
  admin: isAdminAuthenticated,
  customer: isCustomerAuthenticated,
  scanner: isScannerAuthenticated,
}

// `role` is one role or a list of roles that may open the page.
function ProtectedRoute({ children, role = 'customer' }) {
  const roles = Array.isArray(role) ? role : [role]
  const isAuthenticated = roles.some((name) => authChecks[name]())

  useEffect(() => {
    if (isAuthenticated) return

    const requestedPath = `${window.location.pathname}${window.location.search}${window.location.hash}`
    window.location.replace(`/login?redirect=${encodeURIComponent(requestedPath)}`)
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return <main className="grid min-h-screen place-items-center bg-background text-sm text-muted">Redirecting to sign in…</main>
  }

  return children
}

export default ProtectedRoute
