import { useState } from 'react'
import Icon from '../src/components/common/Icon'
import CustomerWorkspace from '../src/components/customer/CustomerWorkspace'
import MealPassCard from '../src/components/customer/MealPassCard'
import { getSignedInMember } from '../src/services/customerAuth'
import { accessEndDate, formatDate, formatMealWindow, getMealTimes, packageLabel, packageMeals } from '../src/services/mealAccess'

function CustomerMealPassDashboard() {
  const [member] = useState(getSignedInMember)
  const [mealTimes] = useState(getMealTimes)
  if (!member) return null

  return (
    <CustomerWorkspace currentPage="My meal pass">
      <div>
        <span className="text-xs font-bold tracking-[1.5px] text-forest">YOUR MEAL ACCESS</span>
        <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">My meal pass</h1>
        <p className="m-0 text-[12px] text-muted">Show your QR pass at the serving point. The meal is recorded automatically from the time.</p>
      </div>

      <section aria-label="Your meal pass" className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.75fr)]">
        <MealPassCard description="Keep this QR code ready to make check-in quick." member={member} />
        <article className="rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div><h2 className="m-0 text-[14px] font-semibold">When you can eat</h2><p className="mb-0 mt-1.5 text-xs text-muted">Each meal in your package, once a day</p></div>
            <span className="grid size-9 place-items-center rounded-md bg-danger-soft text-danger"><Icon name="clock" size={19} /></span>
          </div>
          <dl className="mb-0 mt-4 divide-y divide-border">
            {packageMeals(member.packageId).map((meal) => (
              <div className="flex items-center justify-between gap-3 py-3 text-xs" key={meal}><dt className="font-semibold text-ink">{meal}</dt><dd className="m-0 text-muted">{formatMealWindow(mealTimes[meal])}</dd></div>
            ))}
            <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Package</dt><dd className="m-0 text-right font-semibold text-ink">{packageLabel(member.packageId)}</dd></div>
            <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Valid</dt><dd className="m-0 text-right font-semibold text-ink">{formatDate(member.accessStart)} – {formatDate(accessEndDate(member.accessStart, member.accessDays))}</dd></div>
          </dl>
          <a className="mt-4 inline-flex text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/customer/activity">View my meals →</a>
        </article>
      </section>
    </CustomerWorkspace>
  )
}

export default CustomerMealPassDashboard
