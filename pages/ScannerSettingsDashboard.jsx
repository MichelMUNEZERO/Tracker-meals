import { useState } from 'react'
import ScannerLayout from '../src/components/layout/ScannerLayout'
import Icon from '../src/components/common/Icon'
import { validateNewPassword } from '../src/services/customerAuth'
import { changeScannerPassword, getScannerProfile, saveScannerProfile, signOutScanner } from '../src/services/scannerAuth'

const inputClassName = 'h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10'
const labelClassName = 'mb-2 block text-xs font-semibold text-primary'

function Message({ text, isError }) {
  if (!text) return null
  return <p className={`m-0 text-xs ${isError ? 'text-danger' : 'text-primary'}`} role={isError ? 'alert' : 'status'}>{text}</p>
}

// Scanner staff update their own photo, name, phone number and password.
// Opened at /scanner#settings.
function ScannerSettingsDashboard() {
  const [profile, setProfile] = useState(getScannerProfile)
  const [profileMessage, setProfileMessage] = useState({ text: '', isError: false })
  const [photoMessage, setPhotoMessage] = useState({ text: '', isError: false })
  const [passwords, setPasswords] = useState({ current: '', next: '', confirmation: '' })
  const [passwordMessage, setPasswordMessage] = useState({ text: '', isError: false })
  const [isSavingPassword, setIsSavingPassword] = useState(false)

  function savePhoto(avatar, successText) {
    try {
      saveScannerProfile({ ...getScannerProfile(), avatar })
      setProfile((current) => ({ ...current, avatar }))
      setPhotoMessage({ text: successText, isError: false })
    } catch (error) {
      console.error('Unable to save the scanner profile photo.', error)
      setPhotoMessage({ text: 'Could not save your photo in this browser. Check available storage and try again.', isError: true })
    }
  }

  function handleImageChange(event) {
    const input = event.currentTarget
    const file = input.files?.[0]
    input.value = ''
    if (!file) return

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setPhotoMessage({ text: 'Choose a JPG, PNG, or WebP image.', isError: true })
      return
    }
    if (file.size > 1024 * 1024) {
      setPhotoMessage({ text: 'Choose an image smaller than 1 MB.', isError: true })
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') savePhoto(reader.result, 'Profile photo saved.')
      else setPhotoMessage({ text: 'The image could not be read. Please try another file.', isError: true })
    }
    reader.onerror = () => setPhotoMessage({ text: 'The image could not be read. Please try another file.', isError: true })
    reader.readAsDataURL(file)
  }

  function handleProfileSave(event) {
    event.preventDefault()
    const updated = { ...profile, name: profile.name.trim(), phone: profile.phone.trim() }

    if (!updated.name) {
      setProfileMessage({ text: 'Enter your full name.', isError: true })
      return
    }
    if (updated.phone && !/^\+?[\d\s()-]{7,20}$/.test(updated.phone)) {
      setProfileMessage({ text: 'Enter a valid phone number, for example +250 788 123 456.', isError: true })
      return
    }

    try {
      saveScannerProfile(updated)
      setProfile(updated)
      setProfileMessage({ text: 'Your information was saved.', isError: false })
    } catch (error) {
      console.error('Unable to save the scanner profile.', error)
      setProfileMessage({ text: 'Could not save your information in this browser. Check available storage and try again.', isError: true })
    }
  }

  async function handlePasswordSave(event) {
    event.preventDefault()
    if (!passwords.current) {
      setPasswordMessage({ text: 'Enter your current password.', isError: true })
      return
    }
    const problem = validateNewPassword(passwords.next, passwords.confirmation)
    if (problem) {
      setPasswordMessage({ text: problem, isError: true })
      return
    }

    setIsSavingPassword(true)
    try {
      const error = await changeScannerPassword(passwords.current, passwords.next)
      if (error) {
        setPasswordMessage({ text: error, isError: true })
      } else {
        setPasswords({ current: '', next: '', confirmation: '' })
        setPasswordMessage({ text: 'Your password was changed. Use the new one next time you sign in.', isError: false })
      }
    } catch (error) {
      console.error('Unable to change the scanner password.', error)
      setPasswordMessage({ text: 'Your password could not be saved. Please try again.', isError: true })
    } finally {
      setIsSavingPassword(false)
    }
  }

  function updatePassword(field) {
    return (event) => {
      setPasswords((current) => ({ ...current, [field]: event.target.value }))
      setPasswordMessage({ text: '', isError: false })
    }
  }

  return (
    <ScannerLayout title="Settings" note={{ title: 'YOUR USERNAME', text: 'Your email address is your username. Ask an administrator if it needs to change.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">YOUR ACCOUNT</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Settings</h1>
          <p className="m-0 text-[12px] text-muted">Update your details and keep your account secure.</p>
        </div>

        <section aria-labelledby="scanner-photo-heading" className="settings-section mt-6 rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="border-b border-border pb-4">
            <h2 className="m-0 text-[14px] font-semibold" id="scanner-photo-heading">Profile photo</h2>
            <p className="mb-0 mt-1.5 text-xs text-muted">Shown next to your name in the sidebar.</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            {profile.avatar
              ? <img alt={`${profile.name}'s profile preview`} className="size-[68px] rounded-full border border-border object-cover" src={profile.avatar} />
              : <span className="grid size-[68px] place-items-center rounded-full border border-border bg-background text-forest"><Icon name="profile" size={26} /></span>}
            <div>
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-border bg-white px-3 text-xs font-semibold text-forest transition focus-within:ring-2 focus-within:ring-forest/20 hover:bg-background">
                  <Icon name="upload" size={14} />{profile.avatar ? 'Change photo' : 'Upload photo'}
                  <input accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleImageChange} type="file" />
                </label>
                {profile.avatar && (
                  <button className="inline-flex h-9 items-center rounded-md border border-danger-border px-3 text-xs font-semibold text-danger transition hover:bg-danger-soft" onClick={() => savePhoto('', 'Profile photo removed.')} type="button">Remove</button>
                )}
              </div>
              <p className="mb-0 mt-2 text-xs text-muted">JPG, PNG, or WebP. Maximum file size: 1 MB.</p>
            </div>
          </div>
          {photoMessage.text && <div className="mt-4"><Message {...photoMessage} /></div>}
        </section>

        <section aria-labelledby="scanner-profile-heading" className="settings-section mt-5 rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="border-b border-border pb-4">
            <h2 className="m-0 text-[14px] font-semibold" id="scanner-profile-heading">Account information</h2>
            <p className="mb-0 mt-1.5 text-xs text-muted">Your name and contact details.</p>
          </div>
          <form className="mt-5" noValidate onSubmit={handleProfileSave}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClassName} htmlFor="scanner-name">Full name</label>
                <input autoComplete="name" className={inputClassName} id="scanner-name" maxLength={100} onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))} required value={profile.name} />
              </div>
              <div>
                <label className={labelClassName} htmlFor="scanner-phone">Phone number <span className="font-normal text-muted">(optional)</span></label>
                <input autoComplete="tel" className={inputClassName} id="scanner-phone" inputMode="tel" maxLength={20} onChange={(event) => setProfile((current) => ({ ...current, phone: event.target.value }))} placeholder="+250 788 123 456" type="tel" value={profile.phone} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClassName} htmlFor="scanner-email">Email address</label>
                <input aria-describedby="scanner-email-hint" className="h-10 w-full rounded-md border border-border bg-background px-3 text-[13px] text-muted outline-none" id="scanner-email" readOnly type="email" value={profile.email} />
                <p className="mb-0 mt-1.5 text-xs text-muted" id="scanner-email-hint">This is your username. Ask an administrator to change it.</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <Message text={profileMessage.text || 'Changes are saved in this browser only.'} isError={profileMessage.isError} />
              <button className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-xs font-semibold text-white transition hover:bg-forest-dark" type="submit">Save changes</button>
            </div>
          </form>
        </section>

        <section aria-labelledby="scanner-password-heading" className="settings-section mt-5 rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="border-b border-border pb-4">
            <h2 className="m-0 text-[14px] font-semibold" id="scanner-password-heading">Password</h2>
            <p className="mb-0 mt-1.5 text-xs text-muted">Use at least 8 characters, with letters and numbers.</p>
          </div>
          <form className="mt-5" noValidate onSubmit={handlePasswordSave}>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClassName} htmlFor="scanner-current-password">Current password</label>
                <input autoComplete="current-password" className={inputClassName} id="scanner-current-password" onChange={updatePassword('current')} required type="password" value={passwords.current} />
              </div>
              <div>
                <label className={labelClassName} htmlFor="scanner-new-password">New password</label>
                <input autoComplete="new-password" className={inputClassName} id="scanner-new-password" onChange={updatePassword('next')} required type="password" value={passwords.next} />
              </div>
              <div>
                <label className={labelClassName} htmlFor="scanner-confirm-password">Confirm new password</label>
                <input autoComplete="new-password" className={inputClassName} id="scanner-confirm-password" onChange={updatePassword('confirmation')} required type="password" value={passwords.confirmation} />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <Message {...passwordMessage} />
              <button className="ml-auto inline-flex h-9 items-center gap-2 rounded-md border border-border bg-white px-4 text-xs font-semibold text-forest transition hover:bg-background disabled:cursor-wait disabled:opacity-70" disabled={isSavingPassword} type="submit">
                <Icon name="lock" size={14} />{isSavingPassword ? 'Saving…' : 'Change password'}
              </button>
            </div>
          </form>
        </section>

        <section aria-labelledby="scanner-signout-heading" className="mt-5 rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="m-0 text-[14px] font-semibold" id="scanner-signout-heading">Sign out</h2>
              <p className="mb-0 mt-1.5 text-xs text-muted">Leave the scanner workspace on this device.</p>
            </div>
            <button className="inline-flex h-9 items-center justify-center rounded-md border border-danger-border px-4 text-xs font-semibold text-danger transition hover:bg-danger-soft" onClick={() => { signOutScanner(); window.location.assign('/login') }} type="button">Sign out</button>
          </div>
        </section>

        <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · Scanner workspace</footer>
      </main>
    </ScannerLayout>
  )
}

export default ScannerSettingsDashboard
