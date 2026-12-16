import { useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import usePagination from '../src/hooks/usePagination'

const mealRecords = [
  { id: 'MT-2048', name: 'Amara Niyonzima', email: 'amara.n@example.org', meal: 'Lunch', location: 'Kigali Centre', time: '12:42 PM', status: 'Verified', initials: 'AN', color: 'bg-background text-primary' },
  { id: 'MT-1932', name: 'Jean Claude Mugenzi', email: 'jc.mugenzi@example.org', meal: 'Lunch', location: 'Kigali Centre', time: '12:36 PM', status: 'Verified', initials: 'JM', color: 'bg-danger-soft text-danger' },
  { id: 'MT-2175', name: 'Aline Uwase', email: 'aline.uwase@example.org', meal: 'Lunch', location: 'Nyamirambo Hub', time: '12:21 PM', status: 'Verified', initials: 'AU', color: 'bg-background text-primary' },
  { id: 'MT-1851', name: 'Eric Habimana', email: 'eric.h@example.org', meal: 'Breakfast', location: 'Kigali Centre', time: '11:58 AM', status: 'Reviewed', initials: 'EH', color: 'bg-background text-primary' },
  { id: 'MT-2260', name: 'Mireille Kayitesi', email: 'mireille.k@example.org', meal: 'Lunch', location: 'Remera Kitchen', time: '11:43 AM', status: 'Verified', initials: 'MK', color: 'bg-background text-primary' },
  { id: 'MT-1764', name: 'Patrick Ndayisaba', email: 'patrick.n@example.org', meal: 'Breakfast', location: 'Nyamirambo Hub', time: '10:16 AM', status: 'Reviewed', initials: 'PN', color: 'bg-danger-soft text-danger' },
]

const weeklyData = [
  { day: 'Mon', meals: 590, members: 430 },
  { day: 'Tue', meals: 720, members: 520 },
  { day: 'Wed', meals: 650, members: 470 },
  { day: 'Thu', meals: 850, members: 590 },
  { day: 'Fri', meals: 760, members: 550 },
  { day: 'Sat', meals: 930, members: 680 },
  { day: 'Sun', meals: 810, members: 610 },
]

const monthlyData = [
  { day: '1', meals: 520, members: 380 },
  { day: '5', meals: 670, members: 470 },
  { day: '10', meals: 610, members: 450 },
  { day: '15', meals: 790, members: 540 },
  { day: '20', meals: 730, members: 510 },
  { day: '25', meals: 910, members: 660 },
  { day: '30', meals: 820, members: 600 },
]

function ActivityChart({ data }) {
  const points = (key) => data.map((item, index) => {
    const x = 36 + index * 91
    const y = 204 - ((item[key] - 300) / 700) * 174
    return `${x},${y}`
  }).join(' ')

  return (
    <div className="mt-5">
      <div className="grid grid-cols-[28px_1fr]">
        <div className="flex h-[210px] flex-col justify-between pb-1 text-xs text-muted">
          <span>1,000</span><span>750</span><span>500</span><span>250</span><span>0</span>
        </div>
        <div className="min-w-0">
          <svg aria-label="Meal activity chart" className="h-[210px] w-full overflow-visible" preserveAspectRatio="none" role="img" viewBox="0 0 590 220">
            {[30, 73, 117, 160, 204].map((y) => <line key={y} stroke="#dee2e6" strokeDasharray="3 5" x1="0" x2="590" y1={y} y2={y} />)}
            <polygon fill="url(#meal-area)" points={`36,204 ${points('meals')} 582,204`} />
            <polyline fill="none" points={points('meals')} stroke="#2c3e50" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
            <polyline fill="none" points={points('members')} stroke="#e74c3c" strokeDasharray="5 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            {data.map((item, index) => {
              const x = 36 + index * 91
              const y = 204 - ((item.meals - 300) / 700) * 174
              return <circle key={item.day} cx={x} cy={y} fill="white" r="4.5" stroke="#2c3e50" strokeWidth="2.5" />
            })}
            <defs><linearGradient id="meal-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2c3e50" stopOpacity=".14" /><stop offset="100%" stopColor="#2c3e50" stopOpacity="0" /></linearGradient></defs>
          </svg>
          <div className="mt-1 flex justify-between text-xs text-muted">
            {data.map((item) => <span key={item.day}>{item.day}</span>)}
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
        <span className="inline-flex items-center gap-2"><span className="h-[2px] w-4 rounded bg-forest" />Meals served</span>
        <span className="inline-flex items-center gap-2"><span className="h-[2px] w-4 rounded bg-danger-soft" />Members checked in</span>
        <span className="ml-auto text-muted">Compared to previous period</span>
      </div>
    </div>
  )
}

const todayHeading = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()).toUpperCase()

function AdminDashboard() {
  const [period, setPeriod] = useState('7 days')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All activity')
  const chartData = period === '7 days' ? weeklyData : monthlyData

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase()
    return mealRecords.filter((record) => {
      const matchesSearch = !query || [record.name, record.email, record.id, record.location].some((value) => value.toLowerCase().includes(query))
      const matchesStatus = status === 'All activity' || record.status === status
      return matchesSearch && matchesStatus
    })
  }, [search, status])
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

  const stats = [
    { label: 'Meals served today', value: '1,284', change: '+12.8%', detail: 'vs. yesterday', icon: 'meal', iconClass: 'bg-background text-forest', up: true },
    { label: 'Active members', value: '2,408', change: '+4.6%', detail: 'this month', icon: 'members', iconClass: 'bg-danger-soft text-danger', up: true },
    { label: 'Active programs', value: '12', change: '2 ending soon', detail: 'in the next 30 days', icon: 'programs', iconClass: 'bg-background text-primary', up: false },
    { label: 'Meals remaining', value: '8,642', change: 'Healthy', detail: '82% of monthly target', icon: 'reports', iconClass: 'bg-background text-primary', up: false },
  ]

  return (
    <AdminLayout title="Overview" note={{ title: 'NEED A HAND?', text: 'Our team is here to help keep your program running smoothly.', link: { href: 'mailto:support@kamuta.example', label: 'Contact support →' } }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10" id="overview">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-[1.5px] text-forest">{todayHeading}</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Good morning, Jordan <span aria-hidden="true">☀</span></h1>
            <p className="m-0 text-[12px] text-muted">Here’s what’s happening across your meal programs today.</p>
          </div>
          <a className="inline-flex h-10 items-center gap-2 rounded-md bg-forest px-3.5 text-[13px] font-semibold text-white no-underline transition hover:bg-forest-dark" href="/members">
            <Icon name="members" size={15} /> View members
          </a>
        </div>

        <section aria-label="Program statistics" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article className="rounded-lg border border-border bg-white p-4 md:p-[18px]" key={stat.label}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted">{stat.label}</span>
                <span className={`grid size-8 place-items-center rounded-md ${stat.iconClass}`}><Icon name={stat.icon} size={17} /></span>
              </div>
              <strong className="mt-3 block text-[25px] font-semibold tracking-[-1px]">{stat.value}</strong>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
                <span className={stat.up ? 'font-semibold text-primary' : 'font-semibold text-muted'}>{stat.up && '↑ '}{stat.change}</span>
                <span className="text-muted">{stat.detail}</span>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.8fr)_minmax(260px,0.9fr)]">
          <article className="rounded-lg border border-border bg-white p-4 md:p-5" id="reports">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="m-0 text-[14px] font-semibold">Meal activity</h2>
                <p className="mb-0 mt-1.5 text-xs text-muted">Daily meals served and member check-ins</p>
              </div>
              <div aria-label="Chart period" className="flex rounded-md border border-border bg-background p-[3px]">
                {['7 days', '30 days'].map((option) => (
                  <button aria-pressed={period === option} className={`rounded px-2.5 py-1.5 text-xs font-medium transition ${period === option ? 'bg-white text-forest shadow-sm' : 'text-muted hover:text-forest'}`} key={option} onClick={() => setPeriod(option)} type="button">{option}</button>
                ))}
              </div>
            </div>
            <ActivityChart data={chartData} />
          </article>

          <article className="rounded-lg border border-border bg-white p-4 md:p-5" id="programs">
            <div className="flex items-start justify-between">
              <div><h2 className="m-0 text-[14px] font-semibold">Program overview</h2><p className="mb-0 mt-1.5 text-xs text-muted">Meal allocation this month</p></div>
              <button aria-label="More program options" className="grid size-7 place-items-center rounded text-muted hover:bg-background" type="button"><span aria-hidden="true">···</span></button>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="relative grid size-[110px] shrink-0 place-items-center rounded-full" style={{ background: 'conic-gradient(#2c3e50 0deg 239deg, #f8f9fa 239deg 360deg)' }}>
                <div className="grid size-[83px] place-items-center rounded-full bg-white text-center">
                  <span><strong className="block text-[22px] font-semibold tracking-tight">66%</strong><small className="text-xs text-muted">allocated</small></span>
                </div>
              </div>
              <div className="space-y-3 text-xs">
                <div><span className="block text-muted">Total monthly meals</span><strong className="mt-1 block text-[13px] font-semibold">26,000</strong></div>
                <div><span className="block text-muted">Served so far</span><strong className="mt-1 block text-[13px] font-semibold">17,358</strong></div>
              </div>
            </div>
            <div className="mt-5 border-t border-border pt-4">
              <div className="mb-2 flex justify-between text-xs"><span className="font-medium text-muted">Meals remaining</span><span className="font-semibold text-forest">8,642</span></div>
              <div aria-label="66 percent of allocated meals served" className="h-1.5 overflow-hidden rounded-full bg-background"><div className="h-full w-[66%] rounded-full bg-forest" /></div>
              <p className="mb-0 mt-3 text-xs text-muted">Your programs are on track this month.</p>
            </div>
          </article>
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white" id="activity">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
            <div><h2 className="m-0 text-[14px] font-semibold">Recent meal activity</h2><p className="mb-0 mt-1 text-xs text-muted">The latest check-ins across all locations</p></div>
            <button className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium text-primary transition hover:bg-background" onClick={exportRecords} type="button"><Icon name="download" size={14} /> Export</button>
          </div>
          <div className="flex flex-wrap gap-2.5 px-4 py-3 md:px-5">
            <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-border px-3 text-muted sm:max-w-[320px]">
              <Icon name="search" size={15} />
              <input aria-label="Search members or locations" className="w-full border-0 bg-transparent text-xs text-ink outline-none placeholder:text-muted" onChange={(event) => setSearch(event.target.value)} placeholder="Search members or locations..." value={search} />
            </label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter activity status</span>
              <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none" onChange={(event) => setStatus(event.target.value)} value={status}>
                <option>All activity</option><option>Verified</option><option>Reviewed</option>
              </select>
              <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
            </label>
          </div>
          <div aria-label="Recent meal activity table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" id="members" role="region" tabIndex={0}>
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead><tr className="bg-background text-xs font-semibold text-muted">
                <th className="px-5 py-3 font-medium">MEMBER</th><th className="px-4 py-3 font-medium">MEAL</th><th className="px-4 py-3 font-medium">LOCATION</th><th className="px-4 py-3 font-medium">TIME</th><th className="px-4 py-3 font-medium">STATUS</th><th aria-label="Details" className="px-4 py-3" />
              </tr></thead>
              <tbody>
                {pagination.pageItems.map((record) => (
                  <tr className="border-t border-border text-xs transition hover:bg-background" key={record.id}>
                    <td className="px-5 py-3.5" data-label="Member"><div className="flex items-center gap-2.5"><span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold ${record.color}`}>{record.initials}</span><span><strong className="block font-semibold text-ink">{record.name}</strong><small className="mt-1 block text-xs text-muted">{record.id} · {record.email}</small></span></div></td>
                    <td className="px-4 py-3.5 text-muted" data-label="Meal">{record.meal}</td>
                    <td className="px-4 py-3.5 text-muted" data-label="Location">{record.location}</td>
                    <td className="px-4 py-3.5 text-muted" data-label="Time">{record.time}</td>
                    <td className="px-4 py-3.5" data-label="Status"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${record.status === 'Verified' ? 'bg-background text-primary' : 'bg-danger-soft text-danger'}`}><span className={`size-1.5 rounded-full ${record.status === 'Verified' ? 'bg-primary' : 'bg-accent-dark'}`} />{record.status}</span></td>
                    <td className="px-4 py-3.5" data-label="Details"><button aria-label={`View ${record.name} activity`} className="grid size-7 place-items-center rounded text-muted hover:bg-background hover:text-forest" type="button"><Icon name="chevron" size={15} /></button></td>
                  </tr>
                ))}
                {filteredRecords.length === 0 && <tr><td className="px-5 py-10 text-center text-[13px] text-muted" colSpan="6">No meal activity matches your search.</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
          <div className="flex justify-end border-t border-border px-5 py-3 text-xs text-muted">
            <a className="inline-flex items-center gap-1 font-semibold text-forest no-underline hover:text-forest-dark" href="/activity">View all activity <Icon name="chevron" size={13} /></a>
          </div>
        </section>
        <footer className="flex flex-wrap justify-between gap-2 py-5 text-xs text-muted"><span>© 2026 Kamuta Ltd · Meal service administration</span><span>Data last updated just now</span></footer>
      </main>
    </AdminLayout>
  )
}

export default AdminDashboard