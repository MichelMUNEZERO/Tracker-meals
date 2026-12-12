import { useMemo, useState } from 'react'
import CustomerWorkspace from '../src/components/customer/CustomerWorkspace'
import { getCustomerNotifications, saveCustomerNotificationReadIds } from '../src/services/customerNotifications'

function Icon({ size = 20 }) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" />
    </svg>
  )
}

function CustomerNotificationsDashboard() {
  const [notifications, setNotifications] = useState(getCustomerNotifications)
  const [filter, setFilter] = useState('all')
  const [storageError, setStorageError] = useState('')
  const unreadCount = notifications.filter((notification) => notification.unread).length
  const visibleNotifications = useMemo(
    () => filter === 'unread' ? notifications.filter((notification) => notification.unread) : notifications,
    [filter, notifications],
  )

  function persistNotifications(updatedNotifications) {
    const readIds = updatedNotifications.filter((notification) => !notification.unread).map((notification) => notification.id)

    try {
      saveCustomerNotificationReadIds(readIds)
      setNotifications(updatedNotifications)
      setStorageError('')
      return true
    } catch (error) {
      console.error('Unable to save customer notification read state.', error)
      setStorageError('Your notification read status could not be saved in this browser.')
      return false
    }
  }

  function markAsRead(id) {
    const updatedNotifications = notifications.map((notification) => (
      notification.id === id ? { ...notification, unread: false } : notification
    ))
    return persistNotifications(updatedNotifications)
  }

  function openNotification(event, notification) {
    event.preventDefault()
    if (markAsRead(notification.id)) window.location.assign(notification.href)
  }

  function markAllAsRead() {
    persistNotifications(notifications.map((notification) => ({ ...notification, unread: false })))
  }

  return (
    <CustomerWorkspace currentPage="Notifications">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-[9px] font-bold tracking-[1.5px] text-forest">STAY UP TO DATE</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Notifications</h1>
          <p className="m-0 text-[12px] text-[#666666]">Updates about your meal pass and service activity.</p>
        </div>
        <button className="inline-flex h-9 items-center rounded-md border border-[#dee2e6] bg-white px-3 text-[10px] font-semibold text-forest transition hover:bg-[#f8f9fa] disabled:cursor-not-allowed disabled:opacity-50" disabled={unreadCount === 0} onClick={markAllAsRead} type="button">
          Mark all as read
        </button>
      </div>

      <div className="mt-5 rounded-md border border-[#f5c6cb] bg-[#fdecea] px-4 py-3 text-[10px] leading-[1.7] text-[#b42318]" role="note">
        Customer dashboard preview — these sample updates are stored in this browser and are not connected to a live meal service.
      </div>
      {storageError && <p className="mb-0 mt-3 text-[10px] text-[#b42318]" role="alert">{storageError}</p>}

      <section aria-label="Notification list" className="mt-5 overflow-hidden rounded-lg border border-[#dee2e6] bg-white">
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

        {visibleNotifications.length ? (
          <ul className="m-0 list-none p-0">
            {visibleNotifications.map((notification) => (
              <li className={`flex items-start gap-3 border-b border-[#dee2e6] px-4 py-4 last:border-b-0 md:gap-4 md:px-5 ${notification.unread ? 'bg-[#f8f9fa]' : 'bg-white'}`} key={notification.id}>
                <span className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-md ${notification.unread ? 'bg-white text-forest' : 'bg-[#f8f9fa] text-[#666666]'}`}><Icon size={17} /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="m-0 text-[11px] font-semibold text-[#333333]">{notification.title}</h3>
                    {notification.unread && <span aria-label="Unread" className="size-1.5 rounded-full bg-[#c0392b]" />}
                  </div>
                  <p className="mb-0 mt-1.5 text-[10px] leading-[1.7] text-[#666666]">{notification.message}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-[9px] text-[#666666]">{notification.category} · {notification.time}</span>
                    <a className="inline-flex items-center gap-1 text-[9px] font-semibold text-forest no-underline hover:text-forest-dark" href={notification.href} onClick={(event) => openNotification(event, notification)}>
                      {notification.action} →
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
            <span className="mx-auto grid size-11 place-items-center rounded-full bg-[#f8f9fa] text-[#666666]"><Icon size={19} /></span>
            <h3 className="mb-1 mt-4 text-[12px] font-semibold">You’re all caught up</h3>
            <p className="m-0 text-[10px] text-[#666666]">There are no unread notifications right now.</p>
          </div>
        )}
      </section>
    </CustomerWorkspace>
  )
}

export default CustomerNotificationsDashboard
