import { accessEndDate, datesBetween, getMealTimes, localDateKey, mealTypes, packageMeals } from './mealAccess'

// Attendance reports. For every member and every day of their access period
// inside the chosen dates, each meal is one of:
//   a time ("07:30:12")   the meal was received at that time
//   'Not attended'        the meal was in their package, and its serving time is over
//   'Not yet'             today's serving time for that meal has not ended
//   null                  the meal is not in their package
// Members whose account is suspended or not yet activated are still listed,
// because they were expected to eat during their access period.

export const notAttended = 'Not attended'
export const notYet = 'Not yet'

export function buildAttendanceReport(members, scanLog, fromDate, toDate, now = new Date(), mealTimes = getMealTimes()) {
  const today = localDateKey(now)
  const nowTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const lastDate = toDate < today ? toDate : today // nobody can miss a meal in the future

  const firstMealTime = new Map()
  for (const scan of scanLog) {
    if (scan.result !== 'served' || scan.date < fromDate || scan.date > toDate) continue
    const key = `${scan.memberId}|${scan.date}|${scan.meal}`
    if (!firstMealTime.has(key) || scan.time < firstMealTime.get(key)) firstMealTime.set(key, scan.time)
  }

  const rows = []
  if (fromDate <= lastDate) {
    for (const date of datesBetween(fromDate, lastDate)) {
      for (const member of members) {
        const endDate = accessEndDate(member.accessStart, member.accessDays)
        if (!endDate || date < member.accessStart || date > endDate) continue
        const included = packageMeals(member.packageId)
        const meals = {}
        for (const meal of mealTypes) {
          const time = firstMealTime.get(`${member.id}|${date}|${meal}`)
          if (time) meals[meal] = time
          else if (!included.includes(meal)) meals[meal] = null
          else if (date === today && nowTime < mealTimes[meal].end) meals[meal] = notYet
          else meals[meal] = notAttended
        }
        rows.push({ member, date, meals })
      }
    }
  }
  rows.sort((a, b) => b.date.localeCompare(a.date) || a.member.name.localeCompare(b.member.name))

  const totals = Object.fromEntries(mealTypes.map((meal) => {
    const cells = rows.map((row) => row.meals[meal]).filter((value) => value !== null && value !== notYet)
    const attended = cells.filter((value) => value !== notAttended).length
    return [meal, { attended, expected: cells.length, missed: cells.length - attended }]
  }))

  return { rows, totals }
}

export function isAttendedTime(value) {
  return Boolean(value) && value !== notAttended && value !== notYet
}

// One member's approved meals, newest first, with how many of their expected meals they received.
export function memberHistory(member, scanLog, now = new Date(), mealTimes = getMealTimes()) {
  const records = scanLog
    .filter((scan) => scan.memberId === member.id && scan.result === 'served')
    .sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`))
  const endDate = accessEndDate(member.accessStart, member.accessDays)
  const { totals } = buildAttendanceReport([member], scanLog, member.accessStart, endDate, now, mealTimes)
  const expected = mealTypes.reduce((sum, meal) => sum + totals[meal].expected, 0)
  const attended = mealTypes.reduce((sum, meal) => sum + totals[meal].attended, 0)
  return { records, expected, attended }
}
