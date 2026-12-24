import { useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import usePagination from '../src/hooks/usePagination'

const roles = ['Admin', 'Scanner', 'Customer']
const mealTypes = ['Breakfast', 'Lunch', 'Dinner']
const events = ['Community Lunch', 'Family Support', 'School Meals', 'Emergency Meal Support']

const initialUsers = [
  { id: 'USR-001', name: 'Jordan Mutesi', email: 'admin@trackers.com', role: 'Admin', events, mealTypes },
  { id: 'USR-002', name: 'Alexis Uwimana', email: 'scanner.demo@gatherly.example', role: 'Scanner', events: ['Community Lunch', 'School Meals'], mealTypes: ['Breakfast', 'Lunch'] },
  { id: 'USR-003', name: 'Amara Niyonzima', email: 'amara.n@example.org', role: 'Customer', events: ['Community Lunch'], mealTypes: ['Lunch'] },
]

function UsersDashboard() {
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
  const pagination = usePagination(filteredUsers, 5, `${query}\n${roleFilter}`)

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
    <AdminLayout title="Users" note={{ title: 'USER MANAGEMENT', text: 'Preview only. Role enforcement and secure password resets need an authentication backend.', tone: 'danger' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">ADMINISTRATION</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Users</h1>
          <p className="m-0 text-[12px] text-muted">Manage user details, roles, and event meal permissions.</p>
        </div>

        <div className="mt-5 rounded-md border border-danger-border bg-danger-soft px-4 py-3 text-xs leading-[1.7] text-danger" role="note">
          This frontend preview uses sample user records. Role and permission edits are local to this page; access restrictions and secure password resets must be enforced by an authentication backend.
        </div>

        <section aria-label="User statistics" className="mt-5 grid gap-3 sm:grid-cols-3">
          {roles.map((role) => (
            <article className="rounded-lg border border-border bg-white p-4" key={role}>
              <span className="text-xs font-medium text-muted">{role} users</span>
              <strong className="mt-2 block text-[24px] font-semibold">{users.filter((user) => user.role === role).length}</strong>
            </article>
          ))}
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white">
          <div className="border-b border-border px-4 py-4 md:px-5">
            <h2 className="m-0 text-[14px] font-semibold">User directory</h2>
            <p className="mb-0 mt-1 text-xs text-muted">Sample accounts for the admin, scanner, and customer roles</p>
          </div>
          {feedback && <p aria-live="polite" className="m-0 border-b border-border bg-background px-5 py-2.5 text-xs text-primary">{feedback}</p>}
          <div className="flex flex-wrap gap-2.5 px-4 py-3 md:px-5">
            <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-border px-3 text-muted sm:max-w-[360px]">
              <Icon name="search" size={15} />
              <input aria-label="Search users" className="w-full border-0 bg-transparent text-xs text-ink outline-none placeholder:text-muted" onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, or user ID..." value={query} />
            </label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter users by role</span>
              <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none" onChange={(event) => setRoleFilter(event.target.value)} value={roleFilter}>
                <option>All roles</option>{roles.map((role) => <option key={role}>{role}</option>)}
              </select>
            </label>
          </div>

          <div aria-label="User directory table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead><tr className="bg-background text-xs font-semibold text-muted">
                <th className="px-5 py-3 font-medium">USER</th><th className="px-4 py-3 font-medium">ROLE</th><th className="px-4 py-3 font-medium">EVENTS</th><th className="px-4 py-3 font-medium">MEAL TYPES</th><th className="px-4 py-3 font-medium">ACTIONS</th>
              </tr></thead>
              <tbody>
                {pagination.pageItems.map((user) => (
                  <tr className="border-t border-border text-xs transition hover:bg-background" key={user.id}>
                    <td className="px-5 py-3.5" data-label="User"><strong className="block font-semibold text-ink">{user.name}</strong><small className="mt-1 block text-xs text-muted">{user.id} · {user.email}</small></td>
                    <td className="px-4 py-3.5" data-label="Role"><span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary">{user.role}</span></td>
                    <td className="max-w-[240px] px-4 py-3.5 text-muted" data-label="Events">{user.events.join(', ') || 'None assigned'}</td>
                    <td className="px-4 py-3.5 text-muted" data-label="Meal types">{user.mealTypes.join(', ') || 'None assigned'}</td>
                    <td className="px-4 py-3.5" data-label="Actions"><div className="flex items-center gap-2">
                      <button className="rounded border border-border px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-background" onClick={() => openEditor(user)} type="button">Edit user</button>
                      <button className="rounded border border-danger-border px-2.5 py-1.5 text-xs font-medium text-danger hover:bg-danger-soft" onClick={() => setResetUser(user)} type="button">Reset password</button>
                    </div></td>
                  </tr>
                ))}
                {filteredUsers.length === 0 && <tr><td className="px-5 py-10 text-center text-[13px] text-muted" colSpan="5">No users match your search.</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
          <div className="border-t border-border px-5 py-3 text-right text-xs text-muted">
            Changes are not saved to a server
          </div>
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · User management</footer>
      </main>

      {draft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4">
          <section aria-labelledby="edit-user-title" aria-modal="true" className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-lg border border-border bg-white p-5 shadow-xl" role="dialog">
            <div className="flex items-start justify-between gap-4">
              <div><h2 className="m-0 text-[15px] font-semibold" id="edit-user-title">Edit user</h2><p className="mb-0 mt-1 text-xs text-muted">{draft.id}</p></div>
              <button aria-label="Close dialog" className="rounded px-2 py-1 text-muted hover:bg-background" onClick={() => setDraft(null)} type="button">×</button>
            </div>
            <form className="mt-5 space-y-4" onSubmit={saveUser}>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-xs font-medium text-primary">Full name<input className="mt-1 h-10 w-full rounded-md border border-border px-3 text-[13px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, name: event.target.value })} required value={draft.name} /></label>
                <label className="block text-xs font-medium text-primary">Email address<input className="mt-1 h-10 w-full rounded-md border border-border px-3 text-[13px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, email: event.target.value })} required type="email" value={draft.email} /></label>
              </div>
              <label className="block text-xs font-medium text-primary">Role<select className="mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, role: event.target.value })} value={draft.role}>{roles.map((role) => <option key={role}>{role}</option>)}</select></label>
              <fieldset className="rounded-md border border-border p-3">
                <legend className="px-1 text-xs font-semibold text-primary">Assigned events</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {events.map((eventName) => <label className="inline-flex items-center gap-2 text-xs text-primary" key={eventName}><input checked={draft.events.includes(eventName)} className="accent-forest" onChange={() => togglePermission('events', eventName)} type="checkbox" />{eventName}</label>)}
                </div>
              </fieldset>
              <fieldset className="rounded-md border border-border p-3">
                <legend className="px-1 text-xs font-semibold text-primary">Allowed meal types</legend>
                <div className="flex flex-wrap gap-4">
                  {mealTypes.map((mealType) => <label className="inline-flex items-center gap-2 text-xs text-primary" key={mealType}><input checked={draft.mealTypes.includes(mealType)} className="accent-forest" onChange={() => togglePermission('mealTypes', mealType)} type="checkbox" />{mealType}</label>)}
                </div>
              </fieldset>
              <div className="flex justify-end gap-2 pt-1"><button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary" onClick={() => setDraft(null)} type="button">Cancel</button><button className="rounded-md bg-forest px-3 py-2 text-xs font-semibold text-white hover:bg-forest-dark" type="submit">Save changes</button></div>
            </form>
          </section>
        </div>
      )}

      {resetUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4">
          <section aria-labelledby="reset-password-title" aria-modal="true" className="w-full max-w-[420px] rounded-lg border border-border bg-white p-5 shadow-xl" role="dialog">
            <div className="flex items-start justify-between gap-4">
              <div><h2 className="m-0 text-[15px] font-semibold" id="reset-password-title">Password reset unavailable</h2><p className="mb-0 mt-1 text-xs text-muted">{resetUser.name} · {resetUser.email}</p></div>
              <button aria-label="Close dialog" className="rounded px-2 py-1 text-muted hover:bg-background" onClick={() => setResetUser(null)} type="button">×</button>
            </div>
            <p className="mb-0 mt-4 rounded-md border border-danger-border bg-danger-soft px-3 py-3 text-xs leading-[1.7] text-danger">A secure password reset needs a connected authentication provider. No password has been changed or exposed.</p>
            <div className="flex justify-end pt-4"><button className="rounded-md bg-forest px-3 py-2 text-xs font-semibold text-white hover:bg-forest-dark" onClick={() => setResetUser(null)} type="button">Close</button></div>
          </section>
        </div>
      )}
    </AdminLayout>
  )
}

export default UsersDashboard
