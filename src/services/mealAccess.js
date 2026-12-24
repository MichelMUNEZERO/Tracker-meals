import { isPlainObject, readStoredJson } from './storage'

// The rules of meal access: which meals each package includes, when each meal
// is served, and how long a member's access lasts. Pure helpers except for the
// meal-time settings, which are saved in this browser until the backend exists.

export const mealTypes = ['Breakfast', 'Lunch', 'Dinner']

export const mealPackages = {
  breakfast: { label: 'Breakfast only', meals: ['Breakfast'] },
  lunch: { label: 'Lunch only', meals: ['Lunch'] },
  breakfastLunch: { label: 'Breakfast and lunch', meals: ['Breakfast', 'Lunch'] },
  fullBoard: { label: 'Breakfast, lunch and dinner', meals: ['Breakfast', 'Lunch', 'Dinner'] },
}

export const packageIds = Object.keys(mealPackages)

export function packageLabel(packageId) {
  return mealPackages[packageId]?.label ?? 'No package'
}

export function packageMeals(packageId) {
  return mealPackages[packageId]?.meals ?? []
}

// ---- Dates -----------------------------------------------------------------
// Dates are kept as local "YYYY-MM-DD" keys so a day never shifts with time zones.

export function localDateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function addDays(dateKey, days) {
  const [year, month, day] = dateKey.split('-').map(Number)
  return localDateKey(new Date(year, month - 1, day + days))
}

// Access for `days` days starting on `startDate` ends on the last of those days.
export function accessEndDate(startDate, days) {
  if (!startDate || !Number.isSafeInteger(days) || days < 1) return ''
  return addDays(startDate, days - 1)
}

export function datesBetween(startDate, endDate) {
  const dates = []
  for (let date = startDate; date <= endDate; date = addDays(date, 1)) dates.push(date)
  return dates
}

export function formatDate(dateKey, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!dateKey) return '—'
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', options)
}

// ---- Account and access status ------------------------------------------------

// accountStatus is set by admins and by activation; accessStatus also looks at
// the dates. The scanner and every list use `memberStatus`.
export const accountStatuses = ['Active', 'Pending activation', 'Suspended']

export function memberStatus(member, today = localDateKey(new Date())) {
  if (member.accountStatus === 'Suspended') return 'Suspended'
  if (member.accountStatus === 'Pending activation') return 'Pending activation'
  const endDate = accessEndDate(member.accessStart, member.accessDays)
  if (!endDate) return 'No access'
  if (today < member.accessStart) return 'Not started'
  if (today > endDate) return 'Expired'
  return 'Active'
}

export const statusTones = {
  Active: 'success',
  'Not started': 'neutral',
  'Pending activation': 'warning',
  Expired: 'danger',
  Suspended: 'danger',
  'No access': 'danger',
}

export function daysLeft(member, today = localDateKey(new Date())) {
  const endDate = accessEndDate(member.accessStart, member.accessDays)
  if (!endDate || today > endDate) return 0
  const from = today < member.accessStart ? member.accessStart : today
  return datesBetween(from, endDate).length
}

// ---- Meal times ------------------------------------------------------------------

const mealTimesStorageKey = 'gatherly.settings.mealTimes'

export const defaultMealTimes = {
  Breakfast: { start: '06:00', end: '10:00' },
  Lunch: { start: '11:00', end: '15:00' },
  Dinner: { start: '17:00', end: '21:00' },
}

const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/

// Returns an error message, or '' when every meal has a valid, separate window.
export function validateMealTimes(times) {
  for (const meal of mealTypes) {
    const window = times[meal]
    if (!window || !timePattern.test(window.start) || !timePattern.test(window.end)) return `Enter a start and end time for ${meal.toLowerCase()}.`
    if (window.start >= window.end) return `${meal} must end after it starts.`
  }
  const sorted = mealTypes.map((meal) => ({ meal, ...times[meal] })).sort((a, b) => a.start.localeCompare(b.start))
  for (let index = 1; index < sorted.length; index += 1) {
    if (sorted[index].start < sorted[index - 1].end) return `${sorted[index - 1].meal} and ${sorted[index].meal.toLowerCase()} times overlap.`
  }
  return ''
}

export function getMealTimes() {
  const saved = readStoredJson(mealTimesStorageKey, (value) => isPlainObject(value) && validateMealTimes(value) === '')
  return saved ?? defaultMealTimes
}

export function saveMealTimes(times) {
  const error = validateMealTimes(times)
  if (error) throw new Error(error)
  localStorage.setItem(mealTimesStorageKey, JSON.stringify(times))
}

function timeKey(date) {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

// The meal being served at `date`, or null between meals. The end minute is not included.
export function mealAt(date, times = getMealTimes()) {
  const now = timeKey(date)
  return mealTypes.find((meal) => now >= times[meal].start && now < times[meal].end) ?? null
}

export function formatMealWindow(window) {
  return `${window.start} – ${window.end}`
}

// ---- Temporary passwords -------------------------------------------------------

export const temporaryPasswordDays = 7
