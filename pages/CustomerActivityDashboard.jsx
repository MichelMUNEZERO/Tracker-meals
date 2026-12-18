import { useMemo, useState } from 'react'
import Icon from '../src/components/common/Icon'
import StatusBadge from '../src/components/common/StatusBadge'
import CustomerWorkspace from '../src/components/customer/CustomerWorkspace'
import { buildAttendanceReport, isAttendedTime, notAttended } from '../src/services/attendanceReport'
import { getSignedInMember } from '../src/services/customerAuth'
import { accessEndDate, formatDate, getMealTimes, mealTypes, packageMeals } from '../src/services/mealAccess'
import { getScanLog } from '../src/services/mealScans'

// The member's own attendance: one row per day of their access period so far.
function CustomerActivityDashboard() {
  const [member] = useState(getSignedInMember)
  const [scanLog] = useState(getScanLog)
  const [mealFilter, setMealFilter] = useState('All meals')
  const [now] = useState(() => new Date())

  const days = useMemo(() => (member
    ? buildAttendanceReport([member], scanLog, member.accessStart, accessEndDate(member.accessStart, member.accessDays), now, getMealTimes()).rows
    : []), [member, scanLog, now])
  if (!member) return null

  const meals = mealFilter === 'All meals' ? packageMeals(member.packageId) : [mealFilter]
  const received = days.reduce((sum, day) => sum + meals.filter((meal) => isAttendedTime(day.meals[meal])).length, 0)
  const missed = days.reduce((sum, day) => sum + meals.filter((meal) => day.meals[meal] === notAttended).length, 0)

  return (
    <CustomerWorkspace currentPage="Meal activity">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">YOUR MEALS</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Meal activity</h1>
          <p className="m-0 text-[12px] text-muted">Every meal you received, with the time it was recorded.</p>
        </div>
        <label className="flex items-center gap-2 text-xs font-medium text-muted" htmlFor="customer-meal-filter">
          Meal
          <select className="h-9 rounded-md border border-border bg-white px-3 text-xs text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="customer-meal-filter" onChange={(event) => setMealFilter(event.target.value)} value={mealFilter}>
            <option>All meals</option>
            {mealTypes.filter((meal) => packageMeals(member.packageId).includes(meal)).map((meal) => <option key={meal}>{meal}</option>)}
          </select>
        </label>
      </div>

      <section aria-label="Totals" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <article className="rounded-lg border border-border bg-white p-4"><span className="text-xs text-muted">Meals received</span><strong className="mt-1 block text-[22px] font-semibold text-success">{received}</strong></article>
        <article className="rounded-lg border border-border bg-white p-4"><span className="text-xs text-muted">Not attended</span><strong className="mt-1 block text-[22px] font-semibold text-danger">{missed}</strong></article>
        <article className="col-span-2 rounded-lg border border-border bg-white p-4 sm:col-span-1"><span className="text-xs text-muted">Days so far</span><strong className="mt-1 block text-[22px] font-semibold">{days.length} <span className="text-[14px] font-medium text-muted">of {member.accessDays}</span></strong></article>
      </section>

      <section aria-label="Attendance history" className="mt-5 overflow-hidden rounded-lg border border-border bg-white">
        <div className="border-b border-border px-4 py-4 md:px-5"><h2 className="m-0 text-[14px] font-semibold">Attendance history</h2><p className="mb-0 mt-1.5 text-xs text-muted">Newest first</p></div>
        {days.length ? (
          <ul className="m-0 list-none divide-y divide-border p-0">
            {days.map((day) => (
              <li className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 md:px-5" key={day.date}>
                <span className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-background text-forest"><Icon name="meal" size={17} /></span>
                  <strong className="text-[13px] font-semibold text-ink">{formatDate(day.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</strong>
                </span>
                <span className="flex flex-wrap gap-1.5">
                  {meals.map((meal) => {
                    const value = day.meals[meal]
                    if (isAttendedTime(value)) return <StatusBadge key={meal} label={`${meal} · ${value.slice(0, 5)}`} tone="success" />
                    if (value === notAttended) return <StatusBadge key={meal} label={`${meal} · not attended`} tone="danger" />
                    return <StatusBadge key={meal} label={`${meal} · later today`} tone="neutral" />
                  })}
                </span>
              </li>
            ))}
          </ul>
        ) : <p className="m-0 px-5 py-12 text-center text-[13px] text-muted">Your access starts on {formatDate(member.accessStart)}. Your meals will appear here.</p>}
      </section>
    </CustomerWorkspace>
  )
}

export default CustomerActivityDashboard
