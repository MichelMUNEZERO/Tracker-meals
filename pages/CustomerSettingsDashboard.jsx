import { useState } from 'react'
import Brand from '../src/components/common/Brand'
import { getCustomerProfile, saveCustomerProfile } from '../src/services/customerProfile'
import { getCustomerUnreadNotificationCount } from '../src/services/customerNotifications'
import { signOutCustomer } from '../src/services/customerAuth'

function Icon({ name, size = 20 }) {
  const paths = {
    overview: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
    pass: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></>,
    activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M5 21v-2a7 7 0 0 1 14 0v2z" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m17 8-5-5-5 5M12 3v12" /></>,
  }

  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      {paths[name]}
    </svg>
  )
}

function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function CustomerSettingsDashboard() {
  const [profile, setProfile] = useState(getCustomerProfile)
  const [message, setMessage] = useState('')
  const [messageIsError, setMessageIsError] = useState(false)
  const [photoMessage, setPhotoMessage] = useState('')
  const [photoMessageIsError, setPhotoMessageIsError] = useState(false)
  const unreadCount = getCustomerUnreadNotificationCount()

  function handleImageChange(event) {
    const input = event.currentTarget
    const file = input.files?.[0]
    input.value = ''
    if (!file) return

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setPhotoMessage('Choose a JPG, PNG, or WebP image.')
      setPhotoMessageIsError(true)
      return
    }

    if (file.size > 1024 * 1024) {
      setPhotoMessage('Choose an image smaller than 1 MB.')
      setPhotoMessageIsError(true)
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setPhotoMessage('The image could not be read. Please try another file.')
        setPhotoMessageIsError(true)
        return
      }

      try {
        saveCustomerProfile({ ...getCustomerProfile(), avatar: reader.result })
        setProfile((current) => ({ ...current, avatar: reader.result }))
        setPhotoMessage('Profile photo saved on this browser. It will remain available when you sign out and back in on this device.')
        setPhotoMessageIsError(false)
      } catch (error) {
        console.error('Unable to save the customer profile photo.', error)
        setPhotoMessage('Could not save your profile photo in this browser. Check available storage and try again.')
        setPhotoMessageIsError(true)
      }
    }
    reader.onerror = () => {
      console.error('Unable to read the customer profile photo.', reader.error)
      setPhotoMessage('The image could not be read. Please try another file.')
      setPhotoMessageIsError(true)
    }

    try {
      reader.readAsDataURL(file)
      setPhotoMessage('')
      setPhotoMessageIsError(false)
    } catch (error) {
      console.error('Unable to read the customer profile photo.', error)
      setPhotoMessage('The image could not be read. Please try another file.')
      setPhotoMessageIsError(true)
    }
  }

  function handleSave(event) {
    event.preventDefault()
    const updatedProfile = {
      ...profile,
      name: profile.name.trim(),
      email: profile.email.trim(),
    }

    if (!updatedProfile.name) {
      setMessage('Enter your full name.')
      setMessageIsError(true)
      return
    }

    try {
      saveCustomerProfile(updatedProfile)
      setProfile(updatedProfile)
      setMessage('Your account information was saved in this browser.')
      setMessageIsError(false)
    } catch (error) {
      console.error('Unable to save customer profile information.', error)
      setMessage('Could not save your account information in this browser. Check available storage and try again.')
      setMessageIsError(true)
    }
  }

  const links = [
    { label: 'Overview', icon: 'overview', href: '/customer' },
    { label: 'My meal pass', icon: 'pass', href: '/customer/meal-pass' },
    { label: 'Meal activity', icon: 'activity', href: '/customer/activity' },
    { label: 'Notifications', icon: 'bell', href: '/customer/notifications' },
    { label: 'Settings', icon: 'settings', href: '/customer/settings', selected: true },
  ]

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-ink">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#dee2e6] bg-white px-5 py-6 lg:flex">
        <Brand />
        <div className="mb-3 mt-10 px-3 text-[9px] font-bold tracking-[1.4px] text-[#666666]">MY ACCOUNT</div>
        <nav aria-label="Customer navigation" className="space-y-1">
          {links.map((item) => (
            <a key={item.label} aria-current={item.selected ? 'page' : undefined} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${item.selected ? 'bg-[#f8f9fa] text-forest' : 'text-[#666666] hover:bg-[#f8f9fa] hover:text-forest'}`} href={item.href}>
              <Icon name={item.icon} size={18} />{item.label}
              {item.selected && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
            </a>
          ))}
        </nav>
        <div className="mt-auto rounded-lg bg-[#f8f9fa] p-4">
          <span className="text-[9px] font-bold tracking-[1px] text-forest">NEED A HAND?</span>
          <p className="mb-3 mt-2 text-[11px] leading-[1.6] text-[#666666]">Have a question about your account?</p>
          <a className="text-[10px] font-semibold text-forest no-underline hover:text-forest-dark" href="mailto:support@kamuta.example">Contact support →</a>
        </div>
        <div className="mt-5 flex items-center gap-3 border-t border-[#dee2e6] pt-5">
          {profile.avatar
            ? <img alt="" className="size-9 shrink-0 rounded-full object-cover" src={profile.avatar} />
            : <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f8f9fa] text-[10px] font-bold text-forest">{getInitials(profile.name)}</span>}
          <span className="min-w-0"><strong className="block truncate text-[11px] font-semibold text-ink">{profile.name}</strong><small className="mt-1 block truncate text-[9px] text-[#666666]">{profile.email}</small></span>
        </div>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#dee2e6] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="lg:hidden"><Brand /></div>
          <div className="hidden items-center gap-2 text-[11px] text-[#666666] lg:flex">
            <a className="text-[#666666] no-underline hover:text-forest" href="/customer">My dashboard</a>
            <Icon name="chevron" size={14} /><span className="font-semibold text-[#333333]">Settings</span>
          </div>
          <a aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'} className="relative ml-auto grid size-9 place-items-center rounded-md border border-[#dee2e6] bg-white text-[#666666] no-underline transition hover:bg-[#f8f9fa] hover:text-forest" href="/customer/notifications">
            <Icon name="bell" size={17} />
            {unreadCount > 0 && <span aria-hidden="true" className="absolute -right-1 -top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-[#c0392b] px-1 text-[8px] font-bold text-white">{unreadCount > 9 ? '9+' : unreadCount}</span>}
          </a>
        </header>

        <main className="mx-auto max-w-[1050px] px-5 pb-10 pt-7 md:px-8 md:pt-9">
          <nav aria-label="Customer sections" className="mb-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {links.map((item) => (
              <a aria-current={item.selected ? 'page' : undefined} className={`shrink-0 rounded-full border px-3 py-2 text-[10px] font-medium no-underline transition ${item.selected ? 'border-forest bg-forest text-white' : 'border-[#dee2e6] bg-white text-[#666666] hover:text-forest'}`} href={item.href} key={item.label}>{item.label}</a>
            ))}
          </nav>

          <div>
            <span className="text-[9px] font-bold tracking-[1.5px] text-forest">YOUR ACCOUNT</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Settings</h1>
            <p className="m-0 text-[12px] text-[#666666]">Manage your account information and security.</p>
          </div>

          <section aria-labelledby="customer-photo-heading" className="mt-6 rounded-lg border border-[#dee2e6] bg-white p-5 md:p-6" id="customer-photo">
            <div className="border-b border-[#dee2e6] pb-4">
              <h2 className="m-0 text-[14px] font-semibold" id="customer-photo-heading">Profile photo</h2>
              <p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Add a photo that appears on your customer dashboard and account.</p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              {profile.avatar
                ? <img alt={`${profile.name}'s profile preview`} className="size-[68px] rounded-full border border-[#dee2e6] object-cover" src={profile.avatar} />
                : <span className="grid size-[68px] place-items-center rounded-full border border-[#dee2e6] bg-[#f8f9fa] text-forest"><Icon name="profile" size={26} /></span>}
              <div>
                <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-[#dee2e6] bg-white px-3 text-[10px] font-semibold text-forest transition hover:bg-[#f8f9fa]">
                  <Icon name="upload" size={14} />{profile.avatar ? 'Change profile photo' : 'Upload profile photo'}
                  <input accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleImageChange} type="file" />
                </label>
                <p className="mb-0 mt-2 text-[9px] text-[#666666]">JPG, PNG, or WebP. Maximum file size: 1 MB.</p>
              </div>
            </div>
            {photoMessage && <p className={`mb-0 mt-4 text-[10px] ${photoMessageIsError ? 'text-[#b42318]' : 'text-[#2c3e50]'}`} role={photoMessageIsError ? 'alert' : 'status'}>{photoMessage}</p>}
          </section>

          <section aria-labelledby="customer-profile-heading" className="mt-6 rounded-lg border border-[#dee2e6] bg-white p-5 md:p-6">
            <div className="border-b border-[#dee2e6] pb-4">
              <h2 className="m-0 text-[14px] font-semibold" id="customer-profile-heading">Account information</h2>
              <p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Update the contact details associated with your meal account.</p>
            </div>
            <form className="mt-5" onSubmit={handleSave}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[10px] font-semibold text-[#2c3e50]" htmlFor="customer-name">Full name</label>
                  <input autoComplete="name" className="h-10 w-full rounded-md border border-[#dee2e6] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="customer-name" maxLength={100} onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))} required value={profile.name} />
                </div>
                <div>
                  <label className="mb-2 block text-[10px] font-semibold text-[#2c3e50]" htmlFor="customer-email">Email address</label>
                  <input autoComplete="email" className="h-10 w-full rounded-md border border-[#dee2e6] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="customer-email" maxLength={254} onChange={(event) => setProfile((current) => ({ ...current, email: event.target.value }))} required type="email" value={profile.email} />
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className={`m-0 text-[10px] ${messageIsError ? 'text-[#b42318]' : 'text-[#2c3e50]'}`} role={messageIsError ? 'alert' : 'status'}>{message || 'Changes are saved in this browser only.'}</p>
                <button className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-[10px] font-semibold text-white transition hover:bg-forest-dark" type="submit">Save changes</button>
              </div>
            </form>
          </section>

          <section aria-labelledby="customer-password-heading" className="mt-5 rounded-lg border border-[#dee2e6] bg-white p-5 md:p-6">
            <div className="border-b border-[#dee2e6] pb-4">
              <h2 className="m-0 text-[14px] font-semibold" id="customer-password-heading">Password &amp; security</h2>
              <p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Keep your account credentials secure.</p>
            </div>
            <div className="mt-4 rounded-md border border-[#f5c6cb] bg-[#fdecea] px-3.5 py-3 text-[10px] leading-[1.7] text-[#b42318]" role="status">
              Password updates aren’t available in this preview because customer sign-in isn’t connected to an authentication service. No password is collected or stored here. Connect a secure authentication backend to enable password changes.
            </div>
          </section>

          <section aria-labelledby="customer-signout-heading" className="mt-5 rounded-lg border border-[#dee2e6] bg-white p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="m-0 text-[14px] font-semibold" id="customer-signout-heading">Sign out</h2>
                <p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Leave your customer dashboard and return to the sign-in page.</p>
              </div>
              <button className="inline-flex h-9 items-center justify-center rounded-md border border-[#f5c6cb] px-4 text-[10px] font-semibold text-[#b42318] transition hover:bg-[#fdecea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b42318]" onClick={() => {
                signOutCustomer()
                window.location.assign('/login')
              }} type="button">Sign out</button>
            </div>
          </section>

          <footer className="py-5 text-[9px] text-[#666666]">© 2026 Kamuta Ltd · Customer account settings</footer>
        </main>
      </div>
    </div>
  )
}

export default CustomerSettingsDashboard
