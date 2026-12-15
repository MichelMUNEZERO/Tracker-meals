import { useState } from 'react'
import Brand from '../src/components/common/Brand'
import { signInAdmin } from '../src/services/adminAuth'
import { signInCustomer } from '../src/services/customerAuth'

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

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const username = String(formData.get('username') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const rememberMe = formData.get('remember') === 'on'

    const requestedPath = new URLSearchParams(window.location.search).get('redirect')

    if (signInAdmin(username, password, rememberMe)) {
      const target = requestedPath ? new URL(requestedPath, window.location.origin) : null
      const isAdminPath = target?.origin === window.location.origin
        && !target.pathname.startsWith('/customer') && target.pathname !== '/login'
      window.location.assign(isAdminPath ? `${target.pathname}${target.search}${target.hash}` : '/admin')
      return
    }

    if (signInCustomer(username, password, rememberMe)) {
      const destination = requestedPath === '/customer' || requestedPath?.startsWith('/customer/')
        ? requestedPath
        : '/customer'
      window.location.assign(destination)
      return
    }

    setMessage('Incorrect username or password. Use the demo credentials shown below.')
  }

  return (
    <main className="grid min-h-screen bg-[#f8f9fa] lg:grid-cols-2">
      <section className="relative hidden min-h-screen overflow-hidden bg-forest px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-32 -top-32 size-[520px] rounded-full border border-white/10" />
        <div className="absolute -right-16 -top-16 size-[390px] rounded-full border border-white/10" />
        <Brand className="relative z-10 inline-flex w-fit items-center gap-2.5 text-[22px] font-bold tracking-[-1px] text-white no-underline" imageClassName="size-[35px] shrink-0 rounded-[10px] object-contain" />
        <div className="relative z-10 max-w-[500px]">
          <span className="text-[10px] font-bold tracking-[1.8px] text-[#e9ecef]">MEALS, MADE EASIER</span>
          <h1 className="mb-5 mt-5 text-5xl font-semibold leading-[1.1] tracking-[-2.8px] xl:text-[60px]">Welcome back<br />to better tracking.</h1>
          <p className="max-w-[420px] text-[15px] leading-7 text-[#666666]">Sign in to manage meal access, review check-ins, and keep your service running smoothly.</p>
        </div>
        <p className="relative z-10 text-xs text-[#e9ecef]">Thoughtful meal tracking, made simple.</p>
      </section>

      <section className="flex min-h-screen flex-col px-5 py-7 sm:px-10 lg:px-12 xl:px-20">
        <a className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#2c3e50] no-underline hover:text-forest lg:hidden" href="/">
          <span aria-hidden="true">←</span> Back to home
        </a>
        <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col justify-center py-12">
          <Brand className="mb-10 inline-flex w-fit items-center gap-2.5 text-xl font-bold tracking-[-1px] text-ink no-underline lg:mb-12" imageClassName="size-[34px] shrink-0 rounded-[10px] object-contain" />
          <span className="text-[10px] font-bold tracking-[1.6px] text-forest">YOUR MEAL SERVICE, IN FOCUS</span>
          <h2 className="mb-2 mt-3 text-3xl font-semibold tracking-[-1.4px] text-ink sm:text-[36px]">Welcome back</h2>
          <p className="mb-8 text-sm leading-6 text-muted">Enter your details to sign in to your account.</p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#333333]" htmlFor="username">Username or email address</label>
              <input
                autoComplete="username"
                className="h-12 w-full rounded-md border border-[#dee2e6] bg-white px-3.5 text-sm text-ink outline-none transition placeholder:text-[#666666] focus:border-forest focus:ring-2 focus:ring-forest/10"
                id="username"
                name="username"
                onChange={() => setMessage('')}
                placeholder="Enter your username"
                required
                type="text"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#333333]" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  autoComplete="current-password"
                  className="h-12 w-full rounded-md border border-[#dee2e6] bg-white py-3 pl-3.5 pr-12 text-sm text-ink outline-none transition placeholder:text-[#666666] focus:border-forest focus:ring-2 focus:ring-forest/10"
                  id="password"
                  name="password"
                  onChange={() => setMessage('')}
                  placeholder="Enter your password"
                  required
                  type={showPassword ? 'text' : 'password'}
                />
                <button
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 inline-flex w-11 items-center justify-center rounded-r-md text-[#666666] transition hover:text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-forest"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  <PasswordVisibilityIcon visible={showPassword} />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 text-xs">
              <label className="inline-flex items-center gap-2 text-[#2c3e50]">
                <input className="size-4 accent-forest" name="remember" type="checkbox" />
                Remember me
              </label>
              <a className="text-forest no-underline hover:text-forest-dark" href="/forgot-password">Forgot password?</a>
            </div>
            <button className="inline-flex h-12 w-full items-center justify-center rounded-md bg-forest text-sm font-semibold text-white transition hover:bg-forest-dark" type="submit">
              Sign in
            </button>
            {message && <p className="rounded-md border border-[#f5c6cb] bg-[#fdecea] px-3.5 py-3 text-sm text-[#b42318]" role="alert">{message}</p>}
          </form>

          <section aria-label="Demo login credentials" className="mt-4 rounded-md border border-[#dee2e6] bg-white px-4 py-3.5">
            <h3 className="m-0 text-xs font-semibold text-forest">Frontend demo accounts</h3>
            <p className="mb-0 mt-2 text-xs font-semibold text-[#2c3e50]">Customer</p>
            <p className="mb-0 mt-1 text-xs text-[#2c3e50]">Username: <code className="font-medium text-ink">amara.n</code></p>
            <p className="mb-0 mt-1 text-xs text-[#2c3e50]">Password: <code className="font-medium text-ink">customer123</code></p>
            <p className="mb-0 mt-3 text-xs font-semibold text-[#2c3e50]">Admin</p>
            <p className="mb-0 mt-1 text-xs text-[#2c3e50]">Email: <code className="font-medium text-ink">admin@trackers.com</code></p>
            <p className="mb-0 mt-1 text-xs text-[#2c3e50]">Password: <code className="font-medium text-ink">admin123</code></p>
            <p className="mb-0 mt-3 text-[10px] leading-5 text-[#666666]">Demo sign-in is stored in this browser only; connect an authentication service for production use.</p>
          </section>

          <p className="mt-8 border-t border-[#dee2e6] pt-6 text-center text-sm text-muted">
            New to Kamuta Ltd? <a className="font-semibold text-forest no-underline hover:text-forest-dark" href="/">Learn about the platform</a>
          </p>
        </div>
        <p className="text-center text-xs text-[#666666]">© Kamuta Ltd. Thoughtful meal tracking, made simple.</p>
      </section>
    </main>
  )
}

export default LoginPage
