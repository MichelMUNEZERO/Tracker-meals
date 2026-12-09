import { useMemo, useState } from 'react'
import Pagination from '../src/components/common/Pagination'
import { getAdminProfile, getProfileInitials } from '../src/services/adminProfile'
import WorkspaceMobileMenu from '../src/components/layout/WorkspaceMobileMenu'
import SidebarCollapseToggle from '../src/components/layout/SidebarCollapseToggle'
import usePagination from '../src/hooks/usePagination'

const roles = ['Admin', 'Scanner', 'Customer']
const mealTypes = ['Breakfast', 'Lunch', 'Dinner']
const events = ['Community Lunch', 'Family Support', 'School Meals', 'Emergency Meal Support']

const initialUsers = [
  { id: 'USR-001', name: 'Jordan Mutesi', email: 'admin@trackers.com', role: 'Admin', events, mealTypes },
  { id: 'USR-002', name: 'Alexis Uwimana', email: 'scanner.demo@mytrack.example', role: 'Scanner', events: ['Community Lunch', 'School Meals'], mealTypes: ['Breakfast', 'Lunch'] },
  { id: 'USR-003', name: 'Amara Niyonzima', email: 'amara.n@example.org', role: 'Customer', events: ['Community Lunch'], mealTypes: ['Lunch'] },
]

function Icon({ name, size = 20 }) {
  const paths = {
    meal: <><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" /><path d="M8.5 12h7" /></>,
    overview: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
    scanner: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
    members: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    import: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></>,
    programs: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h10M7 12h6M7 16h3" /></>,
    reports: <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 6-7" /></>,
    notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
  }

  return <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">{paths[name]}</svg>
}

function Brand() {
  return (
    <a aria-label="MyTrack home" className="hidden items-center gap-2.5 text-[21px] font-bold tracking-[-1px] text-ink no-underline lg:inline-flex" href="/">
      <span className="grid size-[34px] place-items-center rounded-[10px] bg-forest text-white"><Icon name="meal" /></span>
      mytrack<span className="text-peach">.</span>
    </a>
  )
}

function UsersDashboard() {
  const [profile] = useState(getAdminProfile)
  const [users, setUsers] = useState(initialUsers)
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('All roles')
  const [draft, setDraft] = useState(null)
  const [resetUser, setResetUser] = useState(null)
  const [feedback, setFeedback] = useState('')

  const filteredUsers = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return users.filter((user) => {
      const matchesSearch = !searchTerm || [user.name, user.email, user.id, user.role].some((value) => value.toLowerCase().includes(searchTerm))
      const matchesRole = roleFilter === 'All roles' || user.role === roleFilter
      return matchesSearch && matchesRole
    })
  }, [query, roleFilter, users])
  const pagination = usePagination(filteredUsers)

  function openEditor(user) {
    setDraft({ ...user, events: [...user.events], mealTypes: [...user.mealTypes] })
    setFeedback('')
  }

  function togglePermission(field, value) {
    setDraft((current) => ({
      ...current,
      [field]: current[field].includes(value)
        ? current[field].filter((item) => item !== value)
        : [...current[field], value],
    }))
  }

  function saveUser(event) {
    event.preventDefault()
    const updatedUser = {
      ...draft,
      name: draft.name.trim(),
      email: draft.email.trim(),
    }
    setUsers((current) => current.map((user) => user.id === updatedUser.id ? updatedUser : user))
    setFeedback(`${updatedUser.name}'s user settings were updated in this preview.`)
    setDraft(null)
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
            { label: 'Users', icon: 'members', href: '/users', selected: true },
            { label: 'Import members', icon: 'import', href: '/imports' },
            { label: 'Programs', icon: 'programs', href: '/programs' },
            { label: 'Reports', icon: 'reports', href: '/reports' },
            { label: 'Notifications', icon: 'notifications', href: '/notifications' },
            { label: 'Settings', icon: 'settings', href: '/settings' },
          ].map((item) => (
            <a key={item.label} aria-current={item.selected ? 'page' : undefined} title={item.label} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${item.selected ? 'bg-[#f8f9fa] text-forest' : 'text-[#666666] hover:bg-[#f8f9fa] hover:text-forest'}`} href={item.href}>
              <Icon name={item.icon} size={18} />{item.label}
              {item.selected && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
            </a>
          ))}
        </nav>
        <div className="mt-auto rounded-lg bg-[#fdecea] p-4">
          <span className="text-[9px] font-bold tracking-[1px] text-[#b42318]">USER MANAGEMENT</span>
          <p className="mb-0 mt-2 text-[10px] leading-[1.6] text-[#b42318]">Preview only. Role enforcement and secure password resets need an authentication backend.</p>
        </div>
        <a className="mt-5 flex items-center gap-3 border-t border-[#dee2e6] pt-5 text-left no-underline" href="/settings">
          {profile.avatar ? <img alt="" className="size-9 rounded-full object-cover" src={profile.avatar} /> : <span className="grid size-9 place-items-center rounded-full bg-[#f8f9fa] text-[10px] font-bold text-forest">{getProfileInitials(profile.displayName)}</span>}
          <span><strong className="block text-[11px] font-semibold text-ink">{profile.displayName}</strong><small className="mt-1 block text-[9px] text-[#666666]">@{profile.username}</small></span>
        </a>
      </aside>

      <div className="workspace-content lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#dee2e6] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 lg:hidden"><Brand /><WorkspaceMobileMenu /></div>
          <div className="hidden items-center gap-2 text-[11px] text-[#666666] lg:flex">
            <a className="text-[#666666] no-underline hover:text-forest" href="/admin">Workspace</a>
            <Icon name="chevron" size={14} /><span className="font-semibold text-[#333333]">Users</span>
          </div>
          <span className="ml-auto hidden text-[10px] text-[#666666] sm:inline">Sunday, 29 November 2026</span>
        </header>

        <main className="mx-auto max-w-[1370px] px-5 pb-10 pt-7 md:px-8 md:pt-9">
          <div>
            <span className="text-[9px] font-bold tracking-[1.5px] text-forest">ADMINISTRATION</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Users</h1>
            <p className="m-0 text-[12px] text-[#666666]">Manage user details, roles, and event meal permissions.</p>
          </div>

          <div className="mt-5 rounded-md border border-[#f5c6cb] bg-[#fdecea] px-4 py-3 text-[10px] leading-[1.7] text-[#b42318]" role="note">
            This frontend preview uses sample user records. Role and permission edits are local to this page; access restrictions and secure password resets must be enforced by an authentication backend.
          </div>

          <section aria-label="User statistics" className="mt-5 grid gap-3 sm:grid-cols-3">
            {roles.map((role) => (
              <article className="rounded-lg border border-[#dee2e6] bg-white p-4" key={role}>
                <span className="text-[10px] font-medium text-[#666666]">{role} users</span>
                <strong className="mt-2 block text-[24px] font-semibold">{users.filter((user) => user.role === role).length}</strong>
              </article>
            ))}
          </section>

          <section className="mt-5 rounded-lg border border-[#dee2e6] bg-white">
            <div className="border-b border-[#dee2e6] px-4 py-4 md:px-5">
              <h2 className="m-0 text-[14px] font-semibold">User directory</h2>
              <p className="mb-0 mt-1 text-[10px] text-[#666666]">Sample accounts for the admin, scanner, and customer roles</p>
            </div>
            {feedback && <p aria-live="polite" className="m-0 border-b border-[#dee2e6] bg-[#f8f9fa] px-5 py-2.5 text-[10px] text-[#2c3e50]">{feedback}</p>}
            <div className="flex flex-wrap gap-2.5 px-4 py-3 md:px-5">
              <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-[#dee2e6] px-3 text-[#666666] sm:max-w-[360px]">
                <Icon name="search" size={15} />
                <input aria-label="Search users" className="w-full border-0 bg-transparent text-[10px] text-ink outline-none placeholder:text-[#666666]" onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, or user ID..." value={query} />
              </label>
              <label className="relative flex h-9 items-center rounded-md border border-[#dee2e6]">
                <span className="sr-only">Filter users by role</span>
                <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-[10px] text-[#666666] outline-none" onChange={(event) => setRoleFilter(event.target.value)} value={roleFilter}>
                  <option>All roles</option>{roles.map((role) => <option key={role}>{role}</option>)}
                </select>
              </label>
            </div>

            <div aria-label="User directory table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead><tr className="bg-[#f8f9fa] text-[9px] font-semibold text-[#666666]">
                  <th className="px-5 py-3 font-medium">USER</th><th className="px-4 py-3 font-medium">ROLE</th><th className="px-4 py-3 font-medium">EVENTS</th><th className="px-4 py-3 font-medium">MEAL TYPES</th><th className="px-4 py-3 font-medium">ACTIONS</th>
                </tr></thead>
                <tbody>
                  {pagination.pageItems.map((user) => (
                    <tr className="border-t border-[#dee2e6] text-[10px] transition hover:bg-[#f8f9fa]" key={user.id}>
                      <td className="px-5 py-3.5" data-label="User"><strong className="block font-semibold text-[#333333]">{user.name}</strong><small className="mt-1 block text-[9px] text-[#666666]">{user.id} · {user.email}</small></td>
                      <td className="px-4 py-3.5" data-label="Role"><span className="rounded-full bg-[#f8f9fa] px-2.5 py-1 text-[9px] font-medium text-[#2c3e50]">{user.role}</span></td>
                      <td className="max-w-[240px] px-4 py-3.5 text-[#666666]" data-label="Events">{user.events.join(', ') || 'None assigned'}</td>
                      <td className="px-4 py-3.5 text-[#666666]" data-label="Meal types">{user.mealTypes.join(', ') || 'None assigned'}</td>
                      <td className="px-4 py-3.5" data-label="Actions"><div className="flex items-center gap-2">
                        <button className="rounded border border-[#dee2e6] px-2.5 py-1.5 text-[9px] font-medium text-[#2c3e50] hover:bg-[#f8f9fa]" onClick={() => openEditor(user)} type="button">Edit user</button>
                        <button className="rounded border border-[#f5c6cb] px-2.5 py-1.5 text-[9px] font-medium text-[#b42318] hover:bg-[#fdecea]" onClick={() => setResetUser(user)} type="button">Reset password</button>
                      </div></td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && <tr><td className="px-5 py-10 text-center text-[11px] text-[#666666]" colSpan="5">No users match your search.</td></tr>}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
            <div className="border-t border-[#dee2e6] px-5 py-3 text-right text-[9px] text-[#666666]">
              Changes are not saved to a server
            </div>
          </section>
          <footer className="py-5 text-[9px] text-[#666666]">© 2026 MyTrack · User management</footer>
        </main>
      </div>

      {draft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c3e50]/40 p-4">
          <section aria-labelledby="edit-user-title" aria-modal="true" className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-lg border border-[#dee2e6] bg-white p-5 shadow-xl" role="dialog">
            <div className="flex items-start justify-between gap-4">
              <div><h2 className="m-0 text-[15px] font-semibold" id="edit-user-title">Edit user</h2><p className="mb-0 mt-1 text-[10px] text-[#666666]">{draft.id}</p></div>
              <button aria-label="Close dialog" className="rounded px-2 py-1 text-[#666666] hover:bg-[#f8f9fa]" onClick={() => setDraft(null)} type="button">×</button>
            </div>
            <form className="mt-5 space-y-4" onSubmit={saveUser}>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-[10px] font-medium text-[#2c3e50]">Full name<input className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, name: event.target.value })} required value={draft.name} /></label>
                <label className="block text-[10px] font-medium text-[#2c3e50]">Email address<input className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, email: event.target.value })} required type="email" value={draft.email} /></label>
              </div>
              <label className="block text-[10px] font-medium text-[#2c3e50]">Role<select className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, role: event.target.value })} value={draft.role}>{roles.map((role) => <option key={role}>{role}</option>)}</select></label>
              <fieldset className="rounded-md border border-[#dee2e6] p-3">
                <legend className="px-1 text-[10px] font-semibold text-[#2c3e50]">Assigned events</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {events.map((eventName) => <label className="inline-flex items-center gap-2 text-[10px] text-[#2c3e50]" key={eventName}><input checked={draft.events.includes(eventName)} className="accent-forest" onChange={() => togglePermission('events', eventName)} type="checkbox" />{eventName}</label>)}
                </div>
              </fieldset>
              <fieldset className="rounded-md border border-[#dee2e6] p-3">
                <legend className="px-1 text-[10px] font-semibold text-[#2c3e50]">Allowed meal types</legend>
                <div className="flex flex-wrap gap-4">
                  {mealTypes.map((mealType) => <label className="inline-flex items-center gap-2 text-[10px] text-[#2c3e50]" key={mealType}><input checked={draft.mealTypes.includes(mealType)} className="accent-forest" onChange={() => togglePermission('mealTypes', mealType)} type="checkbox" />{mealType}</label>)}
                </div>
              </fieldset>
              <div className="flex justify-end gap-2 pt-1"><button className="rounded-md border border-[#dee2e6] px-3 py-2 text-[10px] font-medium text-[#2c3e50]" onClick={() => setDraft(null)} type="button">Cancel</button><button className="rounded-md bg-forest px-3 py-2 text-[10px] font-semibold text-white hover:bg-forest-dark" type="submit">Save changes</button></div>
            </form>
          </section>
        </div>
      )}

      {resetUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c3e50]/40 p-4">
          <section aria-labelledby="reset-password-title" aria-modal="true" className="w-full max-w-[420px] rounded-lg border border-[#dee2e6] bg-white p-5 shadow-xl" role="dialog">
            <div className="flex items-start justify-between gap-4">
              <div><h2 className="m-0 text-[15px] font-semibold" id="reset-password-title">Password reset unavailable</h2><p className="mb-0 mt-1 text-[10px] text-[#666666]">{resetUser.name} · {resetUser.email}</p></div>
              <button aria-label="Close dialog" className="rounded px-2 py-1 text-[#666666] hover:bg-[#f8f9fa]" onClick={() => setResetUser(null)} type="button">×</button>
            </div>
            <p className="mb-0 mt-4 rounded-md border border-[#f5c6cb] bg-[#fdecea] px-3 py-3 text-[10px] leading-[1.7] text-[#b42318]">A secure password reset needs a connected authentication provider. No password has been changed or exposed.</p>
            <div className="flex justify-end pt-4"><button className="rounded-md bg-forest px-3 py-2 text-[10px] font-semibold text-white hover:bg-forest-dark" onClick={() => setResetUser(null)} type="button">Close</button></div>
          </section>
        </div>
      )}
    </div>
  )
}

export default UsersDashboard
