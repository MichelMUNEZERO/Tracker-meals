import { useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import { addProgramServiceDays, getProgramServiceDays } from '../src/services/programServiceDays'
import usePagination from '../src/hooks/usePagination'

const programs = [
  { id: 'PR-001', name: 'Community Lunch', description: 'Daily lunch service for community members.', location: 'Kigali Centre', allocation: 12000, served: 8460, members: 824, status: 'Active', color: 'bg-background text-forest', initials: 'CL' },
  { id: 'PR-002', name: 'Family Support', description: 'Meal assistance for families in the support network.', location: 'Nyamirambo Hub', allocation: 6800, served: 4620, members: 516, status: 'Active', color: 'bg-danger-soft text-danger', initials: 'FS' },
  { id: 'PR-003', name: 'School Meals', description: 'Nutritious meals for learners during the school term.', location: 'Remera Kitchen', allocation: 4800, served: 3420, members: 381, status: 'Ending soon', color: 'bg-background text-primary', initials: 'SM' },
  { id: 'PR-004', name: 'Emergency Meal Support', description: 'Flexible meal support for urgent community needs.', location: 'Kigali Centre', allocation: 2400, served: 858, members: 209, status: 'Paused', color: 'bg-background text-primary', initials: 'EM' },
]

function ProgramsDashboard() {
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
    <AdminLayout title="Programs" note={{ title: 'PROGRAM OVERVIEW', text: 'Review meal allocations, serving progress, and member counts.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">MEAL SERVICE MANAGEMENT</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Programs</h1>
          <p className="m-0 text-[12px] text-muted">Track meal allocations and progress across your programs.</p>
        </div>

        <section aria-label="Program statistics" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Total programs', value: '12', detail: 'Across all locations', color: 'bg-background text-primary', icon: 'programs' },
            { label: 'Active programs', value: '9', detail: 'Currently serving meals', color: 'bg-background text-primary', icon: 'activity' },
            { label: 'Ending soon', value: '2', detail: 'Within the next 30 days', color: 'bg-danger-soft text-danger', icon: 'reports' },
            { label: 'Meals allocated', value: '26,000', detail: 'This month', color: 'bg-background text-forest', icon: 'meal' },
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
            <h2 className="m-0 text-[14px] font-semibold">Program directory</h2>
            <p className="mb-0 mt-1 text-xs text-muted">Review meal-service progress or extend service days for every beneficiary in a program.</p>
          </div>
          {feedback && <p aria-live="polite" className="m-0 border-b border-border bg-background px-5 py-2.5 text-xs text-primary">{feedback}</p>}
          <div className="flex flex-wrap gap-2.5 px-4 py-3 md:px-5">
            <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-border px-3 text-muted sm:max-w-[360px]">
              <Icon name="search" size={15} />
              <input aria-label="Search programs" className="w-full border-0 bg-transparent text-xs text-ink outline-none placeholder:text-muted" onChange={(event) => setQuery(event.target.value)} placeholder="Search program, location, or ID..." value={query} />
            </label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter programs by status</span>
              <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none" onChange={(event) => setStatus(event.target.value)} value={status}>
                <option>All programs</option><option>Active</option><option>Ending soon</option><option>Paused</option>
              </select>
              <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
            </label>
          </div>
          <div aria-label="Program directory table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
            <table className="w-full min-w-[950px] border-collapse text-left">
              <thead><tr className="bg-background text-xs font-semibold text-muted">
                <th className="px-5 py-3 font-medium">PROGRAM</th><th className="px-4 py-3 font-medium">LOCATION</th><th className="px-4 py-3 font-medium">MEALS SERVED</th><th className="px-4 py-3 font-medium">MEMBERS</th><th className="px-4 py-3 font-medium">EXTRA SERVICE DAYS</th><th className="px-4 py-3 font-medium">STATUS</th><th className="px-4 py-3 font-medium">ACTIONS</th>
              </tr></thead>
              <tbody>
                {pagination.pageItems.map((program) => {
                  const progress = Math.round((program.served / program.allocation) * 100)
                  return (
                    <tr className="border-t border-border text-xs transition hover:bg-background" key={program.id}>
                      <td className="px-5 py-3.5" data-label="Program"><div className="flex items-center gap-2.5"><span className={`grid size-9 shrink-0 place-items-center rounded-lg text-xs font-semibold ${program.color}`}>{program.initials}</span><span><strong className="block font-semibold text-ink">{program.name}</strong><small className="mt-1 block text-xs text-muted">{program.id} · {program.description}</small></span></div></td>
                      <td className="px-4 py-3.5 text-muted" data-label="Location">{program.location}</td>
                      <td className="px-4 py-3.5" data-label="Meals served"><div className="min-w-[130px]"><div className="flex justify-between gap-2 text-xs"><strong className="font-semibold text-primary">{program.served.toLocaleString()} / {program.allocation.toLocaleString()}</strong><span className="text-muted">{progress}%</span></div><div aria-label={`${progress}% of allocated meals served`} className="mt-2 h-1.5 overflow-hidden rounded-full bg-background"><div className="h-full rounded-full bg-forest" style={{ width: `${progress}%` }} /></div></div></td>
                      <td className="px-4 py-3.5 text-muted" data-label="Members">{program.members}</td>
                      <td className="px-4 py-3.5 text-muted" data-label="Extra service days">{programServiceDays[program.name] ?? 0} days</td>
                      <td className="px-4 py-3.5" data-label="Status"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${program.status === 'Active' ? 'bg-background text-primary' : program.status === 'Ending soon' ? 'bg-danger-soft text-danger' : 'bg-background text-muted'}`}><span className={`size-1.5 rounded-full ${program.status === 'Active' ? 'bg-primary' : program.status === 'Ending soon' ? 'bg-accent-dark' : 'bg-border'}`} />{program.status}</span></td>
                      <td className="px-4 py-3.5" data-label="Actions"><button className="whitespace-nowrap rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-forest hover:bg-background" onClick={() => openTopUp(program)} type="button">Top up days</button></td>
                    </tr>
                  )
                })}
                {filteredPrograms.length === 0 && <tr><td className="px-5 py-10 text-center text-[13px] text-muted" colSpan="7">No programs match your search.</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
          <div className="border-t border-border px-5 py-3 text-right text-xs text-muted">
            Program extensions are demo-only and saved in this browser
          </div>
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Kamuta Ltd · Program administration</footer>
      </main>
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4">
          <section aria-labelledby="program-topup-title" aria-modal="true" className="w-full max-w-[440px] rounded-lg border border-border bg-white p-5 shadow-xl" role="dialog">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="m-0 text-[15px] font-semibold" id="program-topup-title">Top up program service days</h2>
                <p className="mb-0 mt-1 text-xs text-muted">{selectedProgram.name} · {selectedProgram.members} beneficiaries</p>
              </div>
              <button aria-label="Close dialog" className="rounded px-2 py-1 text-muted hover:bg-background" onClick={() => setSelectedProgram(null)} type="button">×</button>
            </div>
            <form className="mt-5" onSubmit={applyProgramTopUp}>
              <p className="mb-3 text-xs text-muted">Current program extension: <strong className="text-ink">{programServiceDays[selectedProgram.name] ?? 0} days</strong>. Adding days preserves each beneficiary’s existing meal balance.</p>
              <label className="block text-xs font-medium text-primary">Additional service days<input autoFocus className="mt-1 h-10 w-full rounded-md border border-border px-3 text-[13px] text-ink outline-none focus:border-forest" min="1" onChange={(event) => setDaysToAdd(event.target.value)} required step="1" type="number" value={daysToAdd} /></label>
              {actionError && <p className="mb-0 mt-3 text-xs text-danger" role="alert">{actionError}</p>}
              <div className="flex justify-end gap-2 pt-4"><button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary" onClick={() => setSelectedProgram(null)} type="button">Cancel</button><button className="rounded-md bg-forest px-3 py-2 text-xs font-semibold text-white hover:bg-forest-dark" type="submit">Apply to All</button></div>
            </form>
          </section>
        </div>
      )}
    </AdminLayout>
  )
}

export default ProgramsDashboard
