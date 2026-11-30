import { useMemo, useState } from 'react'
import Pagination from '../src/components/common/Pagination'
import { getAdminProfile, getProfileInitials } from '../src/services/adminProfile'
import { addProgramServiceDays, getProgramServiceDays } from '../src/services/programServiceDays'
import WorkspaceMobileMenu from '../src/components/layout/WorkspaceMobileMenu'
import usePagination from '../src/hooks/usePagination'

const programs = [
  { id: 'PR-001', name: 'Community Lunch', description: 'Daily lunch service for community members.', location: 'Kigali Centre', allocation: 12000, served: 8460, members: 824, status: 'Active', color: 'bg-[#e8f2e9] text-forest', initials: 'CL' },
  { id: 'PR-002', name: 'Family Support', description: 'Meal assistance for families in the support network.', location: 'Nyamirambo Hub', allocation: 6800, served: 4620, members: 516, status: 'Active', color: 'bg-[#f8ece3] text-[#aa704e]', initials: 'FS' },
  { id: 'PR-003', name: 'School Meals', description: 'Nutritious meals for learners during the school term.', location: 'Remera Kitchen', allocation: 4800, served: 3420, members: 381, status: 'Ending soon', color: 'bg-[#e9edf7] text-[#586c9a]', initials: 'SM' },
  { id: 'PR-004', name: 'Emergency Meal Support', description: 'Flexible meal support for urgent community needs.', location: 'Kigali Centre', allocation: 2400, served: 858, members: 209, status: 'Paused', color: 'bg-[#f4eafa] text-[#85569a]', initials: 'EM' },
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
    <a aria-label="MyTrack home" className="inline-flex items-center gap-2.5 text-[21px] font-bold tracking-[-1px] text-ink no-underline" href="/">
      <span className="grid size-[34px] place-items-center rounded-[10px] bg-forest text-white"><Icon name="meal" size={20} /></span>
      mytrack<span className="text-peach">.</span>
    </a>
  )
}

function ProgramsDashboard() {
  const [profile] = useState(getAdminProfile)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All programs')
  const [programServiceDays, setProgramServiceDays] = useState(getProgramServiceDays)
  const [selectedProgram, setSelectedProgram] = useState(null)
  const [daysToAdd, setDaysToAdd] = useState('')
  const [feedback, setFeedback] = useState('')
  const [actionError, setActionError] = useState('')

  const filteredPrograms = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return programs.filter((program) => {
      const matchesSearch = !searchTerm || [program.name, program.description, program.location, program.id].some((value) => value.toLowerCase().includes(searchTerm))
      const matchesStatus = status === 'All programs' || program.status === status
      return matchesSearch && matchesStatus
    })
  }, [query, status])
  const pagination = usePagination(filteredPrograms)

  function openTopUp(program) {
    setSelectedProgram(program)
    setDaysToAdd('')
    setActionError('')
    setFeedback('')
  }

  function applyProgramTopUp(event) {
    event.preventDefault()
    const additionalDays = Number(daysToAdd)
    if (!selectedProgram || !Number.isSafeInteger(additionalDays) || additionalDays < 1) return

    try {
      const totalDays = addProgramServiceDays(selectedProgram.name, additionalDays)
      setProgramServiceDays((current) => ({ ...current, [selectedProgram.name]: totalDays }))
      setFeedback(`Added ${additionalDays} service days to all ${selectedProgram.name} beneficiaries. Existing meal balances were not changed.`)
      setSelectedProgram(null)
    } catch {
      setActionError('Could not save the program-wide extension. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f8f5] text-ink">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#e9ede8] bg-white px-5 py-6 lg:flex">
        <Brand />
        <div className="mb-3 mt-10 px-3 text-[9px] font-bold tracking-[1.4px] text-[#a0a9a2]">WORKSPACE</div>
        <nav aria-label="Admin navigation" className="space-y-1">
          {[
            { label: 'Overview', icon: 'overview', href: '/admin' },
            { label: 'Scanner', icon: 'scanner', href: '/scanner' },
            { label: 'Meal activity', icon: 'activity', href: '/activity' },
            { label: 'Members', icon: 'members', href: '/members' },
            { label: 'Users', icon: 'members', href: '/users' },
            { label: 'Import members', icon: 'bulkImport', href: '/imports' },
            { label: 'Programs', icon: 'programs', href: '/programs', selected: true },
            { label: 'Reports', icon: 'reports', href: '/reports' },
            { label: 'Notifications', icon: 'notifications', href: '/notifications' },
            { label: 'Settings', icon: 'settings', href: '/settings' },
          ].map((item) => (
            <a key={item.label} aria-current={item.selected ? 'page' : undefined} className={`flex h-11 items-center gap-3 rounded-md px-3 text-[12px] font-medium no-underline transition ${item.selected ? 'bg-[#eaf2e9] text-forest' : 'text-[#68766d] hover:bg-[#f5f7f3] hover:text-forest'}`} href={item.href}>
              <Icon name={item.icon} size={18} />{item.label}
              {item.selected && <span className="ml-auto size-1.5 rounded-full bg-forest" />}
            </a>
          ))}
        </nav>
        <div className="mt-auto rounded-lg bg-[#f5f7f2] p-4">
          <span className="text-[9px] font-bold tracking-[1px] text-forest">PROGRAM OVERVIEW</span>
          <p className="mb-0 mt-2 text-[11px] leading-[1.6] text-[#718078]">Review meal allocations, serving progress, and member counts.</p>
        </div>
        <a className="mt-5 flex items-center gap-3 border-t border-[#edf0eb] pt-5 text-left no-underline" href="/settings">
          {profile.avatar ? <img alt="" className="size-9 rounded-full object-cover" src={profile.avatar} /> : <span className="grid size-9 place-items-center rounded-full bg-[#e8f0e7] text-[10px] font-bold text-forest">{getProfileInitials(profile.displayName)}</span>}
          <span><strong className="block text-[11px] font-semibold text-ink">{profile.displayName}</strong><small className="mt-1 block text-[9px] text-[#87928a]">@{profile.username}</small></span>
        </a>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#e9ede8] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 lg:hidden"><Brand /><WorkspaceMobileMenu /></div>
          <div className="hidden items-center gap-2 text-[11px] text-[#87928a] lg:flex">
            <a className="text-[#87928a] no-underline hover:text-forest" href="/admin">Workspace</a>
            <Icon name="chevron" size={14} /><span className="font-semibold text-[#35443a]">Programs</span>
          </div>
          <span className="ml-auto hidden text-[10px] text-[#89948c] sm:inline">Sunday, 29 November 2026</span>
          <a aria-label="Profile settings" className="ml-3 grid size-8 place-items-center rounded-full bg-[#e8f0e7] text-[10px] font-bold text-forest lg:hidden" href="/settings">
            {profile.avatar ? <img alt="" className="size-8 rounded-full object-cover" src={profile.avatar} /> : getProfileInitials(profile.displayName)}
          </a>
        </header>

        <main className="mx-auto max-w-[1370px] px-5 pb-10 pt-7 md:px-8 md:pt-9">
          <div>
            <span className="text-[9px] font-bold tracking-[1.5px] text-forest">MEAL SERVICE MANAGEMENT</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Programs</h1>
            <p className="m-0 text-[12px] text-[#78847c]">Track meal allocations and progress across your programs.</p>
          </div>

          <section aria-label="Program statistics" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: 'Total programs', value: '12', detail: 'Across all locations', color: 'bg-[#edf0f8] text-[#6679a4]', icon: 'programs' },
              { label: 'Active programs', value: '9', detail: 'Currently serving meals', color: 'bg-[#eaf3e9] text-[#438357]', icon: 'activity' },
              { label: 'Ending soon', value: '2', detail: 'Within the next 30 days', color: 'bg-[#fbf2e7] text-[#a7783c]', icon: 'reports' },
              { label: 'Meals allocated', value: '26,000', detail: 'This month', color: 'bg-[#e8f2e9] text-forest', icon: 'meal' },
            ].map((stat) => (
              <article className="rounded-lg border border-[#e9ede8] bg-white p-4 md:p-[18px]" key={stat.label}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium text-[#748078]">{stat.label}</span>
                  <span className={`grid size-8 place-items-center rounded-md ${stat.color}`}><Icon name={stat.icon} size={17} /></span>
                </div>
                <strong className="mt-3 block text-[25px] font-semibold tracking-[-1px]">{stat.value}</strong>
                <span className="mt-1.5 block text-[9px] text-[#9aa39c]">{stat.detail}</span>
              </article>
            ))}
          </section>

          <section className="mt-5 rounded-lg border border-[#e9ede8] bg-white">
            <div className="border-b border-[#edf0eb] px-4 py-4 md:px-5">
              <h2 className="m-0 text-[14px] font-semibold">Program directory</h2>
              <p className="mb-0 mt-1 text-[10px] text-[#8a958d]">Review meal-service progress or extend service days for every beneficiary in a program.</p>
            </div>
            {feedback && <p aria-live="polite" className="m-0 border-b border-[#edf0eb] bg-[#f2f8f1] px-5 py-2.5 text-[10px] text-[#39764d]">{feedback}</p>}
            <div className="flex flex-wrap gap-2.5 px-4 py-3 md:px-5">
              <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-[#e5eae4] px-3 text-[#87928a] sm:max-w-[360px]">
                <Icon name="search" size={15} />
                <input aria-label="Search programs" className="w-full border-0 bg-transparent text-[10px] text-ink outline-none placeholder:text-[#a0a9a2]" onChange={(event) => setQuery(event.target.value)} placeholder="Search program, location, or ID..." value={query} />
              </label>
              <label className="relative flex h-9 items-center rounded-md border border-[#e5eae4]">
                <span className="sr-only">Filter programs by status</span>
                <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-[10px] text-[#647168] outline-none" onChange={(event) => setStatus(event.target.value)} value={status}>
                  <option>All programs</option><option>Active</option><option>Ending soon</option><option>Paused</option>
                </select>
                <span className="pointer-events-none absolute right-2.5 text-[#849087]"><Icon name="down" size={13} /></span>
              </label>
            </div>
            <div className="overflow-x-auto">
              <table className="responsive-table w-full min-w-[950px] border-collapse text-left">
                <thead><tr className="bg-[#fafbf9] text-[9px] font-semibold text-[#89948c]">
                  <th className="px-5 py-3 font-medium">PROGRAM</th><th className="px-4 py-3 font-medium">LOCATION</th><th className="px-4 py-3 font-medium">MEALS SERVED</th><th className="px-4 py-3 font-medium">MEMBERS</th><th className="px-4 py-3 font-medium">EXTRA SERVICE DAYS</th><th className="px-4 py-3 font-medium">STATUS</th><th className="px-4 py-3 font-medium">ACTIONS</th>
                </tr></thead>
                <tbody>
                  {pagination.pageItems.map((program) => {
                    const progress = Math.round((program.served / program.allocation) * 100)
                    return (
                      <tr className="border-t border-[#f0f2ef] text-[10px] transition hover:bg-[#fcfdfb]" key={program.id}>
                        <td className="px-5 py-3.5" data-label="Program"><div className="flex items-center gap-2.5"><span className={`grid size-9 shrink-0 place-items-center rounded-lg text-[9px] font-semibold ${program.color}`}>{program.initials}</span><span><strong className="block font-semibold text-[#35443a]">{program.name}</strong><small className="mt-1 block text-[9px] text-[#98a29b]">{program.id} · {program.description}</small></span></div></td>
                        <td className="px-4 py-3.5 text-[#5f6d63]" data-label="Location">{program.location}</td>
                        <td className="px-4 py-3.5" data-label="Meals served"><div className="min-w-[130px]"><div className="flex justify-between gap-2 text-[9px]"><strong className="font-semibold text-[#536158]">{program.served.toLocaleString()} / {program.allocation.toLocaleString()}</strong><span className="text-[#8a958d]">{progress}%</span></div><div aria-label={`${progress}% of allocated meals served`} className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#edf1ec]"><div className="h-full rounded-full bg-forest" style={{ width: `${progress}%` }} /></div></div></td>
                        <td className="px-4 py-3.5 text-[#5f6d63]" data-label="Members">{program.members}</td>
                        <td className="px-4 py-3.5 text-[#5f6d63]" data-label="Extra service days">{programServiceDays[program.name] ?? 0} days</td>
                        <td className="px-4 py-3.5" data-label="Status"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-medium ${program.status === 'Active' ? 'bg-[#eaf3e9] text-[#39764d]' : program.status === 'Ending soon' ? 'bg-[#fbf2e7] text-[#a7783c]' : 'bg-[#f0f1ef] text-[#727d75]'}`}><span className={`size-1.5 rounded-full ${program.status === 'Active' ? 'bg-[#5c9b6b]' : program.status === 'Ending soon' ? 'bg-[#d6a158]' : 'bg-[#929b94]'}`} />{program.status}</span></td>
                        <td className="px-4 py-3.5" data-label="Actions"><button className="whitespace-nowrap rounded-md border border-[#cfe2d0] px-2.5 py-1.5 text-[9px] font-medium text-forest hover:bg-[#f2f8f1]" onClick={() => openTopUp(program)} type="button">Top up days</button></td>
                      </tr>
                    )
                  })}
                  {filteredPrograms.length === 0 && <tr><td className="px-5 py-10 text-center text-[11px] text-[#87928a]" colSpan="7">No programs match your search.</td></tr>}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
            <div className="border-t border-[#edf0eb] px-5 py-3 text-right text-[9px] text-[#89948c]">
              Program extensions are demo-only and saved in this browser
            </div>
          </section>
          <footer className="py-5 text-[9px] text-[#9aa39c]">© 2026 MyTrack · Program administration</footer>
        </main>
      </div>
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#17251d]/40 p-4">
          <section aria-labelledby="program-topup-title" aria-modal="true" className="w-full max-w-[440px] rounded-lg border border-[#e9ede8] bg-white p-5 shadow-xl" role="dialog">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="m-0 text-[15px] font-semibold" id="program-topup-title">Top up program service days</h2>
                <p className="mb-0 mt-1 text-[10px] text-[#8a958d]">{selectedProgram.name} · {selectedProgram.members} beneficiaries</p>
              </div>
              <button aria-label="Close dialog" className="rounded px-2 py-1 text-[#748078] hover:bg-[#f5f7f3]" onClick={() => setSelectedProgram(null)} type="button">×</button>
            </div>
            <form className="mt-5" onSubmit={applyProgramTopUp}>
              <p className="mb-3 text-[10px] text-[#68766d]">Current program extension: <strong className="text-[#35443a]">{programServiceDays[selectedProgram.name] ?? 0} days</strong>. Adding days preserves each beneficiary’s existing meal balance.</p>
              <label className="block text-[10px] font-medium text-[#536158]">Additional service days<input autoFocus className="mt-1 h-10 w-full rounded-md border border-[#dce4dc] px-3 text-[11px] text-ink outline-none focus:border-forest" min="1" onChange={(event) => setDaysToAdd(event.target.value)} required step="1" type="number" value={daysToAdd} /></label>
              {actionError && <p className="mb-0 mt-3 text-[10px] text-[#a84f3b]" role="alert">{actionError}</p>}
              <div className="flex justify-end gap-2 pt-4"><button className="rounded-md border border-[#dce4dc] px-3 py-2 text-[10px] font-medium text-[#536158]" onClick={() => setSelectedProgram(null)} type="button">Cancel</button><button className="rounded-md bg-forest px-3 py-2 text-[10px] font-semibold text-white hover:bg-forest-dark" type="submit">Apply to All</button></div>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

export default ProgramsDashboard
