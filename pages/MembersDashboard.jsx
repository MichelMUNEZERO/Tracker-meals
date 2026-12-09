import { useMemo, useState } from 'react'
import Pagination from '../src/components/common/Pagination'
import { getAdminProfile, getProfileInitials } from '../src/services/adminProfile'
import { getProgramServiceDays } from '../src/services/programServiceDays'
import WorkspaceMobileMenu from '../src/components/layout/WorkspaceMobileMenu'
import SidebarCollapseToggle from '../src/components/layout/SidebarCollapseToggle'
import usePagination from '../src/hooks/usePagination'

const initialMembers = [
  { id: 'MT-2048', name: 'Amara Niyonzima', email: 'amara.n@example.org', program: 'Community Lunch', meals: 18, status: 'Active', initials: 'AN', color: 'bg-[#f8f9fa] text-[#2c3e50]' },
  { id: 'MT-1932', name: 'Jean Claude Mugenzi', email: 'jc.mugenzi@example.org', program: 'Family Support', meals: 12, status: 'Active', initials: 'JM', color: 'bg-[#fdecea] text-[#b42318]' },
  { id: 'MT-2175', name: 'Aline Uwase', email: 'aline.uwase@example.org', program: 'Community Lunch', meals: 21, status: 'Active', initials: 'AU', color: 'bg-[#f8f9fa] text-[#2c3e50]' },
  { id: 'MT-1851', name: 'Eric Habimana', email: 'eric.h@example.org', program: 'School Meals', meals: 0, status: 'Review', initials: 'EH', color: 'bg-[#f8f9fa] text-[#2c3e50]' },
  { id: 'MT-2260', name: 'Mireille Kayitesi', email: 'mireille.k@example.org', program: 'Family Support', meals: 16, status: 'Active', initials: 'MK', color: 'bg-[#f8f9fa] text-[#2c3e50]' },
  { id: 'MT-1764', name: 'Patrick Ndayisaba', email: 'patrick.n@example.org', program: 'Community Lunch', meals: 0, status: 'Paused', initials: 'PN', color: 'bg-[#fdecea] text-[#b42318]' },
]

function Icon({ name, size = 20 }) {
  const paths = {
    meal: <><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" /><path d="M8.5 12h7" /></>,
    overview: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
    scanner: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
    members: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    bulkImport: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></>,
    programs: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h10M7 12h6M7 16h3" /></>,
    reports: <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 6-7" /></>,
    notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    down: <path d="m7 10 5 5 5-5" />,
  }

  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      {paths[name]}
    </svg>
  )
}

function Brand() {
  return (
    <a aria-label="MyTrack home" className="hidden items-center gap-2.5 text-[21px] font-bold tracking-[-1px] text-ink no-underline lg:inline-flex" href="/">
      <span className="grid size-[34px] place-items-center rounded-[10px] bg-forest text-white"><Icon name="meal" size={20} /></span>
      mytrack<span className="text-peach">.</span>
    </a>
  )
}

function MembersDashboard() {
  const [profile] = useState(getAdminProfile)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All members')
  const [memberList, setMemberList] = useState(initialMembers)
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
  const pagination = usePagination(filteredMembers)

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
            { label: 'Members', icon: 'members', href: '/members', selected: true },
            { label: 'Users', icon: 'members', href: '/users' },
            { label: 'Import members', icon: 'bulkImport', href: '/imports' },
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
        <div className="mt-auto rounded-lg bg-[#f8f9fa] p-4">
          <span className="text-[9px] font-bold tracking-[1px] text-forest">MEMBER DIRECTORY</span>
          <p className="mb-0 mt-2 text-[11px] leading-[1.6] text-[#666666]">Manage member details and meal balances in the sample directory.</p>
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
            <Icon name="chevron" size={14} /><span className="font-semibold text-[#333333]">Members</span>
          </div>
          <span className="ml-auto hidden text-[10px] text-[#666666] sm:inline">Sunday, 29 November 2026</span>
        </header>

        <main className="mx-auto max-w-[1370px] px-5 pb-10 pt-7 md:px-8 md:pt-9">
          <div>
            <span className="text-[9px] font-bold tracking-[1.5px] text-forest">PEOPLE IN YOUR PROGRAMS</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Members</h1>
            <p className="m-0 text-[12px] text-[#666666]">Find members, update their details, and manage meal balances.</p>
          </div>

          <section aria-label="Member statistics" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: 'Total members', value: '2,408', detail: 'Across all programs', color: 'bg-[#f8f9fa] text-forest', icon: 'members' },
              { label: 'Active members', value: '2,193', detail: 'Currently enrolled', color: 'bg-[#f8f9fa] text-[#2c3e50]', icon: 'activity' },
              { label: 'Programs', value: '12', detail: 'Accepting members', color: 'bg-[#f8f9fa] text-[#2c3e50]', icon: 'programs' },
              { label: 'Needs review', value: '37', detail: 'Member records', color: 'bg-[#fdecea] text-[#b42318]', icon: 'reports' },
            ].map((stat) => (
              <article className="rounded-lg border border-[#dee2e6] bg-white p-4 md:p-[18px]" key={stat.label}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium text-[#666666]">{stat.label}</span>
                  <span className={`grid size-8 place-items-center rounded-md ${stat.color}`}><Icon name={stat.icon} size={17} /></span>
                </div>
                <strong className="mt-3 block text-[25px] font-semibold tracking-[-1px]">{stat.value}</strong>
                <span className="mt-1.5 block text-[9px] text-[#666666]">{stat.detail}</span>
              </article>
            ))}
          </section>

          <section className="mt-5 rounded-lg border border-[#dee2e6] bg-white">
            <div className="border-b border-[#dee2e6] px-4 py-4 md:px-5">
              <h2 className="m-0 text-[14px] font-semibold">Member directory</h2>
              <p className="mb-0 mt-1 text-[10px] text-[#666666]">Edit member records, add meal credits, or remove members from the sample directory.</p>
            </div>
            {feedback && <p aria-live="polite" className="m-0 border-b border-[#dee2e6] bg-[#f8f9fa] px-5 py-2.5 text-[10px] text-[#2c3e50]">{feedback}</p>}
            <div className="flex flex-wrap gap-2.5 px-4 py-3 md:px-5">
              <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-[#dee2e6] px-3 text-[#666666] sm:max-w-[360px]">
                <Icon name="search" size={15} />
                <input aria-label="Search members" className="w-full border-0 bg-transparent text-[10px] text-ink outline-none placeholder:text-[#666666]" onChange={(event) => setQuery(event.target.value)} placeholder="Search name, member ID, email, or program..." value={query} />
              </label>
              <label className="relative flex h-9 items-center rounded-md border border-[#dee2e6]">
                <span className="sr-only">Filter members by status</span>
                <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-[10px] text-[#666666] outline-none" onChange={(event) => setStatus(event.target.value)} value={status}>
                  <option>All members</option><option>Active</option><option>Review</option><option>Paused</option>
                </select>
                <span className="pointer-events-none absolute right-2.5 text-[#666666]"><Icon name="down" size={13} /></span>
              </label>
            </div>
            <div aria-label="Member directory table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead><tr className="bg-[#f8f9fa] text-[9px] font-semibold text-[#666666]">
                  <th className="px-5 py-3 font-medium">MEMBER</th><th className="px-4 py-3 font-medium">PROGRAM</th><th className="px-4 py-3 font-medium">MEALS AVAILABLE</th><th className="px-4 py-3 font-medium">EXTRA SERVICE DAYS</th><th className="px-4 py-3 font-medium">STATUS</th><th className="px-4 py-3 font-medium">ACTIONS</th>
                </tr></thead>
                <tbody>
                  {pagination.pageItems.map((member) => (
                    <tr className="border-t border-[#dee2e6] text-[10px] transition hover:bg-[#f8f9fa]" key={member.id}>
                      <td className="px-5 py-3.5" data-label="Member"><div className="flex items-center gap-2.5"><span className={`grid size-8 shrink-0 place-items-center rounded-full text-[9px] font-semibold ${member.color}`}>{member.initials}</span><span><strong className="block font-semibold text-[#333333]">{member.name}</strong><small className="mt-1 block text-[9px] text-[#666666]">{member.id} · {member.email}</small>{(member.phoneNumber || member.registrationNumber) && <small className="mt-1 block text-[9px] text-[#666666]">{[member.phoneNumber, member.registrationNumber && `Reg: ${member.registrationNumber}`].filter(Boolean).join(' · ')}</small>}</span></div></td>
                      <td className="px-4 py-3.5 text-[#666666]" data-label="Program">{member.program}</td>
                      <td className="px-4 py-3.5 text-[#666666]" data-label="Meals available">{member.meals}</td>
                      <td className="px-4 py-3.5 text-[#666666]" data-label="Extra service days">{programServiceDays[member.program] ?? 0} days</td>
                      <td className="px-4 py-3.5" data-label="Status"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-medium ${member.status === 'Active' ? 'bg-[#f8f9fa] text-[#2c3e50]' : member.status === 'Review' ? 'bg-[#fdecea] text-[#b42318]' : 'bg-[#f8f9fa] text-[#666666]'}`}><span className={`size-1.5 rounded-full ${member.status === 'Active' ? 'bg-[#2c3e50]' : member.status === 'Review' ? 'bg-[#c0392b]' : 'bg-[#dee2e6]'}`} />{member.status}</span></td>
                      <td className="px-4 py-3.5" data-label="Actions">
                        <div className="flex items-center gap-2">
                          <button className="rounded border border-[#dee2e6] px-2 py-1 text-[9px] font-medium text-[#2c3e50] hover:bg-[#f8f9fa]" onClick={() => openDialog('edit', member)} type="button">Edit</button>
                          <button className="rounded border border-[#dee2e6] px-2 py-1 text-[9px] font-medium text-forest hover:bg-[#f8f9fa]" onClick={() => openDialog('topup', member)} type="button">Top up</button>
                          <button className="rounded border border-[#f5c6cb] px-2 py-1 text-[9px] font-medium text-[#b42318] hover:bg-[#f8f9fa]" onClick={() => openDialog('delete', member)} type="button">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredMembers.length === 0 && <tr><td className="px-5 py-10 text-center text-[11px] text-[#666666]" colSpan="6">No members match your search.</td></tr>}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
            <div className="border-t border-[#dee2e6] px-5 py-3 text-right text-[9px] text-[#666666]">
              Changes are for this demo only
            </div>
          </section>
          <footer className="py-5 text-[9px] text-[#666666]">© 2026 MyTrack · Member administration</footer>
        </main>
      </div>
      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c3e50]/40 p-4">
          <section aria-labelledby="member-dialog-title" aria-modal="true" className="w-full max-w-[440px] rounded-lg border border-[#dee2e6] bg-white p-5 shadow-xl" role="dialog">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="m-0 text-[15px] font-semibold" id="member-dialog-title">
                  {dialog.type === 'edit' ? 'Edit member' : dialog.type === 'topup' ? 'Top up meals' : 'Delete member'}
                </h2>
                <p className="mb-0 mt-1 text-[10px] text-[#666666]">{draft.name} · {draft.id}</p>
              </div>
              <button aria-label="Close dialog" className="rounded px-2 py-1 text-[#666666] hover:bg-[#f8f9fa]" onClick={closeDialog} type="button">×</button>
            </div>
            {dialog.type === 'edit' && (
              <form className="mt-5 space-y-3" onSubmit={saveMember}>
                <label className="block text-[10px] font-medium text-[#2c3e50]">Full name<input className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, name: event.target.value })} required value={draft.name} /></label>
                <label className="block text-[10px] font-medium text-[#2c3e50]">Email address<input className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, email: event.target.value })} required type="email" value={draft.email} /></label>
                <label className="block text-[10px] font-medium text-[#2c3e50]">Telephone number<input autoComplete="tel" className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, phoneNumber: event.target.value })} type="tel" value={draft.phoneNumber ?? ''} /></label>
                <label className="block text-[10px] font-medium text-[#2c3e50]">Registration number<input className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, registrationNumber: event.target.value })} value={draft.registrationNumber ?? ''} /></label>
                <label className="block text-[10px] font-medium text-[#2c3e50]">Program<input className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, program: event.target.value })} required value={draft.program} /></label>
                <label className="block text-[10px] font-medium text-[#2c3e50]">Status<select className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] bg-white px-3 text-[11px] text-ink outline-none focus:border-forest" onChange={(event) => setDraft({ ...draft, status: event.target.value })} value={draft.status}><option>Active</option><option>Review</option><option>Paused</option></select></label>
                <div className="flex justify-end gap-2 pt-2"><button className="rounded-md border border-[#dee2e6] px-3 py-2 text-[10px] font-medium text-[#2c3e50]" onClick={closeDialog} type="button">Cancel</button><button className="rounded-md bg-forest px-3 py-2 text-[10px] font-semibold text-white hover:bg-forest-dark" type="submit">Save changes</button></div>
              </form>
            )}
            {dialog.type === 'topup' && (
              <form className="mt-5" onSubmit={topUpMeals}>
                <p className="mb-3 text-[10px] text-[#666666]">Current balance: <strong className="text-[#333333]">{draft.meals} meals</strong></p>
                <label className="block text-[10px] font-medium text-[#2c3e50]">Meals to add<input autoFocus className="mt-1 h-10 w-full rounded-md border border-[#dee2e6] px-3 text-[11px] text-ink outline-none focus:border-forest" min="1" onChange={(event) => setTopUpAmount(event.target.value)} required step="1" type="number" value={topUpAmount} /></label>
                <div className="flex justify-end gap-2 pt-4"><button className="rounded-md border border-[#dee2e6] px-3 py-2 text-[10px] font-medium text-[#2c3e50]" onClick={closeDialog} type="button">Cancel</button><button className="rounded-md bg-forest px-3 py-2 text-[10px] font-semibold text-white hover:bg-forest-dark" type="submit">Add meals</button></div>
              </form>
            )}
            {dialog.type === 'delete' && (
              <div className="mt-5">
                <p className="text-[11px] leading-[1.6] text-[#666666]">Remove <strong className="text-[#333333]">{draft.name}</strong> from this sample member directory? This action cannot be undone in this page session.</p>
                <div className="flex justify-end gap-2 pt-3"><button className="rounded-md border border-[#dee2e6] px-3 py-2 text-[10px] font-medium text-[#2c3e50]" onClick={closeDialog} type="button">Cancel</button><button className="rounded-md bg-[#c0392b] px-3 py-2 text-[10px] font-semibold text-white hover:bg-[#c0392b]" onClick={deleteMember} type="button">Delete member</button></div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default MembersDashboard
