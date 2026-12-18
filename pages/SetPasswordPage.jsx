import { useState } from 'react'
import Brand from '../src/components/common/Brand'
import Icon from '../src/components/common/Icon'
import { customerMustChangePassword, getSignedInMember, setCustomerPassword, signOutCustomer, validateNewPassword } from '../src/services/customerAuth'

const inputClassName = 'h-12 w-full rounded-lg border border-border bg-white px-3.5 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:ring-2 focus:ring-forest/10'

const rules = [
  { label: 'At least 8 characters', test: (password) => password.length >= 8 },
  { label: 'Letters and numbers', test: (password) => /[A-Za-z]/.test(password) && /\d/.test(password) },
]

// First sign-in: a new member replaces their temporary password before they
// can open their dashboard. Also reachable later to change the password.
function SetPasswordPage() {
  const [member] = useState(getSignedInMember)
  const [isFirstSignIn] = useState(customerMustChangePassword)
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const problem = validateNewPassword(password, confirmation)
    if (problem) {
      setError(problem)
      return
    }

    setIsSaving(true)
    try {
      await setCustomerPassword(password)
      window.location.assign('/customer')
    } catch (saveError) {
      setError(saveError.message || 'Your password could not be saved. Please try again.')
      setIsSaving(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 py-10 text-ink">
      <div className="w-full max-w-[440px]">
        <div className="mb-6 flex justify-center"><Brand /></div>
        <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_12px_32px_-12px_rgb(16_24_40/14%)] sm:p-8">
          <span className="grid size-11 place-items-center rounded-xl bg-background text-forest"><Icon name="lock" size={20} /></span>
          <h1 className="mb-1.5 mt-5 text-[26px] font-semibold tracking-[-1px]">{isFirstSignIn ? 'Set your password' : 'Change your password'}</h1>
          <p className="m-0 text-sm leading-6 text-muted">
            {isFirstSignIn
              ? <>Welcome{member ? `, ${member.name.split(' ')[0]}` : ''}. Replace your temporary password to activate your account. You will use the new password from now on.</>
              : 'Choose a new password for your account.'}
          </p>
          {member && <p className="mb-0 mt-4 rounded-md bg-background px-3 py-2.5 text-xs text-muted">Username: <strong className="font-semibold text-ink">{member.email}</strong></p>}

          <form className="mt-6 space-y-4" noValidate onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-medium" htmlFor="new-password">New password</label>
              <input aria-describedby="password-rules" autoComplete="new-password" className={inputClassName} id="new-password" onChange={(event) => { setPassword(event.target.value); setError('') }} required type="password" value={password} />
              <ul className="m-0 mt-2 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-xs" id="password-rules">
                {rules.map((rule) => {
                  const passed = rule.test(password)
                  return <li className={`inline-flex items-center gap-1.5 ${passed ? 'text-success' : 'text-muted'}`} key={rule.label}><span className={`grid size-3.5 place-items-center rounded-full ${passed ? 'bg-success-soft' : 'bg-background'}`}>{passed && <Icon name="check" size={10} />}</span>{rule.label}</li>
                })}
              </ul>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium" htmlFor="confirm-password">Confirm new password</label>
              <input autoComplete="new-password" className={inputClassName} id="confirm-password" onChange={(event) => { setConfirmation(event.target.value); setError('') }} required type="password" value={confirmation} />
            </div>

            {error && <p className="m-0 flex items-start gap-2.5 rounded-lg border border-danger-border bg-danger-soft px-3.5 py-3 text-sm text-danger" role="alert"><span className="mt-px shrink-0"><Icon name="info" size={17} /></span>{error}</p>}

            <button className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-forest text-sm font-semibold text-white transition hover:bg-forest-dark disabled:cursor-wait disabled:opacity-80" disabled={isSaving} type="submit">
              {isSaving ? 'Saving…' : isFirstSignIn ? 'Activate my account' : 'Save new password'}
            </button>
          </form>
        </div>
        <p className="mb-0 mt-5 text-center text-sm text-muted">
          Not you? <button className="border-0 bg-transparent p-0 font-semibold text-forest hover:text-forest-dark hover:underline" onClick={() => { signOutCustomer(); window.location.assign('/login') }} type="button">Sign out</button>
        </p>
        <p className="mb-0 mt-3 text-center text-xs text-muted">Frontend preview: the new password is kept as a hash in this browser until the backend handles sign-in.</p>
      </div>
    </main>
  )
}

export default SetPasswordPage
