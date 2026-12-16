import { useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import usePagination from '../src/hooks/usePagination'

const activityRecords = [
  { id: 'MT-2048', name: 'Amara Niyonzima', email: 'amara.n@example.org', meal: 'Lunch', location: 'Kigali Centre', time: '12:42 PM', status: 'Verified', initials: 'AN', color: 'bg-background text-primary' },
  { id: 'MT-1932', name: 'Jean Claude Mugenzi', email: 'jc.mugenzi@example.org', meal: 'Lunch', location: 'Kigali Centre', time: '12:36 PM', status: 'Verified', initials: 'JM', color: 'bg-danger-soft text-danger' },
  { id: 'MT-2175', name: 'Aline Uwase', email: 'aline.uwase@example.org', meal: 'Lunch', location: 'Nyamirambo Hub', time: '12:21 PM', status: 'Verified', initials: 'AU', color: 'bg-background text-primary' },
  { id: 'MT-1851', name: 'Eric Habimana', email: 'eric.h@example.org', meal: 'Breakfast', location: 'Kigali Centre', time: '11:58 AM', status: 'Reviewed', initials: 'EH', color: 'bg-background text-primary' },
  { id: 'MT-2260', name: 'Mireille Kayitesi', email: 'mireille.k@example.org', meal: 'Lunch', location: 'Remera Kitchen', time: '11:43 AM', status: 'Verified', initials: 'MK', color: 'bg-background text-primary' },
  { id: 'MT-1764', name: 'Patrick Ndayisaba', email: 'patrick.n@example.org', meal: 'Breakfast', location: 'Nyamirambo Hub', time: '10:16 AM', status: 'Reviewed', initials: 'PN', color: 'bg-danger-soft text-danger' },
]

function MealActivityDashboard() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All status')
  const [mealType, setMealType] = useState('All meals')

  const filteredRecords = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return activityRecords.filter((record) => {
      const matchesSearch = !searchTerm || [record.name, record.email, record.id, record.location].some((value) => value.toLowerCase().includes(searchTerm))
      const matchesStatus = status === 'All status' || record.status === status
      const matchesMealType = mealType === 'All meals' || record.meal === mealType
      return matchesSearch && matchesStatus && matchesMealType
    })
  }, [mealType, query, status])
  const pagination = usePagination(filteredRecords)

  function exportRecords() {
    const header = ['Member', 'Member ID', 'Meal', 'Location', 'Time', 'Status']
    const rows = filteredRecords.map((record) => [record.name, record.id, record.meal, record.location, record.time, record.status])
    const csv = [header, ...rows].map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'kamuta-ltd-meal-activity.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AdminLayout title="Meal activity" note={{ title: 'MEAL ACTIVITY', text: 'Review recent check-ins and export the records matching your filters.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">SERVICE CHECK-INS</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Meal activity</h1>
          <p className="m-0 text-[12px] text-muted">Review meal check-ins across all of your serving locations.</p>
        </div>

        <section aria-label="Meal activity statistics" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Meals served today', value: '1,284', detail: 'Across all locations', color: 'bg-background text-forest', icon: 'meal' },
            { label: 'Verified check-ins', value: '1,242', detail: '96.7% of today’s meals', color: 'bg-background text-primary', icon: 'activity' },
            { label: 'Locations serving', value: '3', detail: 'Currently open', color: 'bg-background text-primary', icon: 'programs' },
            { label: 'Needs review', value: '42', detail: 'Check-ins to follow up', color: 'bg-danger-soft text-danger', icon: 'reports' },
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
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
            <div><h2 className="m-0 text-[14px] font-semibold">Check-in records</h2><p className="mb-0 mt-1 text-xs text-muted">Recent meal activity from your service locations</p></div>
            <button className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium text-primary transition hover:bg-background" onClick={exportRecords} type="button"><Icon name="download" size={14} /> Export filtered records</button>
          </div>
          <div className="flex flex-wrap gap-2.5 px-4 py-3 md:px-5">
            <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-border px-3 text-muted sm:max-w-[360px]">
              <Icon name="search" size={15} />
              <input aria-label="Search meal activity" className="w-full border-0 bg-transparent text-xs text-ink outline-none placeholder:text-muted" onChange={(event) => setQuery(event.target.value)} placeholder="Search member, ID, or location..." value={query} />
            </label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter by result</span>
              <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none" onChange={(event) => setStatus(event.target.value)} value={status}>
                <option>All status</option><option>Verified</option><option>Reviewed</option>
              </select>
              <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
            </label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter by meal</span>
              <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none" onChange={(event) => setMealType(event.target.value)} value={mealType}>
                <option>All meals</option><option>Breakfast</option><option>Lunch</option>
              </select>
              <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
            </label>
          </div>
          <div aria-label="Meal activity records table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead><tr className="bg-background text-xs font-semibold text-muted">
                <th className="px-5 py-3 font-medium">MEMBER</th><th className="px-4 py-3 font-medium">MEAL</th><th className="px-4 py-3 font-medium">LOCATION</th><th className="px-4 py-3 font-medium">TIME</th><th className="px-4 py-3 font-medium">RESULT</th>
              </tr></thead>
              <tbody>
                {pagination.pageItems.map((record) => (
                  <tr className="border-t border-border text-xs transition hover:bg-background" key={record.id}>
                    <td className="px-5 py-3.5" data-label="Member"><div className="flex items-center gap-2.5"><span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold ${record.color}`}>{record.initials}</span><span><strong className="block font-semibold text-ink">{record.name}</strong><small className="mt-1 block text-xs text-muted">{record.id} · {record.email}</small></span></div></td>
                    <td className="px-4 py-3.5 text-muted" data-label="Meal">{record.meal}</td>
                    <td className="px-4 py-3.5 text-muted" data-label="Location">{record.location}</td>
                    <td className="px-4 py-3.5 text-muted" data-label="Time">{record.time}</td>
                    <td className="px-4 py-3.5" data-label="Result"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${record.status === 'Verified' ? 'bg-background text-primary' : 'bg-danger-soft text-danger'}`}><span className={`size-1.5 rounded-full ${record.status === 'Verified' ? 'bg-primary' : 'bg-accent-dark'}`} />{record.status}</span></td>
                  </tr>
                ))}
                {filteredRecords.length === 0 && <tr><td className="px-5 py-10 text-center text-[13px] text-muted" colSpan="5">No meal records match your filters.</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
          <div className="border-t border-border px-5 py-3 text-right text-xs text-muted">
            Activity data is sample content
          </div>
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Kamuta Ltd · Meal activity</footer>
      </main>
    </AdminLayout>
  )
}

export default MealActivityDashboard
