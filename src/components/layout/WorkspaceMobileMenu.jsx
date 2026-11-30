import { useState } from 'react'

const links = [
  { label: 'Overview', href: '/admin' },
  { label: 'Scanner', href: '/scanner' },
  { label: 'Meal activity', href: '/activity' },
  { label: 'Members', href: '/members' },
  { label: 'Users', href: '/users' },
  { label: 'Import members', href: '/imports' },
  { label: 'Programs', href: '/programs' },
  { label: 'Reports', href: '/reports' },
  { label: 'Notifications', href: '/notifications' },
  { label: 'Settings', href: '/settings' },
]

function WorkspaceMobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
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
          <div className="mx-auto grid max-w-[720px] gap-1 sm:grid-cols-2">
            {links.map((link) => {
              const isCurrent = currentPath === link.href
              return (
                <a
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`flex min-h-11 items-center rounded-md px-3 text-sm font-medium no-underline transition ${isCurrent ? 'bg-[#eaf2e9] text-forest' : 'text-[#68766d] hover:bg-[#f5f7f3] hover:text-forest'}`}
                  href={link.href}
                  key={link.href}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              )
            })}
          </div>
        </nav>
      )}
    </div>
  )
}

export default WorkspaceMobileMenu
