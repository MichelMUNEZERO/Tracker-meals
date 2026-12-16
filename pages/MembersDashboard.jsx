import { useMemo, useState } from 'react'
import { sampleMembers } from '../src/services/members'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import { getProgramServiceDays } from '../src/services/programServiceDays'
import usePagination from '../src/hooks/usePagination'

function MembersDashboard() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All members')
  const [memberList, setMemberList] = useState(sampleMembers)
  const [programServiceDays] = useState(getProgramServiceDays)
  const [dialog, setDialog] = useState(null)
  const [draft, setDraft] = useState(null)
  const [topUpAmount, setTopUpAmount] = useState('')
  const [feedback, setFeedback] = useState('')

  const filteredMembers = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return memberList.filter((member) => {
      const matchesSearch = !searchTerm || [member.name, member.email, member.id, member.program].some((value) => value.toLowerCase().includes(searchTerm))
      const matchesStatus = status === 'All members' || member.status === status
      return matchesSearch && matchesStatus
    })
  }, [memberList, query, status])
  const pagination = usePagination(filteredMembers, 5, `${query}\n${status}`)

  function openDialog(type, member) {
    setDialog({ type, memberId: member.id })
    setDraft({ ...member })
    setTopUpAmount('')
    setFeedback('')
  }

  function closeDialog() {
    setDialog(null)
    setDraft(null)
  }

  function saveMember(event) {
    event.preventDefault()
    const updatedMember = {
      ...draft,
      name: draft.name.trim(),
      email: draft.email.trim(),
      program: draft.program.trim(),
      phoneNumber: (draft.phoneNumber ?? '').trim(),
      registrationNumber: (draft.registrationNumber ?? '').trim(),
      initials: draft.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase(),
    }
    setMemberList((current) => current.map((member) => member.id === updatedMember.id ? updatedMember : member))
    setFeedback(`${updatedMember.name}'s details were updated.`)
    closeDialog()
  }

  function topUpMeals(event) {
    event.preventDefault()
    const amount = Number(topUpAmount)
    if (!Number.isSafeInteger(amount) || amount < 1) return

    setMemberList((current) => current.map((member) => member.id === dialog.memberId
      ? { ...member, meals: member.meals + amount }
      : member))
    const member = memberList.find((item) => item.id === dialog.memberId)
    setFeedback(`${amount} meals added to ${member.name}'s balance.`)
    closeDialog()
  }

  function deleteMember() {
    const member = memberList.find((item) => item.id === dialog.memberId)
    setMemberList((current) => current.filter((item) => item.id !== dialog.memberId))
    setFeedback(`${member.name} was removed from the sample directory.`)
    closeDialog()
  }

  return (
    <AdminLayout title="Members" note={{ title: 'MEMBER DIRECTORY', text: 'Manage member details and meal balances in the sample directory.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">PEOPLE IN YOUR PROGRAMS</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Members</h1>
          <p className="m-0 text-[12px] text-muted">Find members, update their details, and manage meal balances.</p>
        </div>

        <section aria-label="Member statistics" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Total members', value: '2,408', detail: 'Across all programs', color: 'bg-background text-forest', icon: 'members' },
            { label: 'Active members', value: '2,193', detail: 'Currently enrolled', color: 'bg-background text-primary', icon: 'activity' },
            { label: 'Programs', value: '12', detail: 'Accepting members', color: 'bg-background text-primary', icon: 'programs' },
            { label: 'Needs review', value: '37', detail: 'Member records', color: 'bg-danger-soft text-danger', icon: 'reports' },
          ].map((stat) => (
            <article className="rounded-lg border border-border bg-white p-4 md:p-[18px]" key={stat.label}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted">{stat.label}</span>
                <span className={`grid size-8 place-items-center rounded-md ${stat.color}`}><Icon name={stat.icon} size={17} /></span>
              </div>
              <strong className="mt-3 block text-[25px] font-semibold tracking-[-1px]">{stat.value}</strong>
              <span className="mt-1.5 block text-xs text-muted">{stat.detail}</span>
            </article>
          ))}
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white">
          <div className="border-b border-border px-4 py-4 md:px-5">
            <h2 className="m-0 text-[14px] font-semibold">Member directory</h2>
            <p className="mb-0 mt-1 text-xs text-muted">Edit member records, add meal credits, or remove members from the sample directory.</p>
          </div>
          {feedback && <p aria-live="polite" className="m-0 border-b border-border bg-background px-5 py-2.5 text-xs text-primary">{feedback}</p>}
          <div className="flex flex-wrap gap-2.5 px-4 py-3 md:px-5">
            <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-border px-3 text-muted sm:max-w-[360px]">
              <Icon name="search" size={15} />
              <input aria-label="Search members" className="w-full border-0 bg-transparent text-xs text-ink outline-none placeholder:text-muted" onChange={(event) => setQuery(event.target.value)} placeholder="Search name, member ID, email, or program..." value={query} />
            </label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter members by status</span>
              <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none" onChange={(event) => setStatus(event.target.value)} value={status}>
                <option>All members</option><option>Active</option><option>Review</option><option>Paused</option>
              </select>
              <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
            </label>
          </div>
          <div aria-label="Member directory table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead><tr className="bg-background text-xs font-semibold text-muted">
                <th className="px-5 py-3 font-medium">MEMBER</th><th className="px-4 py-3 font-medium">PROGRAM</th><th className="px-4 py-3 font-medium">MEALS AVAILABLE</th><th className="px-4 py-3 font-medium">EXTRA SERVICE DAYS</th><th className="px-4 py-3 font-medium">STATUS</th><th className="px-4 py-3 font-medium">ACTIONS</th>
              </tr></thead>
              <tbody>
                {pagination.pageItems.map((member) => (
                  <tr className="border-t border-border text-xs transition hover:bg-background" key={member.id}>
                    <td className="px-5 py-3.5" data-label="Member"><div className="flex items-center gap-2.5"><span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold ${member.color}`}>{member.initials}</span><span><strong className="block font-semibold text-ink">{member.name}</strong><small className="mt-1 block text-xs text-muted">{member.id} · {member.email}</small>{(member.phoneNumber || member.registrationNumber) && <small className="mt-1 block text-xs text-muted">{[member.phoneNumber, member.registrationNumber && `Reg: ${member.registrationNumber}`].filter(Boolean).join(' · ')}</small>}</span></div></td>
                    <td className="px-4 py-3.5 text-muted" data-label="Program">{member.program}</td>
                    <td className="px-4 py-3.5 text-muted" data-label="Meals available">{member.meals}</td>
                    <td className="px-4 py-3.5 text-muted" data-label="Extra service days">{programServiceDays[member.program] ?? 0} days</td>
                    <td className="px-4 py-3.5" data-label="Status"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${member.status === 'Active' ? 'bg-background text-primary' : member.status === 'Review' ? 'bg-danger-soft text-danger' : 'bg-background text-muted'}`}><span className={`size-1.5 rounded-full ${member.status === 'Active' ? 'bg-primary' : member.status === 'Review' ? 'bg-accent-dark' : 'bg-border'}`} />{member.status}</span></td>
                    <td className="px-4 py-3.5" data-label="Actions">
                      <div className="flex items-center gap-2">
                        <button className="rounded border border-border px-2 py-1 text-xs font-medium text-primary hover:bg-background" onClick={() => openDialog('edit', member)} type="button">Edit</button>
                        <button className="rounded border border-border px-2 py-1 text-xs font-medium text-forest hover:bg-background" onClick={() => openDialog('topup', member)} type="button">Top up</button>
                        <button className="rounded border border-danger-border px-2 py-1 text-xs font-medium text-danger hover:bg-background" onClick={() => openDialog('delete', member)} type="button">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredMembers.length === 0 && <tr><td className="px-5 py-10 text-center text-[13px] text-muted" colSpan="6">No members match your search.</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
          <div className="border-t border-border px-5 py-3 text-right text-xs text-muted">
            Changes are for this demo only
          </div>
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Kamuta Ltd · Member administration</footer>
      </main>
      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4">
          <section aria-labelledby="member-dialog-title" aria-modal="true" className="w-full max-w-[440px] rounded-lg border border-border bg-white p-5 shadow-xl" role="dialog">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="m-0 text-[15px] font-semibold" id="member-dialog-title">
                  {dialog.type === 'edit' ? 'Edit member' : dialog.type === 'topup' ? 'Top up meals' : 'Delete member'}
                </h2>
                <p className="mb-0 mt-1 text-xs text-muted">{draft.name} · {draft.id}</p>
              </div>
              <button aria-label="Close dialog" className="rounded px-2 py-1 text-muted hover:bg-background" onClick={closeDialog} type="button">×</button>
            </div>
            {dialog.type === 'edit' && (
              <form className="mt-5 space-y-3" onSubmit={saveMember}>
                <label className="block text-xs font-medium text-primary">Full name<input className="mt-1 h-10 w-full rounded-md border border-border px-3 text-[13px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, name: event.target.value })} required value={draft.name} /></label>
                <label className="block text-xs font-medium text-primary">Email address<input className="mt-1 h-10 w-full rounded-md border border-border px-3 text-[13px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, email: event.target.value })} required type="email" value={draft.email} /></label>
                <label className="block text-xs font-medium text-primary">Telephone number<input autoComplete="tel" className="mt-1 h-10 w-full rounded-md border border-border px-3 text-[13px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, phoneNumber: event.target.value })} type="tel" value={draft.phoneNumber ?? ''} /></label>
                <label className="block text-xs font-medium text-primary">Registration number<input className="mt-1 h-10 w-full rounded-md border border-border px-3 text-[13px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, registrationNumber: event.target.value })} value={draft.registrationNumber ?? ''} /></label>
                <label className="block text-xs font-medium text-primary">Program<input className="mt-1 h-10 w-full rounded-md border border-border px-3 text-[13px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, program: event.target.value })} required value={draft.program} /></label>
                <label className="block text-xs font-medium text-primary">Status<select className="mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, status: event.target.value })} value={draft.status}><option>Active</option><option>Review</option><option>Paused</option></select></label>
                <div className="flex justify-end gap-2 pt-2"><button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary" onClick={closeDialog} type="button">Cancel</button><button className="rounded-md bg-forest px-3 py-2 text-xs font-semibold text-white hover:bg-forest-dark" type="submit">Save changes</button></div>
              </form>
            )}
            {dialog.type === 'topup' && (
              <form className="mt-5" onSubmit={topUpMeals}>
                <p className="mb-3 text-xs text-muted">Current balance: <strong className="text-ink">{draft.meals} meals</strong></p>
                <label className="block text-xs font-medium text-primary">Meals to add<input autoFocus className="mt-1 h-10 w-full rounded-md border border-border px-3 text-[13px] text-ink outline-none focus:border-forest" min="1" onChange={(event) => setTopUpAmount(event.target.value)} required step="1" type="number" value={topUpAmount} /></label>
                <div className="flex justify-end gap-2 pt-4"><button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary" onClick={closeDialog} type="button">Cancel</button><button className="rounded-md bg-forest px-3 py-2 text-xs font-semibold text-white hover:bg-forest-dark" type="submit">Add meals</button></div>
              </form>
            )}
            {dialog.type === 'delete' && (
              <div className="mt-5">
                <p className="text-[13px] leading-[1.6] text-muted">Remove <strong className="text-ink">{draft.name}</strong> from this sample member directory? This action cannot be undone in this page session.</p>
                <div className="flex justify-end gap-2 pt-3"><button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary" onClick={closeDialog} type="button">Cancel</button><button className="rounded-md bg-accent-dark px-3 py-2 text-xs font-semibold text-white hover:bg-accent-dark" onClick={deleteMember} type="button">Delete member</button></div>
              </div>
            )}
          </section>
        </div>
      )}
    </AdminLayout>
  )
}

export default MembersDashboard
