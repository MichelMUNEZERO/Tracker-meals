import { useState } from 'react'
import Icon from '../src/components/common/Icon'
import StatusBadge from '../src/components/common/StatusBadge'
import CustomerWorkspace from '../src/components/customer/CustomerWorkspace'
import MealPassCard from '../src/components/customer/MealPassCard'
import { memberHistory } from '../src/services/attendanceReport'
import { getSignedInMember } from '../src/services/customerAuth'
import { getCustomerProfile } from '../src/services/customerProfile'
import { accessEndDate, daysLeft, formatDate, formatMealWindow, getMealTimes, localDateKey, mealTypes, memberStatus, packageLabel, packageMeals } from '../src/services/mealAccess'
import { getScanLog } from '../src/services/mealScans'

function CustomerDashboard() {
  const [member] = useState(getSignedInMember)
  const [profile] = useState(getCustomerProfile)
  const [scanLog] = useState(getScanLog)
  const [mealTimes] = useState(getMealTimes)
  const [now] = useState(() => new Date())

  if (!member) return null

  const today = localDateKey(now)
  const nowTime = now.toTimeString().slice(0, 5)
  const status = memberStatus(member, today)
  const history = memberHistory(member, scanLog, now, mealTimes)
  const todaysRecords = history.records.filter((record) => record.date === today)
  const left = daysLeft(member, today)

  function todayState(meal) {
    if (!packageMeals(member.packageId).includes(meal)) return { label: 'Not in your package', tone: 'neutral' }
    const record = todaysRecords.find((item) => item.meal === meal)
    if (record) return { label: `Received at ${record.time.slice(0, 5)}`, tone: 'success' }
    if (status !== 'Active') return { label: 'No access today', tone: 'neutral' }
    if (nowTime >= mealTimes[meal].end) return { label: 'Not attended', tone: 'danger' }
    if (nowTime >= mealTimes[meal].start) return { label: 'Serving now', tone: 'warning' }
    return { label: `From ${mealTimes[meal].start}`, tone: 'neutral' }
  }

  return (
    <CustomerWorkspace currentPage="Overview">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">YOUR MEAL ACCESS</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Welcome, {profile.name.split(' ')[0]}</h1>
          <p className="m-0 text-[12px] text-muted">Your meal pass, access period and meals, together in one place.</p>
        </div>
        <StatusBadge status={status} />
      </div>

      <section aria-label="Your meal pass and access" className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.75fr)]">
        <MealPassCard member={member} />
        <article className="rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div><h2 className="m-0 text-[14px] font-semibold">Your access</h2><p className="mb-0 mt-1.5 text-xs text-muted">Assigned by the meal service</p></div>
            <span className="grid size-9 place-items-center rounded-md bg-danger-soft text-danger"><Icon name="meal" size={19} /></span>
          </div>
          <dl className="mb-0 mt-4 divide-y divide-border">
            <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Meal package</dt><dd className="m-0 text-right font-semibold text-ink">{packageLabel(member.packageId)}</dd></div>
            <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Access starts</dt><dd className="m-0 font-semibold text-ink">{formatDate(member.accessStart)}</dd></div>
            <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Access ends</dt><dd className="m-0 font-semibold text-ink">{formatDate(accessEndDate(member.accessStart, member.accessDays))}</dd></div>
            <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Days left</dt><dd className="m-0 font-semibold text-ink">{left} of {member.accessDays}</dd></div>
            <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Account</dt><dd className="m-0"><StatusBadge status={member.accountStatus} tone={member.accountStatus === 'Active' ? 'success' : 'danger'} /></dd></div>
          </dl>
        </article>
      </section>

      <section aria-labelledby="today-heading" className="mt-4 rounded-lg border border-border bg-white p-5 md:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="m-0 text-[14px] font-semibold" id="today-heading">Today’s meals</h2>
          <span className="text-xs text-muted">{formatDate(today, { weekday: 'long', day: 'numeric', month: 'long' })}</span>
        </div>
        <ul className="m-0 mt-4 grid list-none gap-3 p-0 sm:grid-cols-3">
          {mealTypes.map((meal) => {
            const state = todayState(meal)
            return (
              <li className="rounded-md border border-border p-3.5" key={meal}>
                <strong className="block text-[13px] font-semibold text-ink">{meal}</strong>
                <span className="mt-0.5 block text-xs text-muted">{formatMealWindow(mealTimes[meal])}</span>
                <div className="mt-2.5"><StatusBadge label={state.label} tone={state.tone} /></div>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="mt-4 rounded-lg border border-border bg-white">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
          <div><h2 className="m-0 text-[14px] font-semibold">Recent meals</h2><p className="mb-0 mt-1.5 text-xs text-muted">{history.attended} of {history.expected} meals received so far in your access period</p></div>
          <a className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/customer/activity">View all <Icon name="chevron" size={14} /></a>
        </div>
        {history.records.length ? (
          <ul className="m-0 list-none divide-y divide-border p-0">
            {history.records.slice(0, 5).map((record) => (
              <li className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 md:px-5" key={record.id}>
                <span className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-background text-forest"><Icon name="meal" size={17} /></span>
                  <span><strong className="block text-[13px] font-semibold text-ink">{record.meal}</strong><span className="mt-0.5 block text-xs text-muted">{formatDate(record.date, { weekday: 'short', day: 'numeric', month: 'short' })} · {record.time.slice(0, 5)}</span></span>
                </span>
                <StatusBadge label="Received" tone="success" />
              </li>
            ))}
          </ul>
        ) : <p className="m-0 px-5 py-10 text-center text-[13px] text-muted">No meals recorded yet. Show your QR pass at the serving point.</p>}
      </section>

      <section className="mt-4 rounded-lg border border-border bg-white p-5 md:p-6" id="profile">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="m-0 text-[14px] font-semibold">Personal information</h2>
          <a className="text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/customer/settings">Edit profile</a>
        </div>
        <dl className="mb-0 mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
          <div><dt className="text-xs text-muted">Full name</dt><dd className="mb-0 mt-1 text-[13px] font-medium text-ink">{profile.name}</dd></div>
          <div><dt className="text-xs text-muted">Email address (username)</dt><dd className="mb-0 mt-1 break-all text-[13px] font-medium text-ink">{member.email}</dd></div>
          <div><dt className="text-xs text-muted">Member ID</dt><dd className="mb-0 mt-1 text-[13px] font-medium text-ink">{member.id}</dd></div>
          <div><dt className="text-xs text-muted">Phone number</dt><dd className="mb-0 mt-1 text-[13px] font-medium text-ink">{member.phone || '—'}</dd></div>
          <div><dt className="text-xs text-muted">Registration number</dt><dd className="mb-0 mt-1 text-[13px] font-medium text-ink">{member.regNumber || '—'}</dd></div>
        </dl>
      </section>
    </CustomerWorkspace>
  )
}

export default CustomerDashboard
