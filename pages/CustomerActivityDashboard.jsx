import { useMemo, useState } from 'react'
import CustomerWorkspace from '../src/components/customer/CustomerWorkspace'

const sampleActivity = [
  { id: 'check-in-1', date: 'Today', time: '12:42 PM', meal: 'Lunch', location: 'Kigali Centre', detail: 'Meal check-in verified' },
  { id: 'check-in-2', date: 'Yesterday', time: '12:18 PM', meal: 'Lunch', location: 'Kigali Centre', detail: 'Meal check-in verified' },
  { id: 'check-in-3', date: 'December 9', time: '12:31 PM', meal: 'Lunch', location: 'Kigali Centre', detail: 'Meal check-in verified' },
]

function Icon({ name, size = 20 }) {
  const paths = {
    meal: <><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" /><path d="M8.5 12h7" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
  }

  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      {paths[name]}
    </svg>
  )
}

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
          <span className="text-[9px] font-bold tracking-[1.5px] text-forest">YOUR MEAL SERVICE</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Meal activity</h1>
          <p className="m-0 text-[12px] text-[#666666]">Review your recent attendance and meal-service updates.</p>
        </div>
        <label className="flex items-center gap-2 text-[10px] font-medium text-[#666666]" htmlFor="customer-meal-filter">
          Filter
          <select className="h-9 rounded-md border border-[#dee2e6] bg-white px-3 text-[10px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="customer-meal-filter" onChange={(event) => setMealFilter(event.target.value)} value={mealFilter}>
            <option>All meals</option>
            <option>Lunch</option>
          </select>
        </label>
      </div>

      <div className="mt-5 rounded-md border border-[#f5c6cb] bg-[#fdecea] px-4 py-3 text-[10px] leading-[1.7] text-[#b42318]" role="note">
        Customer dashboard preview — attendance and service updates below are sample records, not synced to a live meal service.
      </div>

      <section aria-label="Meal attendance history" className="mt-5 overflow-hidden rounded-lg border border-[#dee2e6] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dee2e6] px-4 py-4 md:px-5">
          <div><h2 className="m-0 text-[14px] font-semibold">Attendance history</h2><p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Your recent meal check-ins</p></div>
          <span className="rounded-full bg-[#f8f9fa] px-2.5 py-1 text-[9px] font-medium text-[#2c3e50]">{visibleActivity.length} check-ins</span>
        </div>
        {visibleActivity.length ? (
          <ul className="m-0 list-none divide-y divide-[#dee2e6] p-0">
            {visibleActivity.map((item) => (
              <li className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-5" key={item.id}>
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f8f9fa] text-forest"><Icon name="meal" size={17} /></span>
                  <div className="min-w-0">
                    <strong className="block truncate text-[11px] font-semibold text-[#333333]">{item.meal} · {item.detail}</strong>
                    <span className="mt-1 block text-[9px] text-[#666666]">{item.location} · {item.date}, {item.time}</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f8f9fa] px-2.5 py-1 text-[9px] font-medium text-[#2c3e50]"><Icon name="check" size={12} />Verified</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 px-5 py-12 text-center text-[11px] text-[#666666]">No attendance records match this meal filter.</p>
        )}
      </section>

      <section aria-labelledby="service-updates-heading" className="mt-5 rounded-lg border border-[#dee2e6] bg-white p-5 md:p-6">
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#f8f9fa] text-forest"><Icon name="info" size={18} /></span>
          <div>
            <h2 className="m-0 text-[14px] font-semibold" id="service-updates-heading">Meal-service update</h2>
            <p className="mb-0 mt-1.5 text-[10px] leading-[1.7] text-[#666666]">Your Community Lunch service is active at Kigali Centre. Bring your meal pass to check in.</p>
            <span className="mt-2 block text-[9px] text-[#666666]">Program access · Current</span>
          </div>
        </div>
      </section>
    </CustomerWorkspace>
  )
}

export default CustomerActivityDashboard
