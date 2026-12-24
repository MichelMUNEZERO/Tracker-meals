import { useEffect, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import { isStringArray, readStoredJson } from '../src/services/storage'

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

const readNotificationsStorageKey = 'gatherly.notifications.read'

function getInitialNotifications() {
  const readIds = readStoredJson(readNotificationsStorageKey, isStringArray)
  if (!readIds) return initialNotifications

  return initialNotifications.map((notification) => ({
    ...notification,
    unread: !readIds.includes(notification.id),
  }))
}

function NotificationsDashboard() {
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
    <AdminLayout title="Notifications">
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-[1.5px] text-forest">STAY UP TO DATE</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Notifications</h1>
            <p className="m-0 text-[12px] text-muted">Updates about meals, members, and your workspace.</p>
          </div>
          <button className="inline-flex h-9 items-center rounded-md border border-border bg-white px-3 text-xs font-semibold text-forest transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-50" disabled={unreadCount === 0} onClick={markAllAsRead} type="button">
            Mark all as read
          </button>
        </div>

        <section aria-label="Notification list" className="mt-6 overflow-hidden rounded-lg border border-border bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3.5 md:px-5">
            <div className="flex items-center gap-2">
              <h2 className="m-0 text-[12px] font-semibold">Recent updates</h2>
              {unreadCount > 0 && <span className="rounded-full bg-background px-2 py-1 text-xs font-semibold text-forest">{unreadCount} unread</span>}
            </div>
            <div aria-label="Filter notifications" className="flex gap-1" role="group">
              {[
                { id: 'all', label: 'All' },
                { id: 'unread', label: 'Unread' },
              ].map((option) => (
                <button aria-pressed={filter === option.id} className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${filter === option.id ? 'bg-background text-forest' : 'text-muted hover:bg-background'}`} key={option.id} onClick={() => setFilter(option.id)} type="button">
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {visibleNotifications.length > 0 ? (
            <ul className="m-0 list-none p-0">
              {visibleNotifications.map((notification) => (
                <li className={`flex items-start gap-3 border-b border-border px-4 py-4 last:border-b-0 md:gap-4 md:px-5 ${notification.unread ? 'bg-background' : 'bg-white'}`} key={notification.id}>
                  <span className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-md ${notification.unread ? 'bg-background text-forest' : 'bg-background text-muted'}`}>
                    <Icon name={notification.icon} size={17} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <h3 className="m-0 text-[13px] font-semibold text-ink">{notification.title}</h3>
                      {notification.unread && <span aria-label="Unread" className="size-1.5 rounded-full bg-accent" />}
                    </div>
                    <p className="mb-0 mt-1.5 text-xs leading-[1.7] text-muted">{notification.message}</p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="text-xs text-muted">{notification.category} · {notification.time}</span>
                      <a className="inline-flex items-center gap-1 text-xs font-semibold text-forest no-underline hover:text-forest-dark" href={notification.href}>
                        {notification.action}<Icon name="chevron" size={12} />
                      </a>
                    </div>
                  </div>
                  {notification.unread && (
                    <button aria-label={`Mark ${notification.title} as read`} className="shrink-0 rounded px-2 py-1 text-xs font-medium text-muted transition hover:bg-background hover:text-forest" onClick={() => markAsRead(notification.id)} type="button">
                      <span className="hidden sm:inline">Mark read</span><span className="sm:hidden">Read</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-5 py-14 text-center">
              <span className="mx-auto grid size-11 place-items-center rounded-full bg-background text-muted"><Icon name="bell" size={19} /></span>
              <h3 className="mb-1 mt-4 text-[12px] font-semibold">You’re all caught up</h3>
              <p className="m-0 text-xs text-muted">There are no unread notifications right now.</p>
            </div>
          )}
        </section>

        <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · Notifications</footer>
      </main>
    </AdminLayout>
  )
}

export default NotificationsDashboard
