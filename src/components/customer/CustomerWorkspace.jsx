import Brand from '../common/Brand'
import Icon from '../common/Icon'
import { getCustomerProfile } from '../../services/customerProfile'
import { signOutCustomer } from '../../services/customerAuth'
import { getCustomerUnreadNotificationCount } from '../../services/customerNotifications'
import SidebarCollapseToggle from '../layout/SidebarCollapseToggle'

const links = [
  { label: 'Overview', icon: 'overview', href: '/customer' },
  { label: 'My meal pass', icon: 'pass', href: '/customer/meal-pass' },
  { label: 'Meal activity', icon: 'activity', href: '/customer/activity' },
  { label: 'Notifications', icon: 'bell', href: '/customer/notifications' },
  { label: 'Settings', icon: 'settings', href: '/customer/settings' },
]


function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function CustomerWorkspace({ currentPage, children }) {
  const profile = getCustomerProfile()
  const unreadCount = getCustomerUnreadNotificationCount()

  return (
    <div className="min-h-screen bg-background text-ink">
      <aside className="workspace-sidebar fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-border bg-white px-5 py-6 lg:flex">
        <Brand />
        <SidebarCollapseToggle storageKey="customer-sidebar-collapsed" />
        <div className="mb-3 mt-10 px-3 text-xs font-bold tracking-[1.4px] text-muted">MY ACCOUNT</div>
        <nav aria-label="Customer navigation" className="space-y-1">
          {links.map((item) => {
            const selected = currentPage === item.label
            return (
              <a key={item.label} aria-current={selected ? 'page' : undefined} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${selected ? 'bg-background text-forest' : 'text-muted hover:bg-background hover:text-forest'}`} href={item.href} title={item.label}>
                <Icon name={item.icon} size={18} />{item.label}
                {selected && <span className="ml-auto size-1.5 rounded-full bg-accent" />}
              </a>
            )
          })}
        </nav>
        <div className="sidebar-note mt-auto rounded-lg bg-background p-4">
          <span className="text-xs font-bold tracking-[1px] text-forest">NEED A HAND?</span>
          <p className="mb-3 mt-2 text-[13px] leading-[1.6] text-muted">Have a question about your meal access?</p>
          <a className="text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="mailto:support@gatherly.example">Contact support →</a>
        </div>
        <footer className="mt-5 flex items-center gap-3 border-t border-border pt-5">
          {profile.avatar
            ? <img alt="" className="size-9 shrink-0 rounded-full object-cover" src={profile.avatar} />
            : <span className="grid size-9 shrink-0 place-items-center rounded-full bg-background text-xs font-bold text-forest">{getInitials(profile.name)}</span>}
          <span className="sidebar-footer-text min-w-0 flex-1"><strong className="block truncate text-[13px] font-semibold text-ink">{profile.name}</strong><small className="mt-1 block truncate text-xs text-muted">{profile.email}</small></span>
          <button aria-label="Sign out" className="grid size-9 shrink-0 place-items-center rounded-md text-muted transition hover:bg-danger-soft hover:text-danger focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger" onClick={() => { signOutCustomer(); window.location.assign('/login') }} title="Sign out" type="button">
            <Icon name="logout" size={18} />
          </button>
        </footer>
      </aside>

      <div className="workspace-content lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-border bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="lg:hidden"><Brand /></div>
          <div className="hidden items-center gap-2 text-[13px] text-muted lg:flex">
            <a className="text-muted no-underline hover:text-forest" href="/customer">My dashboard</a>
            <Icon name="chevron" size={14} /><span className="font-semibold text-ink">{currentPage}</span>
          </div>
          <a aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'} className="relative ml-auto grid size-9 place-items-center rounded-md border border-border bg-white text-muted no-underline transition hover:bg-background hover:text-forest" href="/customer/notifications">
            <Icon name="bell" size={17} />
            {unreadCount > 0 && <span aria-hidden="true" className="absolute -right-1 -top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-primary">{unreadCount > 9 ? '9+' : unreadCount}</span>}
          </a>
          {/* The sidebar, with the profile, is hidden below large screens. */}
          <a aria-label={`${profile.name}, open settings`} className="ml-3 grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-background text-xs font-bold text-forest no-underline lg:hidden" href="/customer/settings">
            {profile.avatar ? <img alt="" className="size-full object-cover" src={profile.avatar} /> : getInitials(profile.name)}
          </a>
        </header>

        <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
          <nav aria-label="Customer sections" className="mb-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {links.map((item) => {
              const selected = currentPage === item.label
              return <a aria-current={selected ? 'page' : undefined} className={`shrink-0 rounded-full border px-3 py-2 text-xs font-medium no-underline transition ${selected ? 'border-forest bg-forest text-white' : 'border-border bg-white text-muted hover:text-forest'}`} href={item.href} key={item.label}>{item.label}</a>
            })}
          </nav>
          {children}
          <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · Member dashboard</footer>
        </main>
      </div>
    </div>
  )
}

export default CustomerWorkspace
