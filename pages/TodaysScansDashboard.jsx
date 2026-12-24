import { useEffect, useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import ScannerLayout from '../src/components/layout/ScannerLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import ScanHistory from '../src/components/scanner/ScanHistory'
import usePagination from '../src/hooks/usePagination'
import { isAdminAuthenticated } from '../src/services/adminAuth'
import { getScanLog, localDateKey, rejectedResults, scanResults } from '../src/services/mealScans'

const refusedResults = rejectedResults.filter((result) => result !== 'alreadyServed')

const statCards = [
  { label: 'Meals approved', tone: 'text-success', count: (scans) => scans.filter((scan) => scan.result === 'served').length },
  { label: 'Already received', tone: 'text-warning', count: (scans) => scans.filter((scan) => scan.result === 'alreadyServed').length },
  { label: 'Rejected', tone: 'text-danger', count: (scans) => scans.filter((scan) => refusedResults.includes(scan.result)).length },
  { label: 'Total scans', tone: 'text-ink', count: (scans) => scans.length },
]

// Every pass scanned on this device today, with totals, search and a result filter.
// Opened at /scanner#todays-scans.
function TodaysScansDashboard() {
  // Admins see the page inside their workspace; scanner staff in their own.
  const [Layout] = useState(() => (isAdminAuthenticated() ? AdminLayout : ScannerLayout))
  const [scanLog, setScanLog] = useState(getScanLog)
  const [query, setQuery] = useState('')
  const [resultFilter, setResultFilter] = useState('all')
  const [today] = useState(() => localDateKey(new Date()))

  // Show scans made in another tab (for example the scanner) without reloading.
  useEffect(() => {
    const reload = () => setScanLog(getScanLog())
    window.addEventListener('storage', reload)
    return () => window.removeEventListener('storage', reload)
  }, [])

  const todaysScans = useMemo(() => scanLog.filter((scan) => scan.date === today).reverse(), [scanLog, today])

  const filteredScans = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return todaysScans.filter((scan) => {
      const matchesSearch = !searchTerm || [scan.name, scan.memberId, scan.regNumber ?? ''].some((value) => value.toLowerCase().includes(searchTerm))
      const matchesResult = resultFilter === 'all' || scan.result === resultFilter
      return matchesSearch && matchesResult
    })
  }, [query, resultFilter, todaysScans])

  const pagination = usePagination(filteredScans, 10, `${query}\n${resultFilter}`)
  const isFiltering = query.trim() !== '' || resultFilter !== 'all'

  return (
    <Layout title="Today’s scans" note={{ title: 'ON THIS DEVICE', text: 'This list shows scans saved on this device today. It starts again each day.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-[1.5px] text-forest">MEAL SERVICE TOOLS</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Today’s scans</h1>
            <p className="m-0 text-sm text-muted">Every meal pass scanned on this device today, newest first.</p>
          </div>
          <a className="inline-flex h-10 items-center gap-2 rounded-md bg-forest px-4 text-sm font-semibold text-white no-underline transition hover:bg-forest-dark" href="/scanner">
            <Icon name="scanner" size={17} />Scan a pass
          </a>
        </div>

        <section aria-label="Today’s totals" className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {statCards.map((card) => (
            <article className="rounded-lg border border-border bg-white p-4" key={card.label}>
              <span className="text-xs font-medium text-muted">{card.label}</span>
              <strong className={`mt-2 block text-[26px] font-semibold ${card.tone}`}>{card.count(todaysScans)}</strong>
            </article>
          ))}
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div>
              <h2 className="m-0 text-base font-semibold">Scan list</h2>
              <p className="mb-0 mt-1 text-xs text-muted">{filteredScans.length} of {todaysScans.length} {todaysScans.length === 1 ? 'scan' : 'scans'}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 border-b border-border px-4 py-3 md:px-5">
            <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-border px-3 text-muted sm:max-w-[360px]">
              <Icon name="search" size={15} />
              <input aria-label="Search today’s scans" className="w-full border-0 bg-transparent text-xs text-ink outline-none placeholder:text-muted" onChange={(event) => setQuery(event.target.value)} placeholder="Search name, member ID or reg. number..." value={query} />
            </label>
            <label className="relative flex h-9 items-center rounded-md border border-border">
              <span className="sr-only">Filter scans by result</span>
              <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none" onChange={(event) => setResultFilter(event.target.value)} value={resultFilter}>
                <option value="all">All results</option>
                {Object.entries(scanResults).map(([key, { title }]) => <option key={key} value={key}>{title}</option>)}
              </select>
              <span className="pointer-events-none absolute right-2 text-muted"><Icon name="down" size={14} /></span>
            </label>
          </div>
          <ScanHistory emptyMessage={isFiltering ? 'No scans match your search.' : undefined} scans={pagination.pageItems} />
          {filteredScans.length > pagination.pageSize && (
            <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
          )}
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · Scanner workspace</footer>
      </main>
    </Layout>
  )
}

export default TodaysScansDashboard
