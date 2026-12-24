import { beforeEach, describe, expect, it } from 'vitest'
import { defaultMealTimes } from '../mealAccess'
import { checkMealPass, createSampleAttendance, createScanEntry, getScanLog, localDateKey, saveScanLog } from '../mealScans'
import { installLocalStorage } from './localStorageStub'

const member = (fields) => ({ name: 'Member', email: 'm@example.org', regNumber: '', accessStart: '2026-12-10', accessDays: 14, accountStatus: 'Active', ...fields })
const members = [
  member({ id: 'MT-1', packageId: 'fullBoard', regNumber: 'REG-1' }),
  member({ id: 'MT-2', packageId: 'lunch' }),
  member({ id: 'MT-3', packageId: 'lunch', accountStatus: 'Suspended' }),
  member({ id: 'MT-4', packageId: 'lunch', accountStatus: 'Pending activation' }),
  member({ id: 'MT-5', packageId: 'lunch', accessStart: '2026-11-01', accessDays: 7 }),
  member({ id: 'MT-6', packageId: 'lunch', accessStart: '2026-12-20' }),
]
const at = (hours, minutes = 0, day = 15) => new Date(2026, 11, day, hours, minutes)
const check = (code, log, now) => checkMealPass(code, members, log, now, defaultMealTimes)

describe('checkMealPass', () => {
  it('approves the meal being served and records which one', () => {
    expect(check('MT-1', [], at(7, 30))).toMatchObject({ result: 'served', meal: 'Breakfast' })
    expect(check('MT-1', [], at(12))).toMatchObject({ result: 'served', meal: 'Lunch' })
    expect(check('MT-1', [], at(20, 59))).toMatchObject({ result: 'served', meal: 'Dinner' })
  })

  it('accepts IDs with spaces or lower case', () => {
    expect(check('  mt-1 ', [], at(12)).result).toBe('served')
  })

  it('allows each meal once a day, and every meal in the package', () => {
    const log = [createScanEntry(check('MT-1', [], at(12)), at(12))]
    expect(check('MT-1', log, at(13)).result).toBe('alreadyServed')
    expect(check('MT-1', log, at(18)).result).toBe('served')
    expect(check('MT-1', log, at(12, 0, 16)).result).toBe('served')
  })

  it('rejects a meal that is not in the package', () => {
    expect(check('MT-2', [], at(8))).toMatchObject({ result: 'notInPackage', meal: 'Breakfast' })
  })

  it('rejects scans between meal times; the end minute is not included', () => {
    expect(check('MT-1', [], at(10)).result).toBe('outsideMealTime')
    expect(check('MT-1', [], at(16)).result).toBe('outsideMealTime')
  })

  it('checks the account and the access period before the meal', () => {
    expect(check('MT-3', [], at(12)).result).toBe('inactive')
    expect(check('MT-4', [], at(12)).result).toBe('notActivated')
    expect(check('MT-5', [], at(12)).result).toBe('expired')
    expect(check('MT-6', [], at(12)).result).toBe('notStarted')
    expect(check('MT-5', [], at(3)).result).toBe('expired')
  })

  it('rejects unknown codes', () => {
    expect(check('NOT-A-MEMBER', [], at(12))).toEqual({ result: 'unknown', code: 'NOT-A-MEMBER' })
  })

  it('does not count a rejected scan as a meal', () => {
    const rejected = createScanEntry({ result: 'alreadyServed', member: members[0], meal: 'Lunch' }, at(12))
    expect(check('MT-1', [rejected], at(13)).result).toBe('served')
  })
})

describe('createScanEntry', () => {
  it('records the meal, registration number and exact time', () => {
    const entry = createScanEntry(check('MT-1', [], at(12, 15)), new Date(2026, 11, 15, 12, 15, 42))
    expect(entry).toMatchObject({ memberId: 'MT-1', regNumber: 'REG-1', meal: 'Lunch', result: 'served', date: '2026-12-15', time: '12:15:42' })
  })
})

describe('scan log storage', () => {
  beforeEach(() => installLocalStorage())

  it('saves and reads the log', () => {
    const entry = createScanEntry(check('MT-1', [], at(12)), at(12))
    saveScanLog([entry])
    expect(getScanLog()).toEqual([entry])
  })

  it('returns an empty log when nothing or broken data is saved', () => {
    expect(getScanLog()).toEqual([])
    localStorage.setItem('gatherly.scanner.log', '{not json')
    expect(getScanLog()).toEqual([])
  })

  it('leaves out entries from the old meal-balance version', () => {
    saveScanLog([{ id: '1', memberId: 'MT-1', name: 'Old', result: 'noMealsLeft', date: '2026-12-01', time: '12:00' }])
    expect(getScanLog()).toEqual([])
  })
})

describe('createSampleAttendance', () => {
  it('only creates meals in the package, inside the access period, before today', () => {
    const records = createSampleAttendance(members, '2026-12-15', 7, defaultMealTimes)
    expect(records.length).toBeGreaterThan(0)
    expect(records.every((record) => record.date < '2026-12-15' && record.date >= '2026-12-10')).toBe(true)
    expect(records.filter((record) => record.memberId === 'MT-2').every((record) => record.meal === 'Lunch')).toBe(true)
    expect(records.some((record) => ['MT-3', 'MT-4', 'MT-5', 'MT-6'].includes(record.memberId))).toBe(false)
    const lunch = records.find((record) => record.meal === 'Lunch')
    expect(lunch.time >= '11:00' && lunch.time < '15:00').toBe(true)
  })
})

describe('localDateKey', () => {
  it('formats the local date', () => {
    expect(localDateKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
  })
})
