import { useEffect, useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import StatCard from '../src/components/common/StatCard'
import StatusBadge from '../src/components/common/StatusBadge'
import ScanHistory from '../src/components/scanner/ScanHistory'
import { getAdminProfile } from '../src/services/adminProfile'
import { buildAttendanceReport } from '../src/services/attendanceReport'
import { addDays, datesBetween, formatDate, formatMealWindow, getMealTimes, localDateKey, mealAt, mealPackages, mealTypes, memberStatus } from '../src/services/mealAccess'
import { getScanLog, rejectedResults, scanResults } from '../src/services/mealScans'
import { getMembers } from '../src/services/members'
import { advanceDue, amountDueNow, formatMoney, getOrders, orderBalance, paymentNote, paymentTerms } from '../src/services/orders'

function greeting(date) {
  const hour = date.getHours()
  return hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
}

// Meals approved on each of the last seven days, as bars.
function WeekChart({ days }) {
  const max = Math.max(1, ...days.map((day) => day.total))
  return (
    <div className="mt-5">
      <div aria-label="Meals approved in the last 7 days" className="flex h-[190px] items-end gap-2 border-b border-border sm:gap-4" role="img">
        {days.map((day) => (
          <div className="flex h-full flex-1 flex-col items-center justify-end gap-1.5" key={day.date}>
            <span className="text-xs font-semibold tabular-nums text-ink">{day.total}</span>
            <div className="flex w-full max-w-[44px] flex-col-reverse overflow-hidden rounded-t-md" style={{ height: `${(day.total / max) * 150}px` }}>
              <span className="bg-forest" style={{ flexGrow: day.meals.Breakfast }} />
              <span className="bg-accent" style={{ flexGrow: day.meals.Lunch }} />
              <span className="bg-brand-blue" style={{ flexGrow: day.meals.Dinner }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2 sm:gap-4">
        {days.map((day) => <span className="flex-1 text-center text-xs text-muted" key={day.date}>{formatDate(day.date, { weekday: 'short' })}</span>)}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
        <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-sm bg-forest" />Breakfast</span>
        <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-sm bg-accent" />Lunch</span>
        <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-sm bg-brand-blue" />Dinner</span>
      </div>
    </div>
  )
}

function AdminDashboard() {
  const [members] = useState(getMembers)
  const [orders] = useState(getOrders)
  const [scanLog, setScanLog] = useState(getScanLog)
  const [now] = useState(() => new Date())
  const today = localDateKey(now)
  const profile = getAdminProfile()
  const [mealTimes] = useState(getMealTimes)
  const currentMeal = mealAt(now, mealTimes)

  // Show scans made in another tab (for example the scanner) without reloading.
  useEffect(() => {
    const reload = () => setScanLog(getScanLog())
    window.addEventListener('storage', reload)
    return () => window.removeEventListener('storage', reload)
  }, [])

  const statuses = useMemo(() => members.map((member) => memberStatus(member, today)), [members, today])
  const countStatus = (status) => statuses.filter((value) => value === status).length
  const todaysScans = scanLog.filter((scan) => scan.date === today)
  const approvedToday = todaysScans.filter((scan) => scan.result === 'served')
  const rejectedToday = todaysScans.filter((scan) => scan.result !== 'served')
  const todayReport = useMemo(() => buildAttendanceReport(members, scanLog, today, today, now, mealTimes), [members, scanLog, today, now, mealTimes])

  const week = useMemo(() => datesBetween(addDays(today, -6), today).map((date) => {
    const approved = scanLog.filter((scan) => scan.date === date && scan.result === 'served')
    const meals = Object.fromEntries(mealTypes.map((meal) => [meal, approved.filter((scan) => scan.meal === meal).length]))
    return { date, meals, total: approved.length }
  }), [scanLog, today])

  const packageCounts = Object.entries(mealPackages).map(([id, item]) => ({ id, label: item.label, count: members.filter((member) => member.packageId === id).length }))
  const rejectionReasons = rejectedResults
    .map((result) => ({ result, count: rejectedToday.filter((scan) => scan.result === result).length }))
    .filter((reason) => reason.count > 0)
  const recentScans = todaysScans.slice(-6).reverse()

  const liveOrders = orders.filter((order) => order.status !== 'Cancelled')
  const upcomingOrders = liveOrders
    .filter((order) => order.status !== 'Delivered' && order.eventDate >= today)
    .sort((a, b) => a.eventDate.localeCompare(b.eventDate))
    .slice(0, 4)
  const ordersOutstanding = liveOrders.reduce((sum, order) => sum + orderBalance(order), 0)
  const ordersDueNow = liveOrders.reduce((sum, order) => sum + amountDueNow(order), 0)
  const advancesWaiting = liveOrders.filter((order) => advanceDue(order) > 0).length

  return (
    <AdminLayout title="Overview" note={{ title: 'NEED A HAND?', text: 'Our team is here to help keep your meal service running smoothly.', link: { href: 'mailto:support@gatherly.example', label: 'Contact support →' } }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10" id="overview">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-[1.5px] text-forest">{formatDate(today, { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()}</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">{greeting(now)}, {profile.displayName.split(' ')[0]}</h1>
            <p className="m-0 text-[12px] text-muted">
              {currentMeal ? <>Now serving <strong className="font-semibold text-ink">{currentMeal}</strong> ({formatMealWindow(mealTimes[currentMeal])}).</> : 'No meal is being served right now.'} Here is today’s meal service.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-white px-3.5 text-[13px] font-semibold text-forest no-underline transition hover:bg-background" href="/orders"><Icon name="orders" size={15} />Orders</a>
            <a className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-white px-3.5 text-[13px] font-semibold text-forest no-underline transition hover:bg-background" href="/imports"><Icon name="bulkImport" size={15} />Import members</a>
            <a className="inline-flex h-10 items-center gap-2 rounded-md bg-forest px-3.5 text-[13px] font-semibold text-white no-underline transition hover:bg-forest-dark" href="/scanner"><Icon name="scanner" size={15} />Open scanner</a>
          </div>
        </div>

        <section aria-label="Members and meals" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard detail={`${countStatus('Pending activation')} waiting for activation`} icon="members" label="Registered members" value={members.length} />
          <StatCard detail={`${countStatus('Not started')} start later`} icon="activity" iconClass="bg-success-soft text-success" label="Active access" value={countStatus('Active')} />
          <StatCard detail={`${countStatus('Suspended')} suspended`} icon="clock" iconClass="bg-danger-soft text-danger" label="Expired access" value={countStatus('Expired')} />
          <StatCard detail={`${rejectedToday.length} scans rejected today`} icon="meal" iconClass="bg-danger-soft text-danger" label="Meals approved today" value={approvedToday.length} />
        </section>

        <section aria-label="Today by meal" className="mt-4 grid gap-3 md:grid-cols-3">
          {mealTypes.map((meal) => {
            const total = todayReport.totals[meal]
            const expectedToday = todayReport.rows.filter((row) => row.meals[meal] !== null).length
            const received = todayReport.rows.filter((row) => row.meals[meal] && !['Not attended', 'Not yet'].includes(row.meals[meal])).length
            const percent = expectedToday ? Math.round((received / expectedToday) * 100) : 0
            return (
              <article className={`rounded-lg border bg-white p-4 ${currentMeal === meal ? 'border-forest' : 'border-border'}`} key={meal}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">{meal} <span className="font-normal text-muted">· {formatMealWindow(mealTimes[meal])}</span></span>
                  {currentMeal === meal && <StatusBadge label="Serving now" tone="success" />}
                </div>
                <strong className="mt-2 block text-[22px] font-semibold">{received}<span className="text-[14px] font-medium text-muted"> / {expectedToday} members</span></strong>
                <div aria-label={`${percent}% received`} className="mt-2 h-1.5 overflow-hidden rounded-full bg-background"><div className="h-full rounded-full bg-forest" style={{ width: `${percent}%` }} /></div>
                <span className="mt-2 block text-xs text-muted">{total.missed > 0 ? <span className="text-danger">{total.missed} did not attend</span> : 'No missed meals'}</span>
              </article>
            )
          })}
        </section>

        <section className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
          <article className="rounded-lg border border-border bg-white p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h2 className="m-0 text-[14px] font-semibold">Meals approved</h2><p className="mb-0 mt-1.5 text-xs text-muted">Last 7 days, by meal</p></div>
              <a className="text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/reports">Open reports →</a>
            </div>
            <WeekChart days={week} />
          </article>

          <div className="grid gap-4">
            <article className="rounded-lg border border-border bg-white p-4 md:p-5">
              <h2 className="m-0 text-[14px] font-semibold">Meal packages</h2>
              <p className="mb-0 mt-1.5 text-xs text-muted">Members on each package</p>
              <div className="mt-4 space-y-3.5">
                {packageCounts.map((item) => (
                  <div key={item.id}>
                    <div className="mb-1.5 flex justify-between gap-2 text-xs"><span className="text-muted">{item.label}</span><strong className="font-semibold">{item.count}</strong></div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-background"><div className="h-full rounded-full bg-forest" style={{ width: `${members.length ? (item.count / members.length) * 100 : 0}%` }} /></div>
                  </div>
                ))}
              </div>
            </article>
            <article className="rounded-lg border border-border bg-white p-4 md:p-5">
              <h2 className="m-0 text-[14px] font-semibold">Rejected scans today</h2>
              {rejectionReasons.length ? (
                <ul className="m-0 mt-3 list-none space-y-2 p-0">
                  {rejectionReasons.map((reason) => <li className="flex justify-between gap-2 text-xs" key={reason.result}><StatusBadge label={scanResults[reason.result].title} tone={scanResults[reason.result].tone} /><strong className="font-semibold">{reason.count}</strong></li>)}
                </ul>
              ) : <p className="mb-0 mt-2 text-xs text-muted">No scans have been rejected today.</p>}
            </article>
          </div>
        </section>

        <section aria-label="Orders and payments" className="mt-5 rounded-lg border border-border bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
            <div><h2 className="m-0 text-[14px] font-semibold">Business orders</h2><p className="mb-0 mt-1 text-xs text-muted">Upcoming deliveries and money still to collect</p></div>
            <a className="inline-flex items-center gap-1 text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/orders">All orders <Icon name="chevron" size={13} /></a>
          </div>
          <div className="grid gap-0 md:grid-cols-[240px_minmax(0,1fr)]">
            <div className="grid grid-cols-3 gap-3 border-b border-border p-4 md:grid-cols-1 md:border-b-0 md:border-r md:p-5">
              <div><span className="block text-xs text-muted">Due now</span><strong className={`mt-1 block text-[17px] font-semibold tabular-nums ${ordersDueNow > 0 ? 'text-danger' : ''}`}>{formatMoney(ordersDueNow)}</strong></div>
              <div><span className="block text-xs text-muted">Outstanding</span><strong className="mt-1 block text-[17px] font-semibold tabular-nums">{formatMoney(ordersOutstanding)}</strong></div>
              <div><span className="block text-xs text-muted">Advances waiting</span><strong className="mt-1 block text-[17px] font-semibold">{advancesWaiting}</strong></div>
            </div>
            {upcomingOrders.length ? (
              <ul className="m-0 list-none divide-y divide-border p-0">
                {upcomingOrders.map((order) => {
                  const note = paymentNote(order, today)
                  return (
                    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 text-xs md:px-5" key={order.id}>
                      <span className="min-w-0"><strong className="block font-semibold text-ink">{order.client}</strong><span className="text-muted">{order.eventName} · {paymentTerms[order.paymentTerms].label}</span></span>
                      <span className="text-right"><span className="block font-medium text-ink">{order.eventDate === today ? 'Today' : formatDate(order.eventDate, { weekday: 'short', day: 'numeric', month: 'short' })}</span><StatusBadge label={note.text} tone={note.tone} /></span>
                    </li>
                  )
                })}
              </ul>
            ) : <p className="m-0 px-5 py-8 text-center text-xs text-muted">No upcoming orders. <a className="font-semibold text-forest no-underline" href="/orders">Add an order →</a></p>}
          </div>
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white" id="activity">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
            <div><h2 className="m-0 text-[14px] font-semibold">Latest scans today</h2><p className="mb-0 mt-1 text-xs text-muted">Approved and rejected, newest first</p></div>
            <a className="inline-flex items-center gap-1 text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/activity">All meal activity <Icon name="chevron" size={13} /></a>
          </div>
          <ScanHistory emptyMessage="No passes have been scanned today." scans={recentScans} />
        </section>
        <footer className="flex flex-wrap justify-between gap-2 py-5 text-xs text-muted"><span>© 2026 Gatherly Event · Meal service administration</span><span>Frontend preview: data is saved in this browser until the backend is connected.</span></footer>
      </main>
    </AdminLayout>
  )
}

export default AdminDashboard
