import { useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import StatCard from '../src/components/common/StatCard'
import StatusBadge from '../src/components/common/StatusBadge'
import usePagination from '../src/hooks/usePagination'
import { accessEndDate, accountStatuses, daysLeft, formatDate, localDateKey, mealPackages, memberStatus, packageLabel, temporaryPasswordDays } from '../src/services/mealAccess'
import { getInitials, getMembers, saveMembers } from '../src/services/members'

const fieldClassName = 'mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10'
const statusOptions = ['Active', 'Not started', 'Expired', 'Pending activation', 'Suspended']

function MembersDashboard() {
  const [members, setMembers] = useState(getMembers)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [packageFilter, setPackageFilter] = useState('all')
  const [dialog, setDialog] = useState(null)
  const [draft, setDraft] = useState(null)
  const [dialogError, setDialogError] = useState('')
  const [feedback, setFeedback] = useState('')
  const [today] = useState(() => localDateKey(new Date()))

  const withStatus = useMemo(() => members.map((member) => ({ ...member, status: memberStatus(member, today) })), [members, today])
  const filteredMembers = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return withStatus.filter((member) => {
      const matchesSearch = !searchTerm || [member.name, member.id, member.regNumber, member.email, member.phone].some((value) => (value ?? '').toLowerCase().includes(searchTerm))
      const matchesStatus = statusFilter === 'All statuses' || member.status === statusFilter
      const matchesPackage = packageFilter === 'all' || member.packageId === packageFilter
      return matchesSearch && matchesStatus && matchesPackage
    })
  }, [withStatus, query, statusFilter, packageFilter])
  const pagination = usePagination(filteredMembers, 8, `${query}\n${statusFilter}\n${packageFilter}`)
  const countStatus = (status) => withStatus.filter((member) => member.status === status).length

  function persist(nextMembers, message) {
    try {
      saveMembers(nextMembers)
    } catch {
      setDialogError('The change could not be saved in this browser. Check the browser storage and try again.')
      return false
    }
    setMembers(nextMembers)
    setFeedback(message)
    setDialog(null)
    return true
  }

  function openDialog(type, member) {
    setDialog({ type, memberId: member.id })
    setDraft({ ...member, accessDays: String(member.accessDays), extraDays: '7' })
    setDialogError('')
    setFeedback('')
  }

  function saveMember(event) {
    event.preventDefault()
    const accessDays = Number(draft.accessDays)
    const name = draft.name.trim().replace(/\s+/g, ' ')
    const email = draft.email.trim().toLowerCase()
    if (!name) return setDialogError('Enter the member’s full name.')
    if (!email) return setDialogError('Enter the member’s email address.')
    if (!draft.accessStart) return setDialogError('Choose the date access starts.')
    if (!Number.isSafeInteger(accessDays) || accessDays < 1 || accessDays > 366) return setDialogError('Enter between 1 and 366 days of access.')
    if (members.some((member) => member.id !== draft.id && member.email.toLowerCase() === email)) return setDialogError('Another member already uses this email address.')
    const regNumber = (draft.regNumber ?? '').trim()
    if (regNumber && members.some((member) => member.id !== draft.id && (member.regNumber ?? '').toLowerCase() === regNumber.toLowerCase())) return setDialogError('Another member already has this registration number.')

    const updated = { ...members.find((member) => member.id === draft.id), name, email, phone: (draft.phone ?? '').trim(), regNumber, packageId: draft.packageId, accessStart: draft.accessStart, accessDays, accountStatus: draft.accountStatus }
    persist(members.map((member) => (member.id === updated.id ? updated : member)), `${updated.name}'s details were saved.`)
  }

  function extendAccess(event) {
    event.preventDefault()
    const extraDays = Number(draft.extraDays)
    if (!Number.isSafeInteger(extraDays) || extraDays < 1 || extraDays > 366) return setDialogError('Enter between 1 and 366 days.')
    const member = members.find((item) => item.id === dialog.memberId)
    persist(members.map((item) => (item.id === member.id ? { ...item, accessDays: item.accessDays + extraDays } : item)), `${member.name}'s access now ends on ${formatDate(accessEndDate(member.accessStart, member.accessDays + extraDays))}.`)
  }

  function resendLoginEmail() {
    const member = members.find((item) => item.id === dialog.memberId)
    const temporaryPasswordExpires = new Date(Date.now() + temporaryPasswordDays * 86_400_000).toISOString()
    persist(members.map((item) => (item.id === member.id ? { ...item, temporaryPasswordExpires, invitation: 'Waiting for server' } : item)), `A new login email for ${member.name} will be sent by the server. The temporary password is valid for ${temporaryPasswordDays} days.`)
  }

  function deleteMember() {
    const member = members.find((item) => item.id === dialog.memberId)
    persist(members.filter((item) => item.id !== member.id), `${member.name} was removed.`)
  }

  const draftDays = Number(draft?.accessDays)

  return (
    <AdminLayout title="Members" note={{ title: 'MEMBER DIRECTORY', text: 'Every member has one meal package and an access period. Saved in this browser until the backend is connected.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-[1.5px] text-forest">PEOPLE RECEIVING MEALS</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Members</h1>
            <p className="m-0 text-[12px] text-muted">Find members, change their meal package or access period, and manage their accounts.</p>
          </div>
          <a className="inline-flex h-10 items-center gap-2 rounded-md bg-forest px-3.5 text-[13px] font-semibold text-white no-underline transition hover:bg-forest-dark" href="/imports"><Icon name="bulkImport" size={15} />Import from Excel</a>
        </div>

        <section aria-label="Member statistics" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard detail="All accounts" icon="members" label="Registered members" value={members.length} />
          <StatCard detail="Can receive meals today" icon="activity" iconClass="bg-success-soft text-success" label="Active access" value={countStatus('Active')} />
          <StatCard detail="Access period has ended" icon="clock" iconClass="bg-danger-soft text-danger" label="Expired" value={countStatus('Expired')} />
          <StatCard detail="Have not set a password yet" icon="lock" iconClass="bg-warning-soft text-warning" label="Pending activation" value={countStatus('Pending activation')} />
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white">
          <div className="border-b border-border px-4 py-4 md:px-5">
            <h2 className="m-0 text-[14px] font-semibold">Member directory</h2>
            <p className="mb-0 mt-1 text-xs text-muted">{filteredMembers.length} of {members.length} members</p>
          </div>
          {feedback && <p aria-live="polite" className="m-0 border-b border-border bg-success-soft px-5 py-2.5 text-xs text-success">{feedback}</p>}
          <div className="flex flex-wrap gap-2.5 px-4 py-3 md:px-5">
            <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-border px-3 text-muted sm:max-w-[380px]">
              <Icon name="search" size={15} />
              <input aria-label="Search members" className="w-full border-0 bg-transparent text-xs text-ink outline-none placeholder:text-muted" onChange={(event) => setQuery(event.target.value)} placeholder="Search name, member ID, registration number…" value={query} />
            </label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter by status</span>
              <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none" onChange={(event) => setStatusFilter(event.target.value)} value={statusFilter}>
                <option>All statuses</option>{statusOptions.map((status) => <option key={status}>{status}</option>)}
              </select>
              <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
            </label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter by meal package</span>
              <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none" onChange={(event) => setPackageFilter(event.target.value)} value={packageFilter}>
                <option value="all">All packages</option>{Object.entries(mealPackages).map(([id, item]) => <option key={id} value={id}>{item.label}</option>)}
              </select>
              <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
            </label>
          </div>
          <div aria-label="Member directory table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
            <table className="responsive-table w-full min-w-[920px] border-collapse text-left">
              <thead><tr className="bg-background text-xs font-semibold text-muted">
                <th className="px-5 py-3 font-medium">MEMBER</th><th className="px-4 py-3 font-medium">MEAL PACKAGE</th><th className="px-4 py-3 font-medium">ACCESS PERIOD</th><th className="px-4 py-3 font-medium">STATUS</th><th className="px-4 py-3 font-medium">ACTIONS</th>
              </tr></thead>
              <tbody>
                {pagination.pageItems.map((member) => {
                  const left = daysLeft(member, today)
                  return (
                    <tr className="border-t border-border text-xs transition hover:bg-background" key={member.id}>
                      <td className="px-5 py-3.5" data-label="Member">
                        <div className="flex items-center gap-2.5">
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-background text-xs font-semibold text-forest">{getInitials(member.name)}</span>
                          <span className="min-w-0">
                            <strong className="block font-semibold text-ink">{member.name}</strong>
                            <small className="mt-1 block text-xs text-muted">{member.id} · {member.email}</small>
                            {(member.phone || member.regNumber) && <small className="mt-0.5 block text-xs text-muted">{[member.regNumber && `Reg. ${member.regNumber}`, member.phone].filter(Boolean).join(' · ')}</small>}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-ink" data-label="Meal package">{packageLabel(member.packageId)}</td>
                      <td className="px-4 py-3.5 text-muted" data-label="Access period">
                        <span className="block text-ink">{formatDate(member.accessStart)} – {formatDate(accessEndDate(member.accessStart, member.accessDays))}</span>
                        <small className="mt-0.5 block">{member.accessDays} days{left > 0 && member.status !== 'Not started' ? ` · ${left} left` : ''}</small>
                      </td>
                      <td className="px-4 py-3.5" data-label="Status"><StatusBadge status={member.status} /></td>
                      <td className="px-4 py-3.5" data-label="Actions">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button className="rounded border border-border px-2 py-1 text-xs font-medium text-primary hover:bg-white" onClick={() => openDialog('edit', member)} type="button">Edit</button>
                          <button className="rounded border border-border px-2 py-1 text-xs font-medium text-forest hover:bg-white" onClick={() => openDialog('extend', member)} type="button">Extend</button>
                          <a className="rounded border border-border px-2 py-1 text-xs font-medium text-primary no-underline hover:bg-white" href={`/reports?member=${encodeURIComponent(member.id)}#member-history`}>History</a>
                          <button className="rounded border border-danger-border px-2 py-1 text-xs font-medium text-danger hover:bg-white" onClick={() => openDialog('delete', member)} type="button">Delete</button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
                {filteredMembers.length === 0 && <tr><td className="px-5 py-10 text-center text-[13px] text-muted" colSpan="5">No members match your search.</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Kamuta Ltd · Member administration</footer>
      </main>

      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-primary/40 p-4" onKeyDown={(event) => event.key === 'Escape' && setDialog(null)}>
          <section aria-labelledby="member-dialog-title" aria-modal="true" className="my-auto w-full max-w-[480px] rounded-lg border border-border bg-white p-5 shadow-xl" role="dialog">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="m-0 text-[15px] font-semibold" id="member-dialog-title">{{ edit: 'Edit member', extend: 'Extend access', delete: 'Delete member' }[dialog.type]}</h2>
                <p className="mb-0 mt-1 text-xs text-muted">{draft.name} · {draft.id}</p>
              </div>
              <button aria-label="Close dialog" className="rounded px-2 py-1 text-muted hover:bg-background" onClick={() => setDialog(null)} type="button">×</button>
            </div>

            {dialog.type === 'edit' && (
              <form className="mt-5 space-y-3" onSubmit={saveMember}>
                <label className="block text-xs font-medium text-primary">Full name<input autoFocus className={fieldClassName} onChange={(event) => setDraft({ ...draft, name: event.target.value })} required value={draft.name} /></label>
                <label className="block text-xs font-medium text-primary">Email address (username)<input className={fieldClassName} onChange={(event) => setDraft({ ...draft, email: event.target.value })} required type="email" value={draft.email} /></label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs font-medium text-primary">Phone number<input autoComplete="off" className={fieldClassName} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} type="tel" value={draft.phone ?? ''} /></label>
                  <label className="block text-xs font-medium text-primary">Registration number<input className={fieldClassName} onChange={(event) => setDraft({ ...draft, regNumber: event.target.value })} value={draft.regNumber ?? ''} /></label>
                </div>
                <label className="block text-xs font-medium text-primary">Meal package
                  <select className={fieldClassName} onChange={(event) => setDraft({ ...draft, packageId: event.target.value })} value={draft.packageId}>
                    {Object.entries(mealPackages).map(([id, item]) => <option key={id} value={id}>{item.label}</option>)}
                  </select>
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs font-medium text-primary">Access starts<input className={fieldClassName} onChange={(event) => setDraft({ ...draft, accessStart: event.target.value })} required type="date" value={draft.accessStart} /></label>
                  <label className="block text-xs font-medium text-primary">Number of days<input className={fieldClassName} max="366" min="1" onChange={(event) => setDraft({ ...draft, accessDays: event.target.value })} required step="1" type="number" value={draft.accessDays} /></label>
                </div>
                <p className="m-0 text-xs text-muted">Access ends on <strong className="text-ink">{Number.isSafeInteger(draftDays) && draftDays > 0 ? formatDate(accessEndDate(draft.accessStart, draftDays)) : '—'}</strong> (calculated).</p>
                <label className="block text-xs font-medium text-primary">Account status
                  <select className={fieldClassName} onChange={(event) => setDraft({ ...draft, accountStatus: event.target.value })} value={draft.accountStatus}>
                    {accountStatuses.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </label>
                {draft.accountStatus === 'Pending activation' && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-warning-soft px-3 py-2.5 text-xs text-warning">
                    <span>Temporary password {draft.temporaryPasswordExpires ? `expires ${formatDate(draft.temporaryPasswordExpires.slice(0, 10))}` : 'not issued'}.</span>
                    <button className="rounded border border-warning px-2 py-1 font-semibold text-warning hover:bg-white" onClick={resendLoginEmail} type="button">Resend login email</button>
                  </div>
                )}
                {dialogError && <p className="m-0 text-xs text-danger" role="alert">{dialogError}</p>}
                <div className="flex justify-end gap-2 pt-2"><button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary" onClick={() => setDialog(null)} type="button">Cancel</button><button className="rounded-md bg-forest px-3 py-2 text-xs font-semibold text-white hover:bg-forest-dark" type="submit">Save changes</button></div>
              </form>
            )}

            {dialog.type === 'extend' && (
              <form className="mt-5" onSubmit={extendAccess}>
                <p className="mb-3 mt-0 text-xs text-muted">Access currently ends on <strong className="text-ink">{formatDate(accessEndDate(draft.accessStart, Number(draft.accessDays)))}</strong>.</p>
                <label className="block text-xs font-medium text-primary">Days to add<input autoFocus className={fieldClassName} max="366" min="1" onChange={(event) => setDraft({ ...draft, extraDays: event.target.value })} required step="1" type="number" value={draft.extraDays} /></label>
                {Number(draft.extraDays) > 0 && <p className="mb-0 mt-2 text-xs text-muted">New end date: <strong className="text-ink">{formatDate(accessEndDate(draft.accessStart, Number(draft.accessDays) + Number(draft.extraDays)))}</strong></p>}
                {dialogError && <p className="mb-0 mt-2 text-xs text-danger" role="alert">{dialogError}</p>}
                <div className="flex justify-end gap-2 pt-4"><button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary" onClick={() => setDialog(null)} type="button">Cancel</button><button className="rounded-md bg-forest px-3 py-2 text-xs font-semibold text-white hover:bg-forest-dark" type="submit">Extend access</button></div>
              </form>
            )}

            {dialog.type === 'delete' && (
              <div className="mt-5">
                <p className="mt-0 text-[13px] leading-[1.6] text-muted">Remove <strong className="text-ink">{draft.name}</strong>? Their QR pass stops working. Past attendance records are kept.</p>
                {dialogError && <p className="m-0 text-xs text-danger" role="alert">{dialogError}</p>}
                <div className="flex justify-end gap-2 pt-3"><button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary" onClick={() => setDialog(null)} type="button">Cancel</button><button className="rounded-md bg-accent-dark px-3 py-2 text-xs font-semibold text-white" onClick={deleteMember} type="button">Delete member</button></div>
              </div>
            )}
          </section>
        </div>
      )}
    </AdminLayout>
  )
}

export default MembersDashboard
