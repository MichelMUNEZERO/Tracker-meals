import { useState } from 'react'

function MealIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" />
      <path d="M8.5 12h7" />
    </svg>
  )
}

function ForgotPassword() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Password recovery is not connected yet. No reset email has been sent.')
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#f7f8f5] px-5 py-10 text-ink">
      <section className="w-full max-w-[430px] rounded-xl border border-[#e9ede8] bg-white p-6 shadow-sm sm:p-8">
        <a className="mb-9 inline-flex items-center gap-2.5 text-xl font-bold tracking-[-1px] text-ink no-underline" href="/">
          <span className="grid size-[34px] place-items-center rounded-[10px] bg-forest text-white"><MealIcon /></span>
          mytrack<span className="text-peach">.</span>
        </a>
        <span className="text-[10px] font-bold tracking-[1.6px] text-forest">ACCOUNT RECOVERY</span>
        <h1 className="mb-2 mt-3 text-[28px] font-semibold tracking-[-1.2px]">Forgot password?</h1>
        <p className="mb-6 text-sm leading-6 text-muted">Enter the email address linked to your account to start recovering access.</p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#34443a]" htmlFor="recovery-email">Email address</label>
            <input autoComplete="email" className="h-12 w-full rounded-md border border-[#dce4dc] bg-white px-3.5 text-sm text-ink outline-none transition placeholder:text-[#9aa39c] focus:border-forest focus:ring-2 focus:ring-forest/10" id="recovery-email" name="email" placeholder="you@example.com" required type="email" />
          </div>
          <button className="inline-flex h-12 w-full items-center justify-center rounded-md bg-forest text-sm font-semibold text-white transition hover:bg-forest-dark" type="submit">Send reset link</button>
          {message && <p className="mb-0 rounded-md border border-[#f1d8c6] bg-[#fff7f0] px-3.5 py-3 text-sm text-[#8a5638]" role="alert">{message}</p>}
        </form>

        <div className="mt-5 rounded-md border border-[#f1dfca] bg-[#fff8ef] px-3.5 py-3 text-[10px] leading-[1.7] text-[#805e35]" role="note">
          This frontend preview is not connected to an authentication service. Password reset requests cannot be sent yet.
        </div>
        <a className="mt-6 inline-flex w-full items-center justify-center rounded-md py-2 text-sm font-semibold text-forest no-underline hover:text-forest-dark" href="/login">Back to sign in</a>
      </section>
    </main>
  )
}

export default ForgotPassword