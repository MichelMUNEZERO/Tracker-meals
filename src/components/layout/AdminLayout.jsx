import { useState } from 'react'
import Brand from '../common/Brand'
import Icon from '../common/Icon'
import { getAdminProfile, getProfileInitials } from '../../services/adminProfile'
import SidebarCollapseToggle from './SidebarCollapseToggle'
import WorkspaceMobileMenu from './WorkspaceMobileMenu'
import { adminNavigation } from './adminNavigation'


const todayLabel = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())

// The frame shared by every admin page: sidebar, top bar and page background.
// `note` is the small help card at the bottom of the sidebar: { title, text, tone, link }.
// Pass `profile` to show unsaved edits in the sidebar (the Settings page does this).
function AdminLayout({ title, note, profile: profileOverride, children }) {
  const [storedProfile] = useState(getAdminProfile)
  const profile = profileOverride ?? storedProfile
  const currentPath = window.location.pathname
  const isDanger = note?.tone === 'danger'

  return (
    <div className="min-h-screen bg-background text-ink">
      <aside className="workspace-sidebar fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-border bg-white px-5 py-6 lg:flex">
        <Brand />
        <SidebarCollapseToggle />
        <div className="mb-3 mt-10 px-3 text-xs font-bold tracking-[1.4px] text-muted">WORKSPACE</div>
        <nav aria-label="Admin navigation" className="space-y-1">
          {adminNavigation.map((item) => {
            const isCurrent = item.href === currentPath
            return (
              <a key={item.href} aria-current={isCurrent ? 'page' : undefined} title={item.label} className={`flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium no-underline transition ${isCurrent ? 'bg-background text-forest' : 'text-muted hover:bg-background hover:text-forest'}`} href={item.href}>
                <Icon name={item.icon} size={18} />{item.label}
                {isCurrent && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
              </a>
            )
          })}
        </nav>
        {note && (
          <div className={`sidebar-note mt-auto rounded-lg p-4 ${isDanger ? 'bg-danger-soft' : 'bg-background'}`}>
            <span className={`text-xs font-bold tracking-[1px] ${isDanger ? 'text-danger' : 'text-forest'}`}>{note.title}</span>
            <p className={`mb-0 mt-2 text-[13px] leading-[1.6] ${isDanger ? 'text-danger' : 'text-muted'}`}>{note.text}</p>
            {note.link && <a className="mt-3 inline-block text-xs font-semibold text-forest no-underline hover:text-forest-dark" href={note.link.href}>{note.link.label}</a>}
          </div>
        )}
        <a className={`${note ? 'mt-5' : 'mt-auto'} flex items-center gap-3 border-t border-border pt-5 text-left no-underline`} href="/settings">
          {profile.avatar ? <img alt="" className="size-9 shrink-0 rounded-full object-cover" src={profile.avatar} /> : <span className="grid size-9 shrink-0 place-items-center rounded-full bg-background text-xs font-bold text-forest">{getProfileInitials(profile.displayName)}</span>}
          <span className="min-w-0"><strong className="block truncate text-[13px] font-semibold text-ink">{profile.displayName}</strong><small className="mt-1 block truncate text-xs text-muted">@{profile.username}</small></span>
        </a>
      </aside>

      <div className="workspace-content lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-border bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 lg:hidden"><Brand /><WorkspaceMobileMenu /></div>
          <div className="hidden items-center gap-2 text-[13px] text-muted lg:flex">
            {currentPath === '/admin' ? 'Workspace' : <a className="text-muted no-underline hover:text-forest" href="/admin">Workspace</a>}
            <Icon name="chevron" size={14} /><span className="font-semibold text-ink">{title}</span>
          </div>
          <div className="ml-auto flex items-center gap-3 md:gap-5">
            <span className="hidden text-xs text-muted sm:inline">{todayLabel}</span>
            <a aria-current={currentPath === '/notifications' ? 'page' : undefined} aria-label="Notifications" className="grid size-9 place-items-center rounded-md border border-border bg-white text-muted no-underline transition hover:bg-background" href="/notifications">
              <Icon name="bell" size={17} />
            </a>
            {/* The sidebar, with the profile, is hidden below large screens. */}
            <a aria-label={`${profile.displayName}, open settings`} className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-background text-xs font-bold text-forest no-underline lg:hidden" href="/settings">
              {profile.avatar ? <img alt="" className="size-full object-cover" src={profile.avatar} /> : getProfileInitials(profile.displayName)}
            </a>
          </div>
        </header>
        {children}
      </div>
    </div>
  )
}

export default AdminLayout
