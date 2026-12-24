import { useEffect, useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import StatCard from '../src/components/common/StatCard'
import StatusBadge from '../src/components/common/StatusBadge'
import usePagination from '../src/hooks/usePagination'
import { downloadExcel } from '../src/services/excelExport'
import { formatDate, localDateKey, mealTypes } from '../src/services/mealAccess'
import { getScanLog, scanResults } from '../src/services/mealScans'

const selectClassName = 'h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none'
const dateClassName = 'h-9 rounded-md border border-border bg-white px-2.5 text-xs text-ink outline-none focus:border-forest'

// Every scan: approved scans are the attendance records, rejected ones show why.
function MealActivityDashboard() {
  const [scanLog, setScanLog] = useState(getScanLog)
  const [fromDate, setFromDate] = useState(() => localDateKey(new Date()))
  const [toDate, setToDate] = useState(() => localDateKey(new Date()))
  const [query, setQuery] = useState('')
  const [mealFilter, setMealFilter] = useState('All meals')
  const [resultFilter, setResultFilter] = useState('all')

  // Show scans made in another tab (for example the scanner) without reloading.
  useEffect(() => {
    const reload = () => setScanLog(getScanLog())
    window.addEventListener('storage', reload)
    return () => window.removeEventListener('storage', reload)
  }, [])

  const inRange = useMemo(() => scanLog.filter((scan) => scan.date >= fromDate && scan.date <= toDate), [scanLog, fromDate, toDate])
  const filtered = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return inRange.filter((scan) => {
      const matchesSearch = !searchTerm || [scan.name, scan.memberId, scan.regNumber ?? ''].some((value) => value.toLowerCase().includes(searchTerm))
      const matchesMeal = mealFilter === 'All meals' || scan.meal === mealFilter
      const matchesResult = resultFilter === 'all' || (resultFilter === 'approved' ? scan.result === 'served' : resultFilter === 'rejected' ? scan.result !== 'served' : scan.result === resultFilter)
      return matchesSearch && matchesMeal && matchesResult
    }).sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`))
  }, [inRange, query, mealFilter, resultFilter])
  const pagination = usePagination(filtered, 10, `${fromDate}\n${toDate}\n${query}\n${mealFilter}\n${resultFilter}`)

  const approved = inRange.filter((scan) => scan.result === 'served')
  const mealCount = (meal) => approved.filter((scan) => scan.meal === meal).length
  const rangeLabel = fromDate === toDate ? formatDate(fromDate) : `${formatDate(fromDate)} – ${formatDate(toDate)}`

  function exportRecords() {
    const header = ['Member ID', 'Full name', 'Registration number', 'Date', 'Time', 'Meal', 'Result']
    const rows = filtered.map((scan) => [scan.memberId, scan.name, scan.regNumber ?? '', scan.date, scan.time, scan.meal ?? '', scanResults[scan.result].title])
    downloadExcel(`meal-attendance-${fromDate}${fromDate === toDate ? '' : `-to-${toDate}`}.xlsx`, [{ sheet: 'Attendance', data: [header, ...rows], columns: [{ width: 12 }, { width: 26 }, { width: 20 }, { width: 12 }, { width: 10 }, { width: 11 }, { width: 24 }] }])
  }

  return (
    <AdminLayout title="Meal activity" note={{ title: 'ATTENDANCE', text: 'Every approved scan is an attendance record with the exact time and meal.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-[1.5px] text-forest">MEAL ATTENDANCE</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Meal activity</h1>
            <p className="m-0 text-[12px] text-muted">Approved and rejected scans, with the exact time and the meal recorded.</p>
          </div>
          <button className="inline-flex h-10 items-center gap-2 rounded-md bg-forest px-3.5 text-[13px] font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!filtered.length} onClick={exportRecords} type="button"><Icon name="download" size={15} />Export to Excel</button>
        </div>

        <section aria-label={`Totals for ${rangeLabel}`} className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <StatCard detail={rangeLabel} icon="meal" label="Meals approved" value={approved.length} />
          {mealTypes.map((meal) => <StatCard detail="Approved" key={meal} label={meal} value={mealCount(meal)} />)}
          <StatCard detail="Not served" icon="info" iconClass="bg-danger-soft text-danger" label="Rejected scans" value={inRange.length - approved.length} />
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white">
          <div className="border-b border-border px-4 py-4 md:px-5">
            <h2 className="m-0 text-[14px] font-semibold">Scan records</h2>
            <p className="mb-0 mt-1 text-xs text-muted">{filtered.length} of {inRange.length} scans · {rangeLabel}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 px-4 py-3 md:px-5">
            <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-border px-3 text-muted sm:max-w-[320px]">
              <Icon name="search" size={15} />
              <input aria-label="Search scans" className="w-full border-0 bg-transparent text-xs text-ink outline-none placeholder:text-muted" onChange={(event) => setQuery(event.target.value)} placeholder="Search name, member ID, reg. number…" value={query} />
            </label>
            <label className="flex items-center gap-1.5 text-xs text-muted">From<input className={dateClassName} max={toDate} onChange={(event) => setFromDate(event.target.value || toDate)} type="date" value={fromDate} /></label>
            <label className="flex items-center gap-1.5 text-xs text-muted">To<input className={dateClassName} min={fromDate} onChange={(event) => setToDate(event.target.value || fromDate)} type="date" value={toDate} /></label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter by meal</span>
              <select className={selectClassName} onChange={(event) => setMealFilter(event.target.value)} value={mealFilter}>
                <option>All meals</option>{mealTypes.map((meal) => <option key={meal}>{meal}</option>)}
              </select>
              <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
            </label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter by result</span>
              <select className={selectClassName} onChange={(event) => setResultFilter(event.target.value)} value={resultFilter}>
                <option value="all">All results</option><option value="approved">Approved</option><option value="rejected">All rejected</option>
                {Object.entries(scanResults).filter(([key]) => key !== 'served').map(([key, { title }]) => <option key={key} value={key}>— {title}</option>)}
              </select>
              <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
            </label>
          </div>
          <div aria-label="Scan records table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
            <table className="responsive-table w-full min-w-[760px] border-collapse text-left">
              <thead><tr className="bg-background text-xs font-semibold text-muted">
                <th className="px-5 py-3 font-medium">MEMBER</th><th className="px-4 py-3 font-medium">DATE</th><th className="px-4 py-3 font-medium">TIME</th><th className="px-4 py-3 font-medium">MEAL</th><th className="px-4 py-3 font-medium">RESULT</th>
              </tr></thead>
              <tbody>
                {pagination.pageItems.map((scan) => (
                  <tr className="border-t border-border text-xs transition hover:bg-background" key={scan.id}>
                    <td className="px-5 py-3.5" data-label="Member"><strong className="block font-semibold text-ink">{scan.name}</strong><small className="mt-1 block text-xs text-muted">{[scan.memberId, scan.regNumber].filter(Boolean).join(' · ')}</small></td>
                    <td className="px-4 py-3.5 text-muted" data-label="Date">{formatDate(scan.date)}</td>
                    <td className="px-4 py-3.5 tabular-nums text-ink" data-label="Time">{scan.time}</td>
                    <td className="px-4 py-3.5 text-ink" data-label="Meal">{scan.meal ?? '—'}</td>
                    <td className="px-4 py-3.5" data-label="Result"><StatusBadge label={scanResults[scan.result].title} tone={scanResults[scan.result].tone} /></td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td className="px-5 py-10 text-center text-[13px] text-muted" colSpan="5">No scans match these filters.</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
          <div className="border-t border-border px-5 py-3 text-xs text-muted">Frontend preview: scans are saved in this browser until the backend is connected.</div>
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · Meal activity</footer>
      </main>
    </AdminLayout>
  )
}

export default MealActivityDashboard
