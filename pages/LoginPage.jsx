import { useEffect, useRef, useState } from 'react'
import Brand from '../src/components/common/Brand'
import Icon from '../src/components/common/Icon'
import { signInAdmin } from '../src/services/adminAuth'
import { signInCustomer } from '../src/services/customerAuth'
import { signInScanner } from '../src/services/scannerAuth'

const highlights = [
  { icon: 'pass', title: 'QR meal passes', text: 'Every member gets a pass they can show at check-in.' },
  { icon: 'activity', title: 'Live check-ins', text: 'See who has been served across all your locations.' },
  { icon: 'reports', title: 'Clear reports', text: 'Track meal packages, attendance and access periods at a glance.' },
]

const demoAccounts = [
  { role: 'Admin', username: 'admin@trackers.com', password: 'admin123' },
  { role: 'Scanner', username: 'scanner.demo@gatherly.example', password: 'scanner123' },
  { role: 'Member', username: 'amara.n@example.org', password: 'customer123' },
  { role: 'New member', username: 'eric.h@example.org', password: 'Welcome123' },
]

const inputClassName = 'h-12 w-full rounded-lg border border-border bg-white pl-11 text-sm text-ink shadow-[0_1px_2px_rgb(0_45_115/5%)] outline-none transition placeholder:text-muted/70 hover:border-brand-blue/50 focus:border-forest focus:ring-4 focus:ring-forest/10'

function PasswordVisibilityIcon({ visible }) {
  return (
    <svg aria-hidden="true" fill="none" height="19" viewBox="0 0 24 24" width="19" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {visible && <path d="m3 3 18 18" />}
    </svg>
  )
}

function LoginPage() {
  const [message, setMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSigningIn, setIsSigningIn] = useState(false)
  const usernameRef = useRef(null)
  const passwordRef = useRef(null)

  // If the browser's Back button returns here from the cached page, re-enable the form.
  useEffect(() => {
    const resetOnReturn = (event) => { if (event.persisted) setIsSigningIn(false) }
    window.addEventListener('pageshow', resetOnReturn)
    return () => window.removeEventListener('pageshow', resetOnReturn)
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const username = String(formData.get('username') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const rememberMe = formData.get('remember') === 'on'

    const requestedPath = new URLSearchParams(window.location.search).get('redirect')

    if (signInAdmin(username, password, rememberMe)) {
      setIsSigningIn(true)
      const target = requestedPath ? new URL(requestedPath, window.location.origin) : null
      const isAdminPath = target?.origin === window.location.origin
        && !target.pathname.startsWith('/customer') && target.pathname !== '/login'
      window.location.assign(isAdminPath ? `${target.pathname}${target.search}${target.hash}` : '/admin')
      return
    }

    // Scanner staff can only use the meal scanner, so always send them there.
    if (await signInScanner(username, password, rememberMe)) {
      setIsSigningIn(true)
      window.location.assign('/scanner')
      return
    }

    setIsSigningIn(true)
    const customer = await signInCustomer(username, password, rememberMe)
    if (customer.ok) {
      // A new member must replace their temporary password before anything else.
      if (customer.mustChangePassword) {
        window.location.assign('/set-password')
        return
      }
      const destination = requestedPath === '/customer' || requestedPath?.startsWith('/customer/')
        ? requestedPath
        : '/customer'
      window.location.assign(destination)
      return
    }

    setIsSigningIn(false)
    setMessage(customer.message ?? 'Incorrect username or password. Use the demo credentials shown below.')
  }

  function fillDemoAccount(account) {
    usernameRef.current.value = account.username
    passwordRef.current.value = account.password
    setMessage('')
    passwordRef.current.focus()
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-forest via-forest to-[#001b60] px-12 py-10 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between xl:px-16">
        <div aria-hidden="true" className="absolute -right-40 -top-40 size-[560px] rounded-full border border-white/10" />
        <div aria-hidden="true" className="absolute -right-20 -top-20 size-[400px] rounded-full border border-white/10" />
        <div aria-hidden="true" className="absolute -bottom-48 -left-32 size-[480px] rounded-full bg-accent/10 blur-3xl" />

        <Brand className="relative z-10 inline-flex w-fit items-center gap-2.5 text-[22px] font-bold tracking-[-1px] text-white no-underline" imageClassName="size-[36px] shrink-0 rounded-[10px] bg-white object-contain p-0.5" />

        <div className="relative z-10 max-w-[480px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-[1.2px] text-white/85">
            <span className="size-1.5 rounded-full bg-accent" />MEALS, MADE EASIER
          </span>
          <h1 className="mb-4 mt-6 text-[40px] font-semibold leading-[1.1] tracking-[-1.6px] xl:text-[46px]">Welcome back to Gatherly Event.</h1>
          <p className="m-0 max-w-[420px] text-base leading-7 text-white/75">Sign in to manage meal access, review check-ins and keep your service running smoothly.</p>

          <ul className="mt-8 grid list-none gap-4 p-0">
            {highlights.map((item) => (
              <li className="flex items-start gap-4" key={item.title}>
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/10 text-white"><Icon name={item.icon} size={19} /></span>
                <span>
                  <strong className="block text-[15px] font-semibold">{item.title}</strong>
                  <span className="mt-0.5 block text-sm leading-6 text-white/70">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 m-0 text-xs text-white/60">© Gatherly Event · Every Event. One Platform.</p>
      </section>

      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-12 xl:px-20">
        <div className="flex items-center justify-between gap-4">
          <span className="lg:hidden"><Brand className="inline-flex w-fit items-center gap-2.5 text-xl font-bold tracking-[-1px] text-ink no-underline" imageClassName="size-[32px] shrink-0 rounded-[10px] object-contain" /></span>
          <a className="ml-auto inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-muted no-underline transition hover:bg-white hover:text-forest" href="/">
            <span aria-hidden="true">←</span> Back to home
          </a>
        </div>

        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center py-10">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_12px_32px_-12px_rgb(0_45_115/14%)] sm:p-8">
            <span className="grid size-11 place-items-center rounded-xl bg-background text-forest"><Icon name="lock" size={20} /></span>
            <h2 className="mb-1.5 mt-5 text-[28px] font-semibold tracking-[-1px] text-ink">Sign in</h2>
            <p className="m-0 text-sm leading-6 text-muted">Enter your details to access your Gatherly Event account.</p>

            <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="mb-2 block text-sm font-medium text-ink" htmlFor="username">Username or email address</label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted"><Icon name="profile" size={18} /></span>
                  <input
                    aria-describedby={message ? 'login-error' : undefined}
                    aria-invalid={message ? true : undefined}
                    autoComplete="username"
                    className={`${inputClassName} pr-3.5`}
                    id="username"
                    name="username"
                    onChange={() => setMessage('')}
                    placeholder="you@example.com"
                    ref={usernameRef}
                    required
                    type="text"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className="block text-sm font-medium text-ink" htmlFor="password">Password</label>
                  <a className="text-sm font-medium text-forest no-underline transition hover:text-forest-dark hover:underline" href="/forgot-password">Forgot password?</a>
                </div>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted"><Icon name="lock" size={18} /></span>
                  <input
                    aria-describedby={message ? 'login-error' : undefined}
                    aria-invalid={message ? true : undefined}
                    autoComplete="current-password"
                    className={`${inputClassName} pr-12`}
                    id="password"
                    name="password"
                    onChange={() => setMessage('')}
                    placeholder="Enter your password"
                    ref={passwordRef}
                    required
                    type={showPassword ? 'text' : 'password'}
                  />
                  <button
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute inset-y-1 right-1 inline-flex w-10 items-center justify-center rounded-md text-muted transition hover:bg-background hover:text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-forest"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    <PasswordVisibilityIcon visible={showPassword} />
                  </button>
                </div>
              </div>

              <label className="inline-flex cursor-pointer select-none items-center gap-2.5 text-sm text-ink">
                <input className="size-4 cursor-pointer rounded accent-forest" name="remember" type="checkbox" />
                Keep me signed in
              </label>

              {message && (
                <p className="flex items-start gap-2.5 rounded-lg border border-danger-border bg-danger-soft px-3.5 py-3 text-sm text-danger" id="login-error" role="alert">
                  <span className="mt-px shrink-0"><Icon name="info" size={17} /></span>{message}
                </p>
              )}

              <button className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-forest text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgb(0_45_115/60%)] transition hover:bg-forest-dark hover:shadow-[0_10px_22px_-8px_rgb(0_45_115/70%)] active:translate-y-px disabled:cursor-wait disabled:opacity-80" disabled={isSigningIn} type="submit">
                {isSigningIn
                  ? <><span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Signing in…</>
                  : <>Sign in <span aria-hidden="true" className="transition group-hover:translate-x-0.5">→</span></>}
              </button>
            </form>
          </div>

          <section aria-labelledby="demo-accounts-title" className="mt-5 rounded-2xl border border-dashed border-border bg-white/60 p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="m-0 text-sm font-semibold text-ink" id="demo-accounts-title">Demo accounts</h3>
              <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-muted">Preview only</span>
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {demoAccounts.map((account) => (
                <button
                  aria-label={`Fill in the ${account.role.toLowerCase()} demo account`}
                  className="group rounded-lg border border-border bg-white p-3 text-left transition hover:-translate-y-px hover:border-forest/40 hover:shadow-[0_6px_16px_-8px_rgb(0_45_115/25%)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  key={account.role}
                  onClick={() => fillDemoAccount(account)}
                  type="button"
                >
                  <span className="flex items-center justify-between text-xs font-semibold text-forest">{account.role}<span className="text-muted transition group-hover:text-forest">Use →</span></span>
                  <code className="mt-1.5 block truncate text-xs text-ink">{account.username}</code>
                  <code className="mt-0.5 block text-xs text-muted">{account.password}</code>
                </button>
              ))}
            </div>
            <p className="mb-0 mt-3 text-xs leading-5 text-muted">Demo sign-in is stored in this browser only. Connect an authentication service for production use.</p>
          </section>

          <p className="mb-0 mt-6 text-center text-sm text-muted">
            New to Gatherly Event? <a className="font-semibold text-forest no-underline transition hover:text-forest-dark hover:underline" href="/">Learn about the platform</a>
          </p>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
