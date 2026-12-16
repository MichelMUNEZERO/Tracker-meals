import { findMemberById } from './members'
import { readStoredJson } from './storage'

const scanLogStorageKey = 'kamuta.scanner.log'

// Result types for a scanned meal pass. `tone` drives the colour of the result panel.
export const scanResults = {
  served: { tone: 'success', title: 'Meal served' },
  alreadyServed: { tone: 'warning', title: 'Already served today' },
  noMealsLeft: { tone: 'danger', title: 'No meals left' },
  inactive: { tone: 'danger', title: 'Pass not active' },
  unknown: { tone: 'danger', title: 'Pass not recognised' },
}

export function localDateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// Decides what happens when `code` is scanned. Pure: it does not save anything.
// A member can be served once per day, must be Active and must have meals left.
export function checkMealPass(code, members, scanLog, now = new Date()) {
  const member = findMemberById(members, code)
  if (!member) return { result: 'unknown', code: String(code).trim() }

  const today = localDateKey(now)
  const servedScans = scanLog.filter((scan) => scan.memberId === member.id && scan.result === 'served')
  const mealsLeft = Math.max(0, member.meals - servedScans.length)

  if (member.status !== 'Active') return { result: 'inactive', member, mealsLeft }
  if (servedScans.some((scan) => scan.date === today)) return { result: 'alreadyServed', member, mealsLeft }
  if (mealsLeft === 0) return { result: 'noMealsLeft', member, mealsLeft }
  return { result: 'served', member, mealsLeft: mealsLeft - 1 }
}

function isScanLog(value) {
  return Array.isArray(value) && value.every((scan) => scan && typeof scan.memberId === 'string' && typeof scan.result === 'string' && typeof scan.date === 'string')
}

export function getScanLog() {
  return readStoredJson(scanLogStorageKey, isScanLog) ?? []
}

export function saveScanLog(scanLog) {
  localStorage.setItem(scanLogStorageKey, JSON.stringify(scanLog))
}

export function createScanEntry(check, now = new Date()) {
  return {
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    memberId: check.member?.id ?? check.code,
    name: check.member?.name ?? 'Unknown pass',
    result: check.result,
    date: localDateKey(now),
    time: now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
  }
}
