import { describe, expect, it } from 'vitest'
import { buildAttendanceReport, memberHistory, notAttended, notYet } from '../attendanceReport'
import { defaultMealTimes } from '../mealAccess'

const members = [
  { id: 'MT-1', name: 'User A', packageId: 'fullBoard', accessStart: '2026-12-17', accessDays: 5, accountStatus: 'Active' },
  { id: 'MT-2', name: 'User B', packageId: 'lunch', accessStart: '2026-12-18', accessDays: 5, accountStatus: 'Active' },
]
const served = (memberId, date, meal, time) => ({ id: `${memberId}${date}${meal}`, memberId, date, meal, time, result: 'served' })
const log = [
  served('MT-1', '2026-12-17', 'Breakfast', '07:30:00'),
  served('MT-1', '2026-12-17', 'Lunch', '12:15:00'),
  served('MT-1', '2026-12-18', 'Breakfast', '08:10:00'),
  { ...served('MT-2', '2026-12-18', 'Lunch', '12:00:00'), result: 'alreadyServed' },
]
const noon = new Date(2026, 11, 18, 12, 30)

describe('buildAttendanceReport', () => {
  it('shows the time of each meal, missed meals, and meals not in the package', () => {
    const { rows } = buildAttendanceReport(members, log, '2026-12-17', '2026-12-18', noon, defaultMealTimes)
    const row = (id, date) => rows.find((item) => item.member.id === id && item.date === date).meals
    expect(row('MT-1', '2026-12-17')).toEqual({ Breakfast: '07:30:00', Lunch: '12:15:00', Dinner: notAttended })
    expect(row('MT-1', '2026-12-18')).toEqual({ Breakfast: '08:10:00', Lunch: notYet, Dinner: notYet })
    expect(row('MT-2', '2026-12-18')).toEqual({ Breakfast: null, Lunch: notYet, Dinner: null })
    expect(rows.some((item) => item.member.id === 'MT-2' && item.date === '2026-12-17')).toBe(false)
  })

  it('counts expected, received and missed meals, ignoring meals still being served', () => {
    const { totals } = buildAttendanceReport(members, log, '2026-12-17', '2026-12-18', noon, defaultMealTimes)
    expect(totals.Breakfast).toEqual({ attended: 2, expected: 2, missed: 0 })
    expect(totals.Lunch).toEqual({ attended: 1, expected: 1, missed: 0 })
    expect(totals.Dinner).toEqual({ attended: 0, expected: 1, missed: 1 })
  })

  it('lists nobody for future dates', () => {
    expect(buildAttendanceReport(members, log, '2026-12-19', '2026-12-20', noon, defaultMealTimes).rows).toEqual([])
  })
})

describe('memberHistory', () => {
  it('lists the member’s meals, newest first', () => {
    const history = memberHistory(members[0], log, noon, defaultMealTimes)
    expect(history.records.map((record) => record.time)).toEqual(['08:10:00', '12:15:00', '07:30:00'])
    expect(history).toMatchObject({ attended: 3, expected: 4 })
  })
})
