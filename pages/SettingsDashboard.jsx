import { useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import { getAdminProfile, getProfileInitials, saveAdminProfile } from '../src/services/adminProfile'
import { signOutAdmin } from '../src/services/adminAuth'

function SettingsDashboard() {
  const [profile, setProfile] = useState(getAdminProfile)
  const [profileMessage, setProfileMessage] = useState('')
  const [messageIsError, setMessageIsError] = useState(false)

  function handleImageChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setProfileMessage('Choose an image file to upload.')
      setMessageIsError(true)
      return
    }

    if (file.size > 1024 * 1024) {
      setProfileMessage('Choose an image smaller than 1 MB.')
      setMessageIsError(true)
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfile((currentProfile) => ({ ...currentProfile, avatar: reader.result }))
        setProfileMessage('')
        setMessageIsError(false)
      }
    }
    reader.onerror = () => {
      setProfileMessage('The image could not be read. Please try another file.')
      setMessageIsError(true)
    }
    reader.readAsDataURL(file)
  }

  function handleProfileSave(event) {
    event.preventDefault()
    const updatedProfile = {
      ...profile,
      displayName: profile.displayName.trim(),
      username: profile.username.trim().replace(/^@/, ''),
    }

    if (!updatedProfile.displayName) {
      setProfileMessage('Enter a display name.')
      setMessageIsError(true)
      return
    }

    if (!/^[A-Za-z0-9._]{3,30}$/.test(updatedProfile.username)) {
      setProfileMessage('Use 3–30 letters, numbers, dots, or underscores for your username.')
      setMessageIsError(true)
      return
    }

    try {
      saveAdminProfile(updatedProfile)
      setProfile(updatedProfile)
      setProfileMessage('Profile settings saved on this browser.')
      setMessageIsError(false)
    } catch {
      setProfileMessage('Could not save profile settings in this browser. Check available storage and try again.')
      setMessageIsError(true)
    }
  }

  return (
    <AdminLayout title="Settings" profile={profile}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">YOUR ACCOUNT</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Settings</h1>
          <p className="m-0 text-[12px] text-muted">Manage your profile details and account security.</p>
        </div>

        <section className="mt-6 settings-section rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="border-b border-border pb-4">
            <h2 className="m-0 text-[14px] font-semibold">Profile information</h2>
            <p className="mb-0 mt-1.5 text-xs text-muted">Update the name and photo shown in your admin workspace.</p>
          </div>
          <form className="mt-5" onSubmit={handleProfileSave}>
            <div className="mb-6 flex flex-wrap items-center gap-4">
              {profile.avatar ? <img alt="Profile preview" className="size-[68px] rounded-full border border-border object-cover" src={profile.avatar} /> : <span className="grid size-[68px] place-items-center rounded-full bg-background text-lg font-semibold text-forest">{getProfileInitials(profile.displayName || 'Jordan Mutesi')}</span>}
              <div>
                <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-border bg-white px-3 text-xs font-semibold text-forest transition hover:bg-background">
                  <Icon name="upload" size={14} /> Upload profile photo
                  <input accept="image/*" className="sr-only" onChange={handleImageChange} type="file" />
                </label>
                <p className="mb-0 mt-2 text-xs text-muted">Image file, up to 1 MB.</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold text-primary" htmlFor="display-name">Display name</label>
                <input autoComplete="name" className="h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="display-name" onChange={(event) => setProfile((currentProfile) => ({ ...currentProfile, displayName: event.target.value }))} required value={profile.displayName} />
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold text-primary" htmlFor="username">Username</label>
                <input autoComplete="username" className="h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="username" maxLength={30} minLength={3} onChange={(event) => setProfile((currentProfile) => ({ ...currentProfile, username: event.target.value }))} pattern="[A-Za-z0-9._]+" required value={profile.username} />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className={`m-0 text-xs ${messageIsError ? 'text-danger' : 'text-primary'}`} role={messageIsError ? 'alert' : 'status'}>{profileMessage || 'Profile changes are saved in this browser only.'}</p>
              <button className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-xs font-semibold text-white transition hover:bg-forest-dark" type="submit">Save profile</button>
            </div>
          </form>
        </section>

        <section className="mt-5 settings-section rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="border-b border-border pb-4">
            <h2 className="m-0 text-[14px] font-semibold">Change password</h2>
            <p className="mb-0 mt-1.5 text-xs text-muted">Password updates require a secure authentication service.</p>
          </div>
          <div className="mt-4 rounded-md border border-danger-border bg-danger-soft px-3.5 py-3 text-xs leading-[1.7] text-danger" role="note">
            Password changes are unavailable in this preview because sign-in is not connected. Don’t enter your current password here. Connect an authentication service to enable secure password updates.
          </div>
          <fieldset className="mt-5 grid gap-4 sm:grid-cols-2" disabled>
            <legend className="sr-only">Password change fields</legend>
            <div>
              <label className="mb-2 block text-xs font-semibold text-primary" htmlFor="current-password">Current password</label>
              <input autoComplete="current-password" className="h-10 w-full rounded-md border border-border bg-background px-3 text-[13px] text-muted" id="current-password" type="password" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold text-primary" htmlFor="new-password">New password</label>
              <input autoComplete="new-password" className="h-10 w-full rounded-md border border-border bg-background px-3 text-[13px] text-muted" id="new-password" type="password" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold text-primary" htmlFor="confirm-password">Confirm new password</label>
              <input autoComplete="new-password" className="h-10 w-full rounded-md border border-border bg-background px-3 text-[13px] text-muted" id="confirm-password" type="password" />
            </div>
          </fieldset>
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="m-0 text-[14px] font-semibold">Sign out</h2>
              <p className="mb-0 mt-1.5 text-xs text-muted">Return to the sign-in page. Authentication is not connected in this preview.</p>
            </div>
            <button className="inline-flex h-9 items-center rounded-md border border-danger-border px-4 text-xs font-semibold text-danger transition hover:bg-background" onClick={() => { signOutAdmin(); window.location.assign('/login') }} type="button">Log out</button>
          </div>
        </section>

        <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · Account settings</footer>
      </main>
    </AdminLayout>
  )
}

export default SettingsDashboard
