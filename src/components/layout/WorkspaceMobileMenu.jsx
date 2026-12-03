import { useState } from 'react'

const links = [
  { label: 'Overview', href: '/admin', icon: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></> },
  { label: 'Scanner', href: '/scanner', icon: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></> },
  { label: 'Meal activity', href: '/activity', icon: <path d="M3 12h4l3-8 4 16 3-8h4" /> },
  { label: 'Members', href: '/members', icon: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></> },
  { label: 'Users', href: '/users', icon: <><circle cx="12" cy="8" r="4" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" /></> },
  { label: 'Import members', href: '/imports', icon: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></> },
  { label: 'Programs', href: '/programs', icon: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h10M7 12h6M7 16h3" /></> },
  { label: 'Reports', href: '/reports', icon: <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 6-7" /></> },
  { label: 'Notifications', href: '/notifications', icon: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></> },
  { label: 'Settings', href: '/settings', icon: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></> },
]

function WorkspaceMobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const currentPath = window.location.pathname

  return (
    <div className="relative lg:hidden">
      <button
        aria-controls="workspace-mobile-navigation"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close workspace navigation' : 'Open workspace navigation'}
        className="grid size-10 shrink-0 place-items-center rounded-md border border-[#e5eae4] bg-white text-[#536158] transition hover:bg-[#f5f7f3]"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <svg aria-hidden="true" fill="none" height="19" viewBox="0 0 24 24" width="19" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
          {isOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {isOpen && (
        <nav aria-label="Mobile workspace navigation" className="fixed inset-x-0 top-[68px] z-50 max-h-[calc(100vh-68px)] overflow-y-auto border-y border-[#e9ede8] bg-white px-4 py-3 shadow-lg" id="workspace-mobile-navigation">
          <div className="mx-auto max-w-[720px]">
            <button
              aria-pressed={isCollapsed}
              className="mb-2 flex min-h-10 items-center gap-2 rounded-md px-3 text-xs font-medium text-[#68766d] transition hover:bg-[#f5f7f3] hover:text-forest"
              onClick={() => setIsCollapsed((collapsed) => !collapsed)}
              type="button"
            >
              <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
                {isCollapsed ? <path d="m9 18 6-6-6-6" /> : <path d="m15 18-6-6 6-6" />}
              </svg>
              {isCollapsed ? 'Show section names' : 'Hide section names'}
            </button>
            <div className={`grid gap-1 ${isCollapsed ? 'grid-cols-5 sm:grid-cols-10' : 'sm:grid-cols-2'}`}>
              {links.map((link) => {
                const isCurrent = currentPath === link.href
                return (
                  <a
                    aria-current={isCurrent ? 'page' : undefined}
                    aria-label={isCollapsed ? link.label : undefined}
                    className={`flex min-h-11 items-center rounded-md text-sm font-medium no-underline transition ${isCollapsed ? 'justify-center px-0' : 'gap-3 px-3'} ${isCurrent ? 'bg-[#eaf2e9] text-forest' : 'text-[#68766d] hover:bg-[#f5f7f3] hover:text-forest'}`}
                    href={link.href}
                    key={link.href}
                    onClick={() => setIsOpen(false)}
                    title={link.label}
                  >
                    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
                      {link.icon}
                    </svg>
                    {!isCollapsed && link.label}
                  </a>
                )
              })}
            </div>
          </div>
        </nav>
      )}
    </div>
  )
}

export default WorkspaceMobileMenu
