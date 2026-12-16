import { useMemo, useState } from 'react'
import Icon from '../src/components/common/Icon'
import CustomerWorkspace from '../src/components/customer/CustomerWorkspace'

const sampleActivity = [
  { id: 'check-in-1', date: 'Today', time: '12:42 PM', meal: 'Lunch', location: 'Kigali Centre', detail: 'Meal check-in verified' },
  { id: 'check-in-2', date: 'Yesterday', time: '12:18 PM', meal: 'Lunch', location: 'Kigali Centre', detail: 'Meal check-in verified' },
  { id: 'check-in-3', date: 'December 9', time: '12:31 PM', meal: 'Lunch', location: 'Kigali Centre', detail: 'Meal check-in verified' },
]


function CustomerActivityDashboard() {
  const [mealFilter, setMealFilter] = useState('All meals')
  const visibleActivity = useMemo(
    () => sampleActivity.filter((item) => mealFilter === 'All meals' || item.meal === mealFilter),
    [mealFilter],
  )

  return (
    <CustomerWorkspace currentPage="Meal activity">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">YOUR MEAL SERVICE</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Meal activity</h1>
          <p className="m-0 text-[12px] text-muted">Review your recent attendance and meal-service updates.</p>
        </div>
        <label className="flex items-center gap-2 text-xs font-medium text-muted" htmlFor="customer-meal-filter">
          Filter
          <select className="h-9 rounded-md border border-border bg-white px-3 text-xs text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="customer-meal-filter" onChange={(event) => setMealFilter(event.target.value)} value={mealFilter}>
            <option>All meals</option>
            <option>Lunch</option>
          </select>
        </label>
      </div>

      <div className="mt-5 rounded-md border border-danger-border bg-danger-soft px-4 py-3 text-xs leading-[1.7] text-danger" role="note">
        Customer dashboard preview — attendance and service updates below are sample records, not synced to a live meal service.
      </div>

      <section aria-label="Meal attendance history" className="mt-5 overflow-hidden rounded-lg border border-border bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
          <div><h2 className="m-0 text-[14px] font-semibold">Attendance history</h2><p className="mb-0 mt-1.5 text-xs text-muted">Your recent meal check-ins</p></div>
          <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary">{visibleActivity.length} check-ins</span>
        </div>
        {visibleActivity.length ? (
          <ul className="m-0 list-none divide-y divide-border p-0">
            {visibleActivity.map((item) => (
              <li className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-5" key={item.id}>
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-background text-forest"><Icon name="meal" size={17} /></span>
                  <div className="min-w-0">
                    <strong className="block truncate text-[13px] font-semibold text-ink">{item.meal} · {item.detail}</strong>
                    <span className="mt-1 block text-xs text-muted">{item.location} · {item.date}, {item.time}</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary"><Icon name="check" size={12} />Verified</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 px-5 py-12 text-center text-[13px] text-muted">No attendance records match this meal filter.</p>
        )}
      </section>

      <section aria-labelledby="service-updates-heading" className="mt-5 rounded-lg border border-border bg-white p-5 md:p-6">
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-md bg-background text-forest"><Icon name="info" size={18} /></span>
          <div>
            <h2 className="m-0 text-[14px] font-semibold" id="service-updates-heading">Meal-service update</h2>
            <p className="mb-0 mt-1.5 text-xs leading-[1.7] text-muted">Your Community Lunch service is active at Kigali Centre. Bring your meal pass to check in.</p>
            <span className="mt-2 block text-xs text-muted">Program access · Current</span>
          </div>
        </div>
      </section>
    </CustomerWorkspace>
  )
}

export default CustomerActivityDashboard
