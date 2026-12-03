import { useState } from 'react'
import { getAdminProfile, getProfileInitials, saveAdminProfile } from '../src/services/adminProfile'
import WorkspaceMobileMenu from '../src/components/layout/WorkspaceMobileMenu'
import SidebarCollapseToggle from '../src/components/layout/SidebarCollapseToggle'

function Icon({ name, size = 20 }) {
  const paths = {
    meal: <><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" /><path d="M8.5 12h7" /></>,
    overview: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
    scanner: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
    members: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    bulkImport: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></>,
    programs: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h10M7 12h6M7 16h3" /></>,
    reports: <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 6-7" /></>,
    notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m17 8-5-5-5 5M12 3v12" /></>,
  }

  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      {paths[name]}
    </svg>
  )
}

function Brand() {
  return (
    <a aria-label="MyTrack home" className="hidden items-center gap-2.5 text-[21px] font-bold tracking-[-1px] text-ink no-underline lg:inline-flex" href="/">
      <span className="grid size-[34px] place-items-center rounded-[10px] bg-forest text-white"><Icon name="meal" size={20} /></span>
      mytrack<span className="text-peach">.</span>
    </a>
  )
}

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
    <div className="min-h-screen bg-[#f7f8f5] text-ink">
      <aside className="workspace-sidebar fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#e9ede8] bg-white px-5 py-6 lg:flex">
        <Brand />
        <SidebarCollapseToggle />
        <div className="mb-3 mt-10 px-3 text-[9px] font-bold tracking-[1.4px] text-[#a0a9a2]">WORKSPACE</div>
        <nav aria-label="Admin navigation" className="space-y-1">
          {[
            { label: 'Overview', icon: 'overview', href: '/admin' },
            { label: 'Scanner', icon: 'scanner', href: '/scanner' },
            { label: 'Meal activity', icon: 'activity', href: '/activity' },
            { label: 'Members', icon: 'members', href: '/members' },
            { label: 'Users', icon: 'members', href: '/users' },
            { label: 'Import members', icon: 'bulkImport', href: '/imports' },
            { label: 'Programs', icon: 'programs', href: '/programs' },
            { label: 'Reports', icon: 'reports', href: '/reports' },
            { label: 'Notifications', icon: 'notifications', href: '/notifications' },
            { label: 'Settings', icon: 'settings', href: '/settings', selected: true },
          ].map((item) => (
            <a key={item.label} aria-current={item.selected ? 'page' : undefined} title={item.label} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${item.selected ? 'bg-[#eaf2e9] text-forest' : 'text-[#68766d] hover:bg-[#f5f7f3] hover:text-forest'}`} href={item.href}>
              <Icon name={item.icon} size={18} />{item.label}
              {item.selected && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
            </a>
          ))}
        </nav>
        <a className="mt-auto flex items-center gap-3 border-t border-[#edf0eb] pt-5 text-left no-underline" href="/settings">
          {profile.avatar ? <img alt="" className="size-9 rounded-full object-cover" src={profile.avatar} /> : <span className="grid size-9 place-items-center rounded-full bg-[#e8f0e7] text-[10px] font-bold text-forest">{getProfileInitials(profile.displayName)}</span>}
          <span className="min-w-0"><strong className="block truncate text-[11px] font-semibold text-ink">{profile.displayName}</strong><small className="mt-1 block text-[9px] text-[#87928a]">@{profile.username}</small></span>
        </a>
      </aside>

      <div className="workspace-content lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#e9ede8] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 lg:hidden"><Brand /><WorkspaceMobileMenu /></div>
          <div className="hidden items-center gap-2 text-[11px] text-[#87928a] lg:flex">
            <a className="text-[#87928a] no-underline hover:text-forest" href="/admin">Workspace</a>
            <Icon name="chevron" size={14} /><span className="font-semibold text-[#35443a]">Settings</span>
          </div>
          <a aria-label="Profile settings" className="ml-auto grid size-9 place-items-center rounded-md border border-[#edf0eb] text-forest lg:hidden" href="/settings"><Icon name="settings" size={17} /></a>
        </header>

        <main className="mx-auto max-w-[1050px] px-5 pb-10 pt-7 md:px-8 md:pt-9">
          <div>
            <span className="text-[9px] font-bold tracking-[1.5px] text-forest">YOUR ACCOUNT</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Settings</h1>
            <p className="m-0 text-[12px] text-[#78847c]">Manage your profile details and account security.</p>
          </div>

          <section className="mt-6 rounded-lg border border-[#e9ede8] bg-white p-5 md:p-6">
            <div className="border-b border-[#edf0eb] pb-4">
              <h2 className="m-0 text-[14px] font-semibold">Profile information</h2>
              <p className="mb-0 mt-1.5 text-[10px] text-[#8a958d]">Update the name and photo shown in your admin workspace.</p>
            </div>
            <form className="mt-5" onSubmit={handleProfileSave}>
              <div className="mb-6 flex flex-wrap items-center gap-4">
                {profile.avatar ? <img alt="Profile preview" className="size-[68px] rounded-full border border-[#e9ede8] object-cover" src={profile.avatar} /> : <span className="grid size-[68px] place-items-center rounded-full bg-[#e8f0e7] text-lg font-semibold text-forest">{getProfileInitials(profile.displayName || 'Jordan Mutesi')}</span>}
                <div>
                  <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-[#d5e2d7] bg-white px-3 text-[10px] font-semibold text-forest transition hover:bg-[#f3f7f1]">
                    <Icon name="upload" size={14} /> Upload profile photo
                    <input accept="image/*" className="sr-only" onChange={handleImageChange} type="file" />
                  </label>
                  <p className="mb-0 mt-2 text-[9px] text-[#929c95]">Image file, up to 1 MB.</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[10px] font-semibold text-[#536158]" htmlFor="display-name">Display name</label>
                  <input autoComplete="name" className="h-10 w-full rounded-md border border-[#dce4dc] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="display-name" onChange={(event) => setProfile((currentProfile) => ({ ...currentProfile, displayName: event.target.value }))} required value={profile.displayName} />
                </div>
                <div>
                  <label className="mb-2 block text-[10px] font-semibold text-[#536158]" htmlFor="username">Username</label>
                  <input autoComplete="username" className="h-10 w-full rounded-md border border-[#dce4dc] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="username" maxLength={30} minLength={3} onChange={(event) => setProfile((currentProfile) => ({ ...currentProfile, username: event.target.value }))} pattern="[A-Za-z0-9._]+" required value={profile.username} />
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className={`m-0 text-[10px] ${messageIsError ? 'text-[#a34c3c]' : 'text-[#438357]'}`} role={messageIsError ? 'alert' : 'status'}>{profileMessage || 'Profile changes are saved in this browser only.'}</p>
                <button className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-[10px] font-semibold text-white transition hover:bg-forest-dark" type="submit">Save profile</button>
              </div>
            </form>
          </section>

          <section className="mt-5 rounded-lg border border-[#e9ede8] bg-white p-5 md:p-6">
            <div className="border-b border-[#edf0eb] pb-4">
              <h2 className="m-0 text-[14px] font-semibold">Change password</h2>
              <p className="mb-0 mt-1.5 text-[10px] text-[#8a958d]">Password updates require a secure authentication service.</p>
            </div>
            <div className="mt-4 rounded-md border border-[#f1dfca] bg-[#fff8ef] px-3.5 py-3 text-[10px] leading-[1.7] text-[#805e35]" role="note">
              Password changes are unavailable in this preview because sign-in is not connected. Don’t enter your current password here. Connect an authentication service to enable secure password updates.
            </div>
            <fieldset className="mt-5 grid gap-4 sm:grid-cols-2" disabled>
              <legend className="sr-only">Password change fields</legend>
              <div>
                <label className="mb-2 block text-[10px] font-semibold text-[#536158]" htmlFor="current-password">Current password</label>
                <input autoComplete="current-password" className="h-10 w-full rounded-md border border-[#e5e9e4] bg-[#f7f8f5] px-3 text-[11px] text-[#a0a9a2]" id="current-password" type="password" />
              </div>
              <div>
                <label className="mb-2 block text-[10px] font-semibold text-[#536158]" htmlFor="new-password">New password</label>
                <input autoComplete="new-password" className="h-10 w-full rounded-md border border-[#e5e9e4] bg-[#f7f8f5] px-3 text-[11px] text-[#a0a9a2]" id="new-password" type="password" />
              </div>
              <div>
                <label className="mb-2 block text-[10px] font-semibold text-[#536158]" htmlFor="confirm-password">Confirm new password</label>
                <input autoComplete="new-password" className="h-10 w-full rounded-md border border-[#e5e9e4] bg-[#f7f8f5] px-3 text-[11px] text-[#a0a9a2]" id="confirm-password" type="password" />
              </div>
            </fieldset>
          </section>

          <section className="mt-5 rounded-lg border border-[#e9ede8] bg-white p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="m-0 text-[14px] font-semibold">Sign out</h2>
                <p className="mb-0 mt-1.5 text-[10px] text-[#8a958d]">Return to the sign-in page. Authentication is not connected in this preview.</p>
              </div>
              <button className="inline-flex h-9 items-center rounded-md border border-[#f1d8d0] px-4 text-[10px] font-semibold text-[#a84f3b] transition hover:bg-[#fff7f4]" onClick={() => window.location.assign('/login')} type="button">Log out</button>
            </div>
          </section>

          <footer className="py-5 text-[9px] text-[#9aa39c]">© 2026 MyTrack · Account settings</footer>
        </main>
      </div>
    </div>
  )
}

export default SettingsDashboard
