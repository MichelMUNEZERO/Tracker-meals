import { beforeEach, describe, expect, it } from 'vitest'
import { accessEndDate, addDays, daysLeft, defaultMealTimes, getMealTimes, mealAt, memberStatus, packageMeals, saveMealTimes, validateMealTimes } from '../mealAccess'
import { installLocalStorage } from './localStorageStub'

describe('access dates', () => {
  it('counts the start day as the first day of access', () => {
    expect(accessEndDate('2026-12-18', 14)).toBe('2026-12-31')
    expect(accessEndDate('2026-12-18', 1)).toBe('2026-12-18')
    expect(accessEndDate('2026-12-18', 0)).toBe('')
  })

  it('crosses months and years', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28')
  })

  it('works out the status from the account and the dates', () => {
    const member = { accessStart: '2026-12-10', accessDays: 5, accountStatus: 'Active' }
    expect(memberStatus(member, '2026-12-09')).toBe('Not started')
    expect(memberStatus(member, '2026-12-14')).toBe('Active')
    expect(memberStatus(member, '2026-12-15')).toBe('Expired')
    expect(memberStatus({ ...member, accountStatus: 'Suspended' }, '2026-12-12')).toBe('Suspended')
    expect(memberStatus({ ...member, accountStatus: 'Pending activation' }, '2026-12-12')).toBe('Pending activation')
  })

  it('counts the days left, including today', () => {
    const member = { accessStart: '2026-12-10', accessDays: 5 }
    expect(daysLeft(member, '2026-12-14')).toBe(1)
    expect(daysLeft(member, '2026-12-15')).toBe(0)
    expect(daysLeft(member, '2026-12-01')).toBe(5)
  })
})

describe('packages', () => {
  it('lists the meals each package includes', () => {
    expect(packageMeals('breakfastLunch')).toEqual(['Breakfast', 'Lunch'])
    expect(packageMeals('unknown')).toEqual([])
  })
})

describe('meal times', () => {
  beforeEach(() => installLocalStorage())

  it('finds the meal for a time of day', () => {
    expect(mealAt(new Date(2026, 0, 1, 6, 0), defaultMealTimes)).toBe('Breakfast')
    expect(mealAt(new Date(2026, 0, 1, 10, 0), defaultMealTimes)).toBeNull()
    expect(mealAt(new Date(2026, 0, 1, 14, 59), defaultMealTimes)).toBe('Lunch')
  })

  it('refuses overlapping or backwards times', () => {
    expect(validateMealTimes(defaultMealTimes)).toBe('')
    expect(validateMealTimes({ ...defaultMealTimes, Lunch: { start: '09:30', end: '15:00' } })).toMatch(/overlap/)
    expect(validateMealTimes({ ...defaultMealTimes, Dinner: { start: '21:00', end: '17:00' } })).toMatch(/end after/)
    expect(() => saveMealTimes({ ...defaultMealTimes, Lunch: { start: '', end: '15:00' } })).toThrow()
  })

  it('saves new times and uses them', () => {
    const times = { ...defaultMealTimes, Breakfast: { start: '07:00', end: '09:00' } }
    saveMealTimes(times)
    expect(getMealTimes()).toEqual(times)
    expect(mealAt(new Date(2026, 0, 1, 6, 30))).toBeNull()
  })
})
