import Brand from '../common/Brand'
import Icon from '../common/Icon'
import { getProfileInitials } from '../../services/adminProfile'
import { getScannerProfile, signOutScanner } from '../../services/scannerAuth'
import { getScannerUnreadNotificationCount } from '../../services/scannerNotifications'
import SidebarCollapseToggle from './SidebarCollapseToggle'
import WorkspaceMobileMenu from './WorkspaceMobileMenu'
import { isCurrentLink } from './isCurrentLink'

// Scanner staff can only use the meal scanner, so their menu has just that
// page, today's list, their notifications and their own account settings.
const scannerNavigation = [
  { label: 'Meal scanner', icon: 'scanner', href: '/scanner' },
  { label: 'Today’s scans', icon: 'activity', href: '/scanner#todays-scans' },
  { label: 'Notifications', icon: 'notifications', href: '/scanner#notifications' },
  { label: 'Settings', icon: 'settings', href: '/scanner#settings' },
]

const todayLabel = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())

function signOut() {
  signOutScanner()
  window.location.assign('/login')
}

// The frame for scanner staff: the same sidebar style as the admin workspace,
// with only the scanner in it and a way to sign out.
// `note` is the small help card at the bottom of the sidebar: { title, text }.
function ScannerLayout({ title, note, children }) {
  // Read on every render so a name or photo saved on Settings shows at once.
  const profile = getScannerProfile()
  const unreadCount = getScannerUnreadNotificationCount()
  return (
    <div className="min-h-screen bg-background text-ink">
      <aside className="workspace-sidebar fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-border bg-white px-5 py-6 lg:flex">
        <Brand />
        <SidebarCollapseToggle storageKey="scanner-sidebar-collapsed" />
        <div className="mb-3 mt-10 px-3 text-xs font-bold tracking-[1.4px] text-muted">SCANNER</div>
        <nav aria-label="Scanner navigation" className="space-y-1">
          {scannerNavigation.map((item) => {
            const isCurrent = isCurrentLink(item.href, scannerNavigation)
            return (
              <a key={item.href} aria-current={isCurrent ? 'page' : undefined} title={item.label} className={`flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium no-underline transition ${isCurrent ? 'bg-background text-forest' : 'text-muted hover:bg-background hover:text-forest'}`} href={item.href}>
                <Icon name={item.icon} size={18} />{item.label}
                {isCurrent && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
              </a>
            )
          })}
        </nav>
        {note && (
          <div className="sidebar-note mt-auto rounded-lg bg-background p-4">
            <span className="text-xs font-bold tracking-[1px] text-forest">{note.title}</span>
            <p className="mb-0 mt-2 text-[13px] leading-[1.6] text-muted">{note.text}</p>
          </div>
        )}
        <footer className={`${note ? 'mt-5' : 'mt-auto'} flex items-center gap-3 border-t border-border pt-5`}>
          {profile.avatar
            ? <img alt="" className="size-9 shrink-0 rounded-full object-cover" src={profile.avatar} />
            : <span className="grid size-9 shrink-0 place-items-center rounded-full bg-background text-xs font-bold text-forest">{getProfileInitials(profile.name)}</span>}
          <span className="sidebar-footer-text min-w-0 flex-1">
            <strong className="block truncate text-[13px] font-semibold text-ink">{profile.name}</strong>
            <small className="mt-1 block truncate text-xs text-muted">Scanner staff</small>
          </span>
          <button aria-label="Sign out" className="grid size-9 shrink-0 place-items-center rounded-md text-muted transition hover:bg-danger-soft hover:text-danger focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger" onClick={signOut} title="Sign out" type="button">
            <Icon name="logout" size={18} />
          </button>
        </footer>
      </aside>

      <div className="workspace-content lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-border bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 lg:hidden"><Brand /><WorkspaceMobileMenu links={scannerNavigation} /></div>
          <div className="hidden items-center gap-2 text-[13px] text-muted lg:flex">
            Scanner workspace<Icon name="chevron" size={14} /><span className="font-semibold text-ink">{title}</span>
          </div>
          <div className="ml-auto flex items-center gap-3 md:gap-5">
            <span className="hidden text-xs text-muted sm:inline">{todayLabel}</span>
            <a aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'} className="relative grid size-9 place-items-center rounded-md border border-border bg-white text-muted no-underline transition hover:bg-background hover:text-forest" href="/scanner#notifications">
              <Icon name="bell" size={17} />
              {unreadCount > 0 && <span aria-hidden="true" className="absolute -right-1 -top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-accent-dark px-1 text-xs font-bold text-white">{unreadCount > 9 ? '9+' : unreadCount}</span>}
            </a>
            {/* The sidebar has the sign-out button on large screens. */}
            <button className="inline-flex h-9 items-center gap-1.5 rounded-md border border-danger-border px-3 text-xs font-semibold text-danger transition hover:bg-danger-soft lg:hidden" onClick={signOut} type="button">
              <Icon name="logout" size={15} />Sign out
            </button>
          </div>
        </header>
        {children}
      </div>
    </div>
  )
}

export default ScannerLayout
