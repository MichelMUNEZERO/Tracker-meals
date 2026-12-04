import { useState } from 'react'

function MealIcon({ size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" />
      <path d="M8.5 12h7" />
    </svg>
  )
}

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
    const email = String(formData.get('email') ?? '').trim().toLowerCase()
    const password = String(formData.get('password') ?? '')

    if (email === 'admin@trackers.com' && password === 'admin123') {
      window.location.assign('/admin')
      return
    }

    setMessage('Incorrect email or password. Use the demo credentials shown below.')
  }

  return (
    <main className="grid min-h-screen bg-[#f7f8f5] lg:grid-cols-2">
      <section className="relative hidden min-h-screen overflow-hidden bg-forest px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-32 -top-32 size-[520px] rounded-full border border-white/10" />
        <div className="absolute -right-16 -top-16 size-[390px] rounded-full border border-white/10" />
        <a className="relative z-10 inline-flex w-fit items-center gap-2.5 text-[22px] font-bold tracking-[-1px] text-white no-underline" href="/">
          <span className="grid size-[35px] place-items-center rounded-[10px] bg-white/15"><MealIcon /></span>
          mytrack<span className="text-[#e7aa7e]">.</span>
        </a>
        <div className="relative z-10 max-w-[500px]">
          <span className="text-[10px] font-bold tracking-[1.8px] text-[#c2dbc7]">MEALS, MADE EASIER</span>
          <h1 className="mb-5 mt-5 text-5xl font-semibold leading-[1.1] tracking-[-2.8px] xl:text-[60px]">Welcome back<br />to better tracking.</h1>
          <p className="max-w-[420px] text-[15px] leading-7 text-[#d1e0d4]">Sign in to manage meal access, review check-ins, and keep your service running smoothly.</p>
        </div>
        <p className="relative z-10 text-xs text-[#c2dbc7]">Thoughtful meal tracking, made simple.</p>
      </section>

      <section className="flex min-h-screen flex-col px-5 py-7 sm:px-10 lg:px-12 xl:px-20">
        <a className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#607068] no-underline hover:text-forest lg:hidden" href="/">
          <span aria-hidden="true">←</span> Back to home
        </a>
        <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col justify-center py-12">
          <a className="mb-10 inline-flex w-fit items-center gap-2.5 text-xl font-bold tracking-[-1px] text-ink no-underline lg:mb-12" href="/">
            <span className="grid size-[34px] place-items-center rounded-[10px] bg-forest text-white"><MealIcon size={19} /></span>
            mytrack<span className="text-peach">.</span>
          </a>
          <span className="text-[10px] font-bold tracking-[1.6px] text-forest">YOUR MEAL SERVICE, IN FOCUS</span>
          <h2 className="mb-2 mt-3 text-3xl font-semibold tracking-[-1.4px] text-ink sm:text-[36px]">Welcome back</h2>
          <p className="mb-8 text-sm leading-6 text-muted">Enter your details to sign in to your account.</p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#34443a]" htmlFor="email">Email address</label>
              <input
                autoComplete="email"
                className="h-12 w-full rounded-md border border-[#dce4dc] bg-white px-3.5 text-sm text-ink outline-none transition placeholder:text-[#9aa39c] focus:border-forest focus:ring-2 focus:ring-forest/10"
                id="email"
                name="email"
                onChange={() => setMessage('')}
                placeholder="you@example.com"
                required
                type="email"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#34443a]" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  autoComplete="current-password"
                  className="h-12 w-full rounded-md border border-[#dce4dc] bg-white py-3 pl-3.5 pr-12 text-sm text-ink outline-none transition placeholder:text-[#9aa39c] focus:border-forest focus:ring-2 focus:ring-forest/10"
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
                  className="absolute inset-y-0 right-0 inline-flex w-11 items-center justify-center rounded-r-md text-[#718078] transition hover:text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-forest"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  <PasswordVisibilityIcon visible={showPassword} />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 text-xs">
              <label className="inline-flex items-center gap-2 text-[#607068]">
                <input className="size-4 accent-forest" name="remember" type="checkbox" />
                Remember me
              </label>
              <a className="text-forest no-underline hover:text-forest-dark" href="/forgot-password">Forgot password?</a>
            </div>
            <button className="inline-flex h-12 w-full items-center justify-center rounded-md bg-forest text-sm font-semibold text-white transition hover:bg-forest-dark" type="submit">
              Sign in
            </button>
            {message && <p className="rounded-md border border-[#f1d8c6] bg-[#fff7f0] px-3.5 py-3 text-sm text-[#8a5638]" role="alert">{message}</p>}
          </form>

          <section aria-label="Demo login credentials" className="mt-4 rounded-md border border-[#d5e2d7] bg-white px-4 py-3.5">
            <h3 className="m-0 text-xs font-semibold text-forest">Demo login credentials</h3>
            <p className="mb-0 mt-2 text-xs text-[#607068]">Email: <code className="font-medium text-ink">admin@trackers.com</code></p>
            <p className="mb-0 mt-1.5 text-xs text-[#607068]">Password: <code className="font-medium text-ink">admin123</code></p>
            <a className="mt-3 inline-flex text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/customer">Preview the customer dashboard →</a>
          </section>

          <p className="mt-8 border-t border-[#e5e9e4] pt-6 text-center text-sm text-muted">
            New to MyTrack? <a className="font-semibold text-forest no-underline hover:text-forest-dark" href="/">Learn about the platform</a>
          </p>
        </div>
        <p className="text-center text-xs text-[#8b958e]">© MyTrack. Thoughtful meal tracking, made simple.</p>
      </section>
    </main>
  )
}

export default LoginPage
