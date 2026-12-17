import { useState } from 'react'
import Icon from '../common/Icon'
import { adminNavigation } from './adminNavigation'
import { isCurrentLink } from './isCurrentLink'


// `links` defaults to the admin menu; the scanner layout passes its own.
function WorkspaceMobileMenu({ links = adminNavigation }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className="relative lg:hidden">
      <button
        aria-controls="workspace-mobile-navigation"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close workspace navigation' : 'Open workspace navigation'}
        className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-white text-primary transition hover:bg-background"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <svg aria-hidden="true" fill="none" height="19" viewBox="0 0 24 24" width="19" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
          {isOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {isOpen && (
        <nav aria-label="Mobile workspace navigation" className="fixed inset-x-0 top-[68px] z-50 max-h-[calc(100vh-68px)] overflow-y-auto border-y border-border bg-white px-4 py-3 shadow-lg" id="workspace-mobile-navigation">
          <div className="mx-auto max-w-[720px]">
            <button
              aria-pressed={isCollapsed}
              className="mb-2 flex min-h-10 items-center gap-2 rounded-md px-3 text-xs font-medium text-muted transition hover:bg-background hover:text-forest"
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
                const isCurrent = isCurrentLink(link.href, links)
                return (
                  <a
                    aria-current={isCurrent ? 'page' : undefined}
                    aria-label={isCollapsed ? link.label : undefined}
                    className={`flex min-h-11 items-center rounded-md text-sm font-medium no-underline transition ${isCollapsed ? 'justify-center px-0' : 'gap-3 px-3'} ${isCurrent ? 'bg-background text-forest' : 'text-muted hover:bg-background hover:text-forest'}`}
                    href={link.href}
                    key={link.href}
                    onClick={() => setIsOpen(false)}
                    title={link.label}
                  >
                    <Icon name={link.icon} size={18} />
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
