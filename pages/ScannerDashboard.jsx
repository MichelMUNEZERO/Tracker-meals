import { useEffect, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import ScannerLayout from '../src/components/layout/ScannerLayout'
import QRScanner from '../src/components/scanner/QRScanner'
import ScanHistory from '../src/components/scanner/ScanHistory'
import ScannerResult from '../src/components/scanner/ScannerResult'
import Icon from '../src/components/common/Icon'
import { getMembers } from '../src/services/members'
import { formatMealWindow, getMealTimes, mealAt } from '../src/services/mealAccess'
import { isAdminAuthenticated } from '../src/services/adminAuth'
import { checkMealPass, createScanEntry, getScanLog, localDateKey, saveScanLog } from '../src/services/mealScans'

function ScannerDashboard() {
  // Admins see the scanner inside their workspace; scanner staff get a
  // simpler frame without the admin menu.
  const [Layout] = useState(() => (isAdminAuthenticated() ? AdminLayout : ScannerLayout))
  const [scanLog, setScanLog] = useState(getScanLog)
  const [lastCheck, setLastCheck] = useState(null)
  const [manualCode, setManualCode] = useState('')
  const [saveError, setSaveError] = useState('')
  const [today, setToday] = useState(() => localDateKey(new Date()))
  const [now, setNow] = useState(() => new Date())

  // Keep "now serving" current while the scanner stays open.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(timer)
  }, [])
  const mealTimes = getMealTimes()
  const currentMeal = mealAt(now, mealTimes)

  const todaysScans = scanLog.filter((scan) => scan.date === today).slice().reverse()
  const servedToday = todaysScans.filter((scan) => scan.result === 'served').length

  function handleScan(code) {
    const now = new Date()
    // Read the saved log again so two open tabs do not serve the same pass twice.
    const currentLog = getScanLog()
    // Read members again too, so changes made on the Members page apply at once.
    const check = checkMealPass(code, getMembers(), currentLog, now, getMealTimes())
    const nextLog = [...currentLog, createScanEntry(check, now)]

    try {
      saveScanLog(nextLog)
      setSaveError('')
    } catch {
      setSaveError('This scan could not be saved on this device. Check the browser storage and try again.')
    }
    setScanLog(nextLog)
    setToday(localDateKey(now))
    setNow(now)
    setLastCheck(check)
    navigator.vibrate?.(check.result === 'served' ? 120 : [80, 60, 80])
  }

  function handleManualSubmit(event) {
    event.preventDefault()
    if (!manualCode.trim()) return
    handleScan(manualCode)
    setManualCode('')
  }

  return (
    <Layout title="Scanner" note={{ title: 'HOW IT WORKS', text: 'The meal is chosen from the time of the scan. Each meal in a member’s package can be received once a day.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div>
          <span className="text-xs font-bold tracking-[1.5px] text-forest">MEAL SERVICE TOOLS</span>
          <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Meal scanner</h1>
          <p className="m-0 text-sm text-muted">Scan a member’s QR meal pass, or type their member ID, to check them in.</p>
        </div>

        <div className={`mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border px-4 py-3 text-sm ${currentMeal ? 'border-border bg-white' : 'border-warning-soft bg-warning-soft text-warning'}`} role="status">
          <span className={`grid size-9 place-items-center rounded-md ${currentMeal ? 'bg-background text-forest' : 'bg-white/70'}`}><Icon name="clock" size={18} /></span>
          {currentMeal
            ? <span><strong className="font-semibold text-ink">Now serving: {currentMeal}</strong> <span className="text-muted">· {formatMealWindow(mealTimes[currentMeal])}</span></span>
            : <span><strong className="font-semibold">No meal is being served now.</strong> Scans will be rejected until the next meal time.</span>}
          <span className="ml-auto text-xs text-muted">{['Breakfast', 'Lunch', 'Dinner'].map((meal) => `${meal} ${formatMealWindow(mealTimes[meal])}`).join(' · ')}</span>
        </div>

        <section className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(320px,1fr)]">
          <article className="rounded-lg border border-border bg-white p-4 md:p-6">
            <h2 className="m-0 text-base font-semibold">Scan a meal pass</h2>
            <p className="mb-4 mt-1 text-sm text-muted">Hold the pass inside the frame. It is read automatically.</p>
            <QRScanner onScan={handleScan} />
          </article>

          <div className="flex flex-col gap-4">
            <article className="flex flex-1 flex-col rounded-lg border border-border bg-white p-4 md:p-6">
              <h2 className="mb-4 mt-0 text-base font-semibold">Result</h2>
              <div className="flex flex-1 flex-col [&>*]:flex-1">
                <ScannerResult check={lastCheck} />
              </div>
              {saveError && <p className="mb-0 mt-3 text-sm text-danger" role="alert">{saveError}</p>}
            </article>

            <article className="rounded-lg border border-border bg-white p-4 md:p-6">
              <form onSubmit={handleManualSubmit}>
                <label className="block text-sm font-semibold text-ink" htmlFor="manual-member-id">Type a member ID instead</label>
                <p className="mb-3 mt-1 text-xs text-muted">Use this if the pass will not scan, for example MT-2048.</p>
                <div className="flex gap-2">
                  <input autoComplete="off" className="h-11 min-w-0 flex-1 rounded-md border border-border bg-white px-3 text-sm uppercase text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" id="manual-member-id" onChange={(event) => setManualCode(event.target.value)} placeholder="MT-0000" value={manualCode} />
                  <button className="h-11 shrink-0 rounded-md bg-forest px-4 text-sm font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!manualCode.trim()} type="submit">Check in</button>
                </div>
              </form>
            </article>
          </div>
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div>
              <h2 className="m-0 text-base font-semibold">Today’s scans on this device</h2>
              <p className="mb-0 mt-1 text-xs text-muted">Newest first</p>
            </div>
            <div className="flex items-center gap-4">
              <strong className="text-sm font-semibold text-ink">{servedToday} {servedToday === 1 ? 'meal' : 'meals'} served</strong>
              <a className="text-xs font-semibold text-forest no-underline hover:text-forest-dark hover:underline" href="/scanner#todays-scans">See all →</a>
            </div>
          </div>
          <ScanHistory scans={todaysScans} />
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Kamuta Ltd · Scanner workspace</footer>
      </main>
    </Layout>
  )
}

export default ScannerDashboard
