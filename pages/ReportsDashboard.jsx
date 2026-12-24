import { useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import usePagination from '../src/hooks/usePagination'
import { buildAttendanceReport, isAttendedTime, memberHistory, notAttended } from '../src/services/attendanceReport'
import { downloadExcel } from '../src/services/excelExport'
import { accessEndDate, addDays, datesBetween, formatDate, localDateKey, mealTypes, packageLabel } from '../src/services/mealAccess'
import { getScanLog } from '../src/services/mealScans'
import { getMembers } from '../src/services/members'

const dateClassName = 'h-9 rounded-md border border-border bg-white px-2.5 text-xs text-ink outline-none focus:border-forest'
const pillClassName = (active) => `rounded-full border px-3 py-1 text-xs font-medium transition ${active ? 'border-forest bg-forest text-white' : 'border-border text-muted hover:text-forest'}`

function MealCell({ value }) {
  if (value === null) return <span className="text-muted">—</span>
  if (value === notAttended) return <span className="font-medium text-danger">Not attended</span>
  if (!isAttendedTime(value)) return <span className="text-muted">{value}</span>
  return <span className="font-medium tabular-nums text-ink">{value.slice(0, 5)}</span>
}

function initialMemberId(members) {
  const wanted = new URLSearchParams(window.location.search).get('member')
  return members.some((member) => member.id === wanted) ? wanted : members[0]?.id ?? ''
}

function ReportsDashboard() {
  const [members] = useState(getMembers)
  const [scanLog] = useState(getScanLog)
  const [today] = useState(() => localDateKey(new Date()))
  const [fromDate, setFromDate] = useState(today)
  const [toDate, setToDate] = useState(today)
  const [mealView, setMealView] = useState('All meals')
  const [query, setQuery] = useState('')
  const [onlyMissed, setOnlyMissed] = useState(false)
  const [historyMemberId, setHistoryMemberId] = useState(() => initialMemberId(members))

  const report = useMemo(() => buildAttendanceReport(members, scanLog, fromDate, toDate), [members, scanLog, fromDate, toDate])
  const shownMeals = useMemo(() => (mealView === 'All meals' ? mealTypes : [mealView]), [mealView])
  const rows = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return report.rows.filter((row) => {
      const matchesSearch = !searchTerm || [row.member.name, row.member.id, row.member.regNumber ?? ''].some((value) => value.toLowerCase().includes(searchTerm))
      const relevant = shownMeals.some((meal) => row.meals[meal] !== null)
      const missed = shownMeals.some((meal) => row.meals[meal] === notAttended)
      return matchesSearch && relevant && (!onlyMissed || missed)
    })
  }, [report, query, shownMeals, onlyMissed])
  const pagination = usePagination(rows, 12, `${fromDate}\n${toDate}\n${mealView}\n${query}\n${onlyMissed}`)

  const dailyTotals = useMemo(() => datesBetween(fromDate, toDate < today ? toDate : today).reverse().map((date) => {
    const dayRows = report.rows.filter((row) => row.date === date)
    return { date, meals: Object.fromEntries(mealTypes.map((meal) => [meal, dayRows.filter((row) => isAttendedTime(row.meals[meal])).length])) }
  }), [report, fromDate, toDate, today])

  const historyMember = members.find((member) => member.id === historyMemberId)
  const history = useMemo(() => (historyMember ? memberHistory(historyMember, scanLog) : null), [historyMember, scanLog])
  const rangeLabel = fromDate === toDate ? formatDate(fromDate) : `${formatDate(fromDate)} – ${formatDate(toDate)}`
  const preset = fromDate === today && toDate === today ? 'today' : fromDate === addDays(today, -1) && toDate === addDays(today, -1) ? 'yesterday' : fromDate === addDays(today, -6) && toDate === today ? 'week' : ''

  function choosePreset(name) {
    if (name === 'today') { setFromDate(today); setToDate(today) }
    if (name === 'yesterday') { setFromDate(addDays(today, -1)); setToDate(addDays(today, -1)) }
    if (name === 'week') { setFromDate(addDays(today, -6)); setToDate(today) }
  }

  function exportReport() {
    const cellText = (value) => value ?? '—'
    const attendance = [
      ['Member ID', 'Full name', 'Registration number', 'Meal package', 'Date', ...mealTypes],
      ...report.rows.map((row) => [row.member.id, row.member.name, row.member.regNumber ?? '', packageLabel(row.member.packageId), formatDate(row.date, { day: '2-digit', month: '2-digit', year: 'numeric' }), ...mealTypes.map((meal) => cellText(row.meals[meal]))]),
    ]
    const summary = [
      ['Date', ...mealTypes.map((meal) => `${meal} received`), 'Total'],
      ...dailyTotals.map((day) => [formatDate(day.date, { day: '2-digit', month: '2-digit', year: 'numeric' }), ...mealTypes.map((meal) => day.meals[meal]), mealTypes.reduce((sum, meal) => sum + day.meals[meal], 0)]),
      [],
      ['Meal', 'Expected', 'Received', 'Not attended'],
      ...mealTypes.map((meal) => [meal, report.totals[meal].expected, report.totals[meal].attended, report.totals[meal].missed]),
    ]
    const missed = [
      ['Member ID', 'Full name', 'Registration number', 'Phone number', 'Date', 'Meals not attended'],
      ...report.rows.filter((row) => mealTypes.some((meal) => row.meals[meal] === notAttended)).map((row) => [row.member.id, row.member.name, row.member.regNumber ?? '', row.member.phone ?? '', formatDate(row.date, { day: '2-digit', month: '2-digit', year: 'numeric' }), mealTypes.filter((meal) => row.meals[meal] === notAttended).join(', ')]),
    ]
    downloadExcel(`attendance-report-${fromDate}${fromDate === toDate ? '' : `-to-${toDate}`}.xlsx`, [
      { sheet: 'Attendance', data: attendance, columns: [{ width: 12 }, { width: 26 }, { width: 20 }, { width: 26 }, { width: 12 }, { width: 14 }, { width: 14 }, { width: 14 }] },
      { sheet: 'Daily totals', data: summary, columns: [{ width: 14 }, { width: 18 }, { width: 18 }, { width: 18 }, { width: 10 }] },
      { sheet: 'Not attended', data: missed, columns: [{ width: 12 }, { width: 26 }, { width: 20 }, { width: 18 }, { width: 12 }, { width: 30 }] },
    ])
  }

  function exportHistory() {
    const data = [['Date', 'Time', 'Meal'], ...history.records.map((record) => [formatDate(record.date, { day: '2-digit', month: '2-digit', year: 'numeric' }), record.time, record.meal])]
    downloadExcel(`attendance-${historyMember.id}.xlsx`, [{ sheet: historyMember.id, data, columns: [{ width: 14 }, { width: 10 }, { width: 12 }] }])
  }

  return (
    <AdminLayout title="Reports" note={{ title: 'ATTENDANCE REPORTS', text: 'Download daily or date-range attendance as an Excel file.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-[1.5px] text-forest">ATTENDANCE REPORTS</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Reports</h1>
            <p className="m-0 text-[12px] text-muted">See who received each meal and when, and who did not attend.</p>
          </div>
          <button className="inline-flex h-10 items-center gap-2 rounded-md bg-forest px-3.5 text-[13px] font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!report.rows.length} onClick={exportReport} type="button"><Icon name="download" size={15} />Download Excel report</button>
        </div>

        <section aria-label="Report period" className="mt-6 flex flex-wrap items-center gap-2.5 rounded-lg border border-border bg-white px-4 py-3 md:px-5">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quick periods">
            <button aria-pressed={preset === 'today'} className={pillClassName(preset === 'today')} onClick={() => choosePreset('today')} type="button">Today</button>
            <button aria-pressed={preset === 'yesterday'} className={pillClassName(preset === 'yesterday')} onClick={() => choosePreset('yesterday')} type="button">Yesterday</button>
            <button aria-pressed={preset === 'week'} className={pillClassName(preset === 'week')} onClick={() => choosePreset('week')} type="button">Last 7 days</button>
          </div>
          <label className="flex items-center gap-1.5 text-xs text-muted">From<input className={dateClassName} max={toDate} onChange={(event) => setFromDate(event.target.value || toDate)} type="date" value={fromDate} /></label>
          <label className="flex items-center gap-1.5 text-xs text-muted">To<input className={dateClassName} min={fromDate} onChange={(event) => setToDate(event.target.value || fromDate)} type="date" value={toDate} /></label>
          <div className="ml-auto flex flex-wrap gap-1.5" role="group" aria-label="Meals shown">
            {['All meals', ...mealTypes].map((meal) => <button aria-pressed={mealView === meal} className={pillClassName(mealView === meal)} key={meal} onClick={() => setMealView(meal)} type="button">{meal}</button>)}
          </div>
        </section>

        <section aria-label={`Meal totals for ${rangeLabel}`} className="mt-4 grid gap-3 md:grid-cols-3">
          {mealTypes.map((meal) => {
            const total = report.totals[meal]
            const percent = total.expected ? Math.round((total.attended / total.expected) * 100) : 0
            return (
              <article className={`rounded-lg border bg-white p-4 md:p-[18px] ${mealView === meal ? 'border-forest' : 'border-border'}`} key={meal}>
                <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted">{meal}</span><span className="text-xs text-muted">{rangeLabel}</span></div>
                <strong className="mt-3 block text-[25px] font-semibold tracking-[-1px]">{total.attended}<span className="text-[15px] font-medium text-muted"> / {total.expected}</span></strong>
                <div aria-label={`${percent}% attended`} className="mt-2 h-1.5 overflow-hidden rounded-full bg-background"><div className="h-full rounded-full bg-forest" style={{ width: `${percent}%` }} /></div>
                <span className="mt-2 block text-xs text-muted">{percent}% attended · <span className={total.missed ? 'text-danger' : ''}>{total.missed} not attended</span></span>
              </article>
            )
          })}
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
            <div><h2 className="m-0 text-[14px] font-semibold">Attendance by member</h2><p className="mb-0 mt-1 text-xs text-muted">Time each meal was received · {rangeLabel}. “—” means the meal is not in the member’s package.</p></div>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-primary"><input checked={onlyMissed} className="accent-forest" onChange={(event) => setOnlyMissed(event.target.checked)} type="checkbox" />Only members who did not attend</label>
          </div>
          <div className="px-4 py-3 md:px-5">
            <label className="flex h-9 max-w-[360px] items-center gap-2 rounded-md border border-border px-3 text-muted">
              <Icon name="search" size={15} />
              <input aria-label="Search the report" className="w-full border-0 bg-transparent text-xs text-ink outline-none placeholder:text-muted" onChange={(event) => setQuery(event.target.value)} placeholder="Search name, member ID, reg. number…" value={query} />
            </label>
          </div>
          <div aria-label="Attendance by member" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
            <table className="responsive-table w-full min-w-[720px] border-collapse text-left">
              <thead><tr className="bg-background text-xs font-semibold text-muted">
                <th className="px-5 py-3 font-medium">MEMBER</th><th className="px-4 py-3 font-medium">DATE</th>
                {shownMeals.map((meal) => <th className="px-4 py-3 font-medium" key={meal}>{meal.toUpperCase()}</th>)}
              </tr></thead>
              <tbody>
                {pagination.pageItems.map((row) => (
                  <tr className="border-t border-border text-xs" key={`${row.member.id}-${row.date}`}>
                    <td className="px-5 py-3" data-label="Member"><strong className="block font-semibold text-ink">{row.member.name}</strong><small className="mt-0.5 block text-muted">{[row.member.id, row.member.regNumber].filter(Boolean).join(' · ')}</small></td>
                    <td className="px-4 py-3 text-muted" data-label="Date">{formatDate(row.date)}</td>
                    {shownMeals.map((meal) => <td className="px-4 py-3" data-label={meal} key={meal}><MealCell value={row.meals[meal]} /></td>)}
                  </tr>
                ))}
                {rows.length === 0 && <tr><td className="px-5 py-10 text-center text-[13px] text-muted" colSpan={2 + shownMeals.length}>{toDate > today && fromDate > today ? 'These dates are in the future.' : 'No members had meal access in this period.'}</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
        </section>

        {dailyTotals.length > 1 && (
          <section className="mt-5 rounded-lg border border-border bg-white">
            <div className="border-b border-border px-4 py-4 md:px-5"><h2 className="m-0 text-[14px] font-semibold">Daily totals</h2><p className="mb-0 mt-1 text-xs text-muted">Meals received each day</p></div>
            <div aria-label="Daily totals" className="min-w-0 max-w-full overflow-x-auto" role="region" tabIndex={0}>
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead><tr className="bg-background text-xs font-semibold text-muted"><th className="px-5 py-3 font-medium">DATE</th>{mealTypes.map((meal) => <th className="px-4 py-3 font-medium" key={meal}>{meal.toUpperCase()}</th>)}<th className="px-4 py-3 font-medium">TOTAL</th></tr></thead>
                <tbody>
                  {dailyTotals.map((day) => (
                    <tr className="border-t border-border text-xs" key={day.date}>
                      <td className="px-5 py-3 text-ink">{formatDate(day.date, { weekday: 'short', day: 'numeric', month: 'short' })}</td>
                      {mealTypes.map((meal) => <td className="px-4 py-3 tabular-nums text-muted" key={meal}>{day.meals[meal]}</td>)}
                      <td className="px-4 py-3 font-semibold tabular-nums text-ink">{mealTypes.reduce((sum, meal) => sum + day.meals[meal], 0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section className="mt-5 scroll-mt-20 rounded-lg border border-border bg-white" id="member-history">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
            <div><h2 className="m-0 text-[14px] font-semibold">Member attendance history</h2><p className="mb-0 mt-1 text-xs text-muted">Every meal one member received during their access period.</p></div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="relative flex h-9 items-center rounded-md border border-border">
                <span className="sr-only">Choose a member</span>
                <select className="h-full max-w-[280px] appearance-none bg-transparent pl-3 pr-8 text-xs text-ink outline-none" onChange={(event) => setHistoryMemberId(event.target.value)} value={historyMemberId}>
                  {members.map((member) => <option key={member.id} value={member.id}>{member.name} · {member.id}</option>)}
                </select>
                <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
              </label>
              <button className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-semibold text-primary transition hover:bg-background disabled:opacity-50" disabled={!history?.records.length} onClick={exportHistory} type="button"><Icon name="download" size={14} />Excel</button>
            </div>
          </div>
          {historyMember && history && (
            <div className="grid gap-4 p-4 md:grid-cols-[260px_minmax(0,1fr)] md:p-5">
              <dl className="m-0 space-y-2.5 rounded-md bg-background p-4 text-xs">
                <div><dt className="text-muted">Package</dt><dd className="m-0 mt-0.5 font-semibold text-ink">{packageLabel(historyMember.packageId)}</dd></div>
                <div><dt className="text-muted">Access</dt><dd className="m-0 mt-0.5 font-semibold text-ink">{formatDate(historyMember.accessStart)} – {formatDate(accessEndDate(historyMember.accessStart, historyMember.accessDays))}</dd></div>
                <div><dt className="text-muted">Meals received</dt><dd className="m-0 mt-0.5 font-semibold text-ink">{history.attended} of {history.expected} expected so far</dd></div>
              </dl>
              {history.records.length ? (
                <ul className="m-0 max-h-[320px] list-none divide-y divide-border overflow-y-auto rounded-md border border-border p-0">
                  {history.records.map((record) => (
                    <li className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs" key={record.id}>
                      <span className="text-ink">{formatDate(record.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      <span className="text-muted">{record.meal} · <span className="tabular-nums text-ink">{record.time}</span></span>
                    </li>
                  ))}
                </ul>
              ) : <p className="m-0 self-center text-center text-[13px] text-muted">No meals recorded for this member yet.</p>}
            </div>
          )}
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · Reports · Frontend preview: data is saved in this browser until the backend is connected.</footer>
      </main>
    </AdminLayout>
  )
}

export default ReportsDashboard
