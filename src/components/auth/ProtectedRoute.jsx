import { useEffect } from 'react'
import { isAdminAuthenticated } from '../../services/adminAuth'
import { isCustomerAuthenticated } from '../../services/customerAuth'

const authChecks = {
  admin: isAdminAuthenticated,
  customer: isCustomerAuthenticated,
}

function ProtectedRoute({ children, role = 'customer' }) {
  const isAuthenticated = authChecks[role]()

  useEffect(() => {
    if (isAuthenticated) return

    const requestedPath = `${window.location.pathname}${window.location.search}${window.location.hash}`
    window.location.replace(`/login?redirect=${encodeURIComponent(requestedPath)}`)
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return <main className="grid min-h-screen place-items-center bg-[#f8f9fa] text-sm text-[#666666]">Redirecting to sign in…</main>
  }

  return children
}

export default ProtectedRoute
