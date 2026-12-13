import Brand from '../common/Brand'
import { getCustomerProfile } from '../../services/customerProfile'
import { getCustomerUnreadNotificationCount } from '../../services/customerNotifications'
import SidebarCollapseToggle from '../layout/SidebarCollapseToggle'

const links = [
  { label: 'Overview', icon: 'overview', href: '/customer' },
  { label: 'My meal pass', icon: 'pass', href: '/customer/meal-pass' },
  { label: 'Meal activity', icon: 'activity', href: '/customer/activity' },
  { label: 'Notifications', icon: 'bell', href: '/customer/notifications' },
  { label: 'Settings', icon: 'settings', href: '/customer/settings' },
]

function Icon({ name, size = 20 }) {
  const paths = {
    overview: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
    pass: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></>,
    activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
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

function CustomerWorkspace({ currentPage, children }) {
  const profile = getCustomerProfile()
  const unreadCount = getCustomerUnreadNotificationCount()

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-ink">
      <aside className="workspace-sidebar fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#dee2e6] bg-white px-5 py-6 lg:flex">
        <Brand />
        <SidebarCollapseToggle storageKey="customer-sidebar-collapsed" />
        <div className="mb-3 mt-10 px-3 text-[9px] font-bold tracking-[1.4px] text-[#666666]">MY ACCOUNT</div>
        <nav aria-label="Customer navigation" className="space-y-1">
          {links.map((item) => {
            const selected = currentPage === item.label
            return (
              <a key={item.label} aria-current={selected ? 'page' : undefined} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${selected ? 'bg-[#f8f9fa] text-forest' : 'text-[#666666] hover:bg-[#f8f9fa] hover:text-forest'}`} href={item.href} title={item.label}>
                <Icon name={item.icon} size={18} />{item.label}
                {selected && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
              </a>
            )
          })}
        </nav>
        <div className="mt-auto rounded-lg bg-[#f8f9fa] p-4">
          <span className="text-[9px] font-bold tracking-[1px] text-forest">NEED A HAND?</span>
          <p className="mb-3 mt-2 text-[11px] leading-[1.6] text-[#666666]">Have a question about your meal access?</p>
          <a className="text-[10px] font-semibold text-forest no-underline hover:text-forest-dark" href="mailto:support@kamuta.example">Contact support →</a>
        </div>
        <div className="mt-5 flex items-center gap-3 border-t border-[#dee2e6] pt-5">
          {profile.avatar
            ? <img alt="" className="size-9 shrink-0 rounded-full object-cover" src={profile.avatar} />
            : <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f8f9fa] text-[10px] font-bold text-forest">{getInitials(profile.name)}</span>}
          <span className="min-w-0"><strong className="block truncate text-[11px] font-semibold text-ink">{profile.name}</strong><small className="mt-1 block truncate text-[9px] text-[#666666]">{profile.email}</small></span>
        </div>
      </aside>

      <div className="workspace-content lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#dee2e6] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="lg:hidden"><Brand /></div>
          <div className="hidden items-center gap-2 text-[11px] text-[#666666] lg:flex">
            <a className="text-[#666666] no-underline hover:text-forest" href="/customer">My dashboard</a>
            <Icon name="chevron" size={14} /><span className="font-semibold text-[#333333]">{currentPage}</span>
          </div>
          <a aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'} className="relative ml-auto grid size-9 place-items-center rounded-md border border-[#dee2e6] bg-white text-[#666666] no-underline transition hover:bg-[#f8f9fa] hover:text-forest" href="/customer/notifications">
            <Icon name="bell" size={17} />
            {unreadCount > 0 && <span aria-hidden="true" className="absolute -right-1 -top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-[#c0392b] px-1 text-[8px] font-bold text-white">{unreadCount > 9 ? '9+' : unreadCount}</span>}
          </a>
        </header>

        <main className="mx-auto max-w-[1180px] px-5 pb-10 pt-7 md:px-8 md:pt-9">
          <nav aria-label="Customer sections" className="mb-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {links.map((item) => {
              const selected = currentPage === item.label
              return <a aria-current={selected ? 'page' : undefined} className={`shrink-0 rounded-full border px-3 py-2 text-[10px] font-medium no-underline transition ${selected ? 'border-forest bg-forest text-white' : 'border-[#dee2e6] bg-white text-[#666666] hover:text-forest'}`} href={item.href} key={item.label}>{item.label}</a>
            })}
          </nav>
          {children}
          <footer className="py-5 text-[9px] text-[#666666]">© 2026 Kamuta Ltd · Customer dashboard preview</footer>
        </main>
      </div>
    </div>
  )
}

export default CustomerWorkspace
