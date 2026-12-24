import { useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import { defaultMealTimes, formatMealWindow, getMealTimes, mealAt, mealPackages, mealTypes, saveMealTimes, temporaryPasswordDays, validateMealTimes } from '../src/services/mealAccess'

const inputClassName = 'h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10'

// When each meal is served. The scanner uses these windows to decide which
// meal a scan is for, so staff never pick the meal by hand.
function MealSettingsDashboard() {
  const [times, setTimes] = useState(getMealTimes)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [now] = useState(() => new Date())
  const currentMeal = mealAt(now, getMealTimes())

  function updateTime(meal, edge, value) {
    setTimes((current) => ({ ...current, [meal]: { ...current[meal], [edge]: value } }))
    setMessage('')
  }

  function handleSave(event) {
    event.preventDefault()
    const error = validateMealTimes(times)
    if (error) {
      setMessage(error)
      setIsError(true)
      return
    }
    try {
      saveMealTimes(times)
      setMessage('Meal times saved. The scanner uses them from the next scan.')
      setIsError(false)
    } catch {
      setMessage('Meal times could not be saved in this browser. Check the browser storage and try again.')
      setIsError(true)
    }
  }

  return (
    <AdminLayout title="Meal times" note={{ title: 'AUTOMATIC MEALS', text: 'The scanner records breakfast, lunch or dinner from the time of the scan.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">ACCESS SETTINGS</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Meal times</h1>
          <p className="m-0 text-[12px] text-muted">Set when each meal is served. A scan outside these times is rejected.</p>
        </div>

        <section className="mt-6 settings-section rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="border-b border-border pb-4">
            <h2 className="m-0 text-[14px] font-semibold">Serving times</h2>
            <p className="mb-0 mt-1.5 text-xs text-muted">Times may not overlap. A meal ends at the minute shown, so 10:00 means up to 09:59.</p>
            <p className="mb-0 mt-3 inline-flex items-center gap-1.5 rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary">
              <Icon name="clock" size={13} />{currentMeal ? `Now serving: ${currentMeal}` : 'No meal is being served right now'}
            </p>
          </div>
          <form className="mt-5" onSubmit={handleSave}>
            <div className="space-y-3">
              {mealTypes.map((meal) => (
                <fieldset className="grid items-end gap-3 rounded-md border border-border p-3 sm:grid-cols-[110px_1fr_1fr]" key={meal}>
                  <legend className="sr-only">{meal} serving time</legend>
                  <strong className="self-center text-[13px] font-semibold text-ink">{meal}</strong>
                  <label className="block text-xs font-semibold text-primary">Starts<input className={`${inputClassName} mt-1`} onChange={(event) => updateTime(meal, 'start', event.target.value)} required type="time" value={times[meal].start} /></label>
                  <label className="block text-xs font-semibold text-primary">Ends<input className={`${inputClassName} mt-1`} onChange={(event) => updateTime(meal, 'end', event.target.value)} required type="time" value={times[meal].end} /></label>
                </fieldset>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className={`m-0 text-xs ${isError ? 'text-danger' : 'text-primary'}`} role={isError ? 'alert' : 'status'}>{message || 'Saved in this browser until the backend is connected.'}</p>
              <div className="flex gap-2">
                <button className="inline-flex h-9 items-center rounded-md border border-border px-3 text-xs font-semibold text-primary transition hover:bg-background" onClick={() => { setTimes(defaultMealTimes); setMessage('') }} type="button">Use default times</button>
                <button className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-xs font-semibold text-white transition hover:bg-forest-dark" type="submit">Save meal times</button>
              </div>
            </div>
          </form>
        </section>

        <section className="mt-5 settings-section rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="border-b border-border pb-4">
            <h2 className="m-0 text-[14px] font-semibold">Meal packages</h2>
            <p className="mb-0 mt-1.5 text-xs text-muted">Each member gets one package. They can receive each meal in it once a day.</p>
          </div>
          <ul className="m-0 mt-4 list-none divide-y divide-border p-0">
            {Object.entries(mealPackages).map(([id, item]) => (
              <li className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs" key={id}>
                <strong className="font-semibold text-ink">{item.label}</strong>
                <span className="text-muted">{item.meals.map((meal) => `${meal} ${formatMealWindow(getMealTimes()[meal])}`).join(' · ')}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 settings-section rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="border-b border-border pb-4">
            <h2 className="m-0 text-[14px] font-semibold">New accounts</h2>
            <p className="mb-0 mt-1.5 text-xs text-muted">How accounts created from an Excel import start.</p>
          </div>
          <dl className="mb-0 mt-4 divide-y divide-border">
            <div className="flex justify-between gap-3 py-3 text-xs"><dt className="text-muted">Username</dt><dd className="m-0 font-semibold text-ink">Member’s email address</dd></div>
            <div className="flex justify-between gap-3 py-3 text-xs"><dt className="text-muted">Temporary password valid for</dt><dd className="m-0 font-semibold text-ink">{temporaryPasswordDays} days</dd></div>
            <div className="flex justify-between gap-3 py-3 text-xs"><dt className="text-muted">First sign-in</dt><dd className="m-0 font-semibold text-ink">Must set a new password</dd></div>
          </dl>
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · Meal times</footer>
      </main>
    </AdminLayout>
  )
}

export default MealSettingsDashboard
