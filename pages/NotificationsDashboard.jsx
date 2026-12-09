import { useEffect, useState } from 'react'
import { getAdminProfile, getProfileInitials } from '../src/services/adminProfile'
import WorkspaceMobileMenu from '../src/components/layout/WorkspaceMobileMenu'
import SidebarCollapseToggle from '../src/components/layout/SidebarCollapseToggle'

const initialNotifications = [
  {
    id: 'meal-scan',
    category: 'Meals',
    title: 'Meal service is running smoothly',
    message: 'A lunch scan was verified at Kigali Centre.',
    time: 'Just now',
    icon: 'meal',
    href: '/activity',
    action: 'View meal activity',
    unread: true,
  },
  {
    id: 'weekly-report',
    category: 'Reports',
    title: 'Your weekly report is ready',
    message: 'Review meal attendance and member activity for this week.',
    time: '18 min ago',
    icon: 'report',
    href: '/reports',
    action: 'Open reports',
    unread: true,
  },
  {
    id: 'new-members',
    category: 'Members',
    title: 'New members were added',
    message: '12 member records were added to your workspace.',
    time: '2 hours ago',
    icon: 'members',
    href: '/members',
    action: 'View members',
    unread: true,
  },
  {
    id: 'program-updated',
    category: 'Programs',
    title: 'Program schedule updated',
    message: 'Service days for the Kigali Centre program were changed.',
    time: 'Yesterday',
    icon: 'program',
    href: '/programs',
    action: 'View programs',
    unread: false,
  },
  {
    id: 'import-complete',
    category: 'Members',
    title: 'Member import completed',
    message: 'Your latest member import finished successfully.',
    time: 'Yesterday',
    icon: 'members',
    href: '/imports',
    action: 'View imports',
    unread: false,
  },
]

const readNotificationsStorageKey = 'mytrack.notifications.read'

function getInitialNotifications() {
  const savedReadIds = localStorage.getItem(readNotificationsStorageKey)
  if (!savedReadIds) return initialNotifications

  const readIds = JSON.parse(savedReadIds)
  if (!Array.isArray(readIds) || !readIds.every((id) => typeof id === 'string')) {
    throw new Error('Saved notification read state is invalid.')
  }

  return initialNotifications.map((notification) => ({
    ...notification,
    unread: !readIds.includes(notification.id),
  }))
}

function Icon({ name, size = 20 }) {
  const paths = {
    meal: <><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" /><path d="M8.5 12h7" /></>,
    overview: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
    scanner: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
    report: <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 6-7" /></>,
    members: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    program: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h10M7 12h6M7 16h3" /></>,
    bulkImport: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l-.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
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

function NotificationsDashboard() {
  const [profile] = useState(getAdminProfile)
  const [notifications, setNotifications] = useState(getInitialNotifications)
  const [filter, setFilter] = useState('all')
  const unreadCount = notifications.filter((notification) => notification.unread).length
  const visibleNotifications = filter === 'unread'
    ? notifications.filter((notification) => notification.unread)
    : notifications

  useEffect(() => {
    const readIds = notifications.filter((notification) => !notification.unread).map((notification) => notification.id)
    localStorage.setItem(readNotificationsStorageKey, JSON.stringify(readIds))
  }, [notifications])

  function markAsRead(id) {
    setNotifications((currentNotifications) => currentNotifications.map((notification) => (
      notification.id === id ? { ...notification, unread: false } : notification
    )))
  }

  function markAllAsRead() {
    setNotifications((currentNotifications) => currentNotifications.map((notification) => ({ ...notification, unread: false })))
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-ink">
      <aside className="workspace-sidebar fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#dee2e6] bg-white px-5 py-6 lg:flex">
        <Brand />
        <SidebarCollapseToggle />
        <div className="mb-3 mt-10 px-3 text-[9px] font-bold tracking-[1.4px] text-[#666666]">WORKSPACE</div>
        <nav aria-label="Admin navigation" className="space-y-1">
          {[
            { label: 'Overview', icon: 'overview', href: '/admin' },
            { label: 'Scanner', icon: 'scanner', href: '/scanner' },
            { label: 'Meal activity', icon: 'activity', href: '/activity' },
            { label: 'Members', icon: 'members', href: '/members' },
            { label: 'Users', icon: 'members', href: '/users' },
            { label: 'Import members', icon: 'bulkImport', href: '/imports' },
            { label: 'Programs', icon: 'program', href: '/programs' },
            { label: 'Reports', icon: 'report', href: '/reports' },
            { label: 'Notifications', icon: 'bell', href: '/notifications', selected: true },
            { label: 'Settings', icon: 'settings', href: '/settings' },
          ].map((item) => (
            <a key={item.label} aria-current={item.selected ? 'page' : undefined} title={item.label} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${item.selected ? 'bg-[#f8f9fa] text-forest' : 'text-[#666666] hover:bg-[#f8f9fa] hover:text-forest'}`} href={item.href}>
              <Icon name={item.icon} size={18} />
              {item.label}
              {item.selected && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
            </a>
          ))}
        </nav>
        <a className="mt-auto flex items-center gap-3 border-t border-[#dee2e6] pt-5 text-left no-underline" href="/settings">
          {profile.avatar ? <img alt="" className="size-9 rounded-full object-cover" src={profile.avatar} /> : <span className="grid size-9 place-items-center rounded-full bg-[#f8f9fa] text-[10px] font-bold text-forest">{getProfileInitials(profile.displayName)}</span>}
          <span className="min-w-0"><strong className="block truncate text-[11px] font-semibold text-ink">{profile.displayName}</strong><small className="mt-1 block text-[9px] text-[#666666]">@{profile.username}</small></span>
        </a>
      </aside>

      <div className="workspace-content lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#dee2e6] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 lg:hidden"><Brand /><WorkspaceMobileMenu /></div>
          <div className="hidden items-center gap-2 text-[11px] text-[#666666] lg:flex">
            <a className="text-[#666666] no-underline hover:text-forest" href="/admin">Workspace</a>
            <Icon name="chevron" size={14} /><span className="font-semibold text-[#333333]">Notifications</span>
          </div>
          <a aria-label="Notifications" aria-current="page" className="ml-auto grid size-9 place-items-center rounded-md border border-[#dee2e6] bg-[#f8f9fa] text-forest lg:hidden" href="/notifications"><Icon name="bell" size={17} /></a>
        </header>

        <main className="mx-auto max-w-[1050px] px-5 pb-10 pt-7 md:px-8 md:pt-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[9px] font-bold tracking-[1.5px] text-forest">STAY UP TO DATE</span>
              <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Notifications</h1>
              <p className="m-0 text-[12px] text-[#666666]">Updates about meals, members, and your workspace.</p>
            </div>
            <button className="inline-flex h-9 items-center rounded-md border border-[#dee2e6] bg-white px-3 text-[10px] font-semibold text-forest transition hover:bg-[#f8f9fa] disabled:cursor-not-allowed disabled:opacity-50" disabled={unreadCount === 0} onClick={markAllAsRead} type="button">
              Mark all as read
            </button>
          </div>

          <section aria-label="Notification list" className="mt-6 overflow-hidden rounded-lg border border-[#dee2e6] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dee2e6] px-4 py-3.5 md:px-5">
              <div className="flex items-center gap-2">
                <h2 className="m-0 text-[12px] font-semibold">Recent updates</h2>
                {unreadCount > 0 && <span className="rounded-full bg-[#f8f9fa] px-2 py-1 text-[9px] font-semibold text-forest">{unreadCount} unread</span>}
              </div>
              <div aria-label="Filter notifications" className="flex gap-1" role="group">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'unread', label: 'Unread' },
                ].map((option) => (
                  <button aria-pressed={filter === option.id} className={`rounded-md px-3 py-1.5 text-[10px] font-medium transition ${filter === option.id ? 'bg-[#f8f9fa] text-forest' : 'text-[#666666] hover:bg-[#f8f9fa]'}`} key={option.id} onClick={() => setFilter(option.id)} type="button">
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {visibleNotifications.length > 0 ? (
              <ul className="m-0 list-none p-0">
                {visibleNotifications.map((notification) => (
                  <li className={`flex items-start gap-3 border-b border-[#dee2e6] px-4 py-4 last:border-b-0 md:gap-4 md:px-5 ${notification.unread ? 'bg-[#f8f9fa]' : 'bg-white'}`} key={notification.id}>
                    <span className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-md ${notification.unread ? 'bg-[#f8f9fa] text-forest' : 'bg-[#f8f9fa] text-[#666666]'}`}>
                      <Icon name={notification.icon} size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <h3 className="m-0 text-[11px] font-semibold text-[#333333]">{notification.title}</h3>
                        {notification.unread && <span aria-label="Unread" className="size-1.5 rounded-full bg-[#c0392b]" />}
                      </div>
                      <p className="mb-0 mt-1.5 text-[10px] leading-[1.7] text-[#666666]">{notification.message}</p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="text-[9px] text-[#666666]">{notification.category} · {notification.time}</span>
                        <a className="inline-flex items-center gap-1 text-[9px] font-semibold text-forest no-underline hover:text-forest-dark" href={notification.href}>
                          {notification.action}<Icon name="chevron" size={12} />
                        </a>
                      </div>
                    </div>
                    {notification.unread && (
                      <button aria-label={`Mark ${notification.title} as read`} className="shrink-0 rounded px-2 py-1 text-[9px] font-medium text-[#666666] transition hover:bg-[#f8f9fa] hover:text-forest" onClick={() => markAsRead(notification.id)} type="button">
                        <span className="hidden sm:inline">Mark read</span><span className="sm:hidden">Read</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-5 py-14 text-center">
                <span className="mx-auto grid size-11 place-items-center rounded-full bg-[#f8f9fa] text-[#666666]"><Icon name="bell" size={19} /></span>
                <h3 className="mb-1 mt-4 text-[12px] font-semibold">You’re all caught up</h3>
                <p className="m-0 text-[10px] text-[#666666]">There are no unread notifications right now.</p>
              </div>
            )}
          </section>

          <footer className="py-5 text-[9px] text-[#666666]">© 2026 MyTrack · Notifications</footer>
        </main>
      </div>
    </div>
  )
}

export default NotificationsDashboard
