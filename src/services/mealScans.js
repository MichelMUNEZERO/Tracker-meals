import { addDays, datesBetween, getMealTimes, localDateKey, mealAt, memberStatus, packageMeals } from './mealAccess'
import { findMemberById } from './members'

export { localDateKey } from './mealAccess'

// Every scan, approved or rejected, is one entry in the scan log. Approved
// entries are the attendance records. Saved in this browser until the backend exists.
const scanLogStorageKey = 'gatherly.scanner.log'

// Result of a scan. `tone` drives the colour of the result panel.
export const scanResults = {
  served: { tone: 'success', title: 'Meal approved' },
  alreadyServed: { tone: 'warning', title: 'Meal already received' },
  outsideMealTime: { tone: 'warning', title: 'No meal being served' },
  notInPackage: { tone: 'danger', title: 'Meal not in package' },
  expired: { tone: 'danger', title: 'Access expired' },
  notStarted: { tone: 'danger', title: 'Access not started' },
  notActivated: { tone: 'danger', title: 'Account not activated' },
  inactive: { tone: 'danger', title: 'Account suspended' },
  unknown: { tone: 'danger', title: 'Pass not recognised' },
}

export const rejectedResults = Object.keys(scanResults).filter((result) => result !== 'served')

const statusResults = {
  Suspended: 'inactive',
  'Pending activation': 'notActivated',
  'Not started': 'notStarted',
  Expired: 'expired',
  'No access': 'expired',
}

// Decides what happens when `code` is scanned at `now`. Pure: it saves nothing.
// Checks, in order: the pass belongs to a member, the account is active, the
// access period has started and not ended, a meal is being served now, the
// member's package includes that meal, and they have not had it today.
export function checkMealPass(code, members, scanLog, now = new Date(), mealTimes = getMealTimes()) {
  const member = findMemberById(members, code)
  if (!member) return { result: 'unknown', code: String(code).trim() }

  const today = localDateKey(now)
  const meal = mealAt(now, mealTimes)
  const status = memberStatus(member, today)
  if (statusResults[status]) return { result: statusResults[status], member, meal }

  if (!meal) return { result: 'outsideMealTime', member, meal }
  if (!packageMeals(member.packageId).includes(meal)) return { result: 'notInPackage', member, meal }

  const hadMealToday = scanLog.some((scan) => scan.memberId === member.id && scan.result === 'served' && scan.date === today && scan.meal === meal)
  if (hadMealToday) return { result: 'alreadyServed', member, meal }
  return { result: 'served', member, meal }
}

export function createScanEntry(check, now = new Date()) {
  return {
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    memberId: check.member?.id ?? check.code,
    name: check.member?.name ?? 'Unknown pass',
    regNumber: check.member?.regNumber ?? '',
    meal: check.meal ?? null,
    result: check.result,
    date: localDateKey(now),
    time: now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
  }
}

function isScanEntry(scan) {
  return Boolean(scan) && typeof scan.memberId === 'string' && typeof scan.date === 'string' && Object.hasOwn(scanResults, scan.result)
}

// Entries this version cannot show (broken, or from an older version) are left out.
export function getScanLog() {
  const saved = localStorage.getItem(scanLogStorageKey)
  if (saved === null) return []
  try {
    const value = JSON.parse(saved)
    if (Array.isArray(value)) return value.filter(isScanEntry)
  } catch {
    // Fall through and clear the broken value.
  }
  localStorage.removeItem(scanLogStorageKey)
  return []
}

export function saveScanLog(scanLog) {
  localStorage.setItem(scanLogStorageKey, JSON.stringify(scanLog))
}

export function attendanceRecords(scanLog) {
  return scanLog.filter((scan) => scan.result === 'served')
}

// ---- Demo history ------------------------------------------------------------------

// FNV-1a: a small, evenly spread hash, so the demo history looks natural.
function hash(text) {
  let value = 2166136261
  for (const char of text) value = Math.imul(value ^ char.charCodeAt(0), 16777619) >>> 0
  return value
}

// A few past days of attendance for the sample members, so reports have
// something to show. Repeatable: the same members and days give the same records.
export function createSampleAttendance(members, today = localDateKey(new Date()), days = 7, mealTimes = getMealTimes()) {
  const records = []
  for (const date of datesBetween(addDays(today, -days), addDays(today, -1))) {
    for (const member of members) {
      if (member.accountStatus !== 'Active' || memberStatus(member, date) !== 'Active') continue
      for (const meal of packageMeals(member.packageId)) {
        const seed = hash(`${member.id}|${date}|${meal}`)
        if (seed % 7 === 0) continue // about one meal in seven is missed
        const [hours, minutes] = mealTimes[meal].start.split(':').map(Number)
        const minute = hours * 60 + minutes + 10 + (seed % 150)
        const time = `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}:${String(seed % 60).padStart(2, '0')}`
        records.push({ id: `sample-${member.id}-${date}-${meal}`, memberId: member.id, name: member.name, regNumber: member.regNumber, meal, result: 'served', date, time })
      }
    }
  }
  return records.sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
}

const sampleHistoryKey = 'gatherly.sampleHistoryAdded'

// Adds the demo history once per browser, before anything reads the log.
export function ensureSampleHistory(members) {
  if (localStorage.getItem(sampleHistoryKey)) return
  try {
    saveScanLog([...createSampleAttendance(members), ...getScanLog()])
    localStorage.setItem(sampleHistoryKey, 'true')
  } catch {
    // Storage is full or blocked: the app works without the demo history.
  }
}
