import { beforeEach, describe, expect, it } from 'vitest'
import { checkMealPass, createScanEntry, getScanLog, localDateKey, saveScanLog } from '../mealScans'
import { installLocalStorage } from './localStorageStub'

const members = [
  { id: 'MT-1', name: 'Active Member', program: 'Lunch', meals: 2, status: 'Active' },
  { id: 'MT-2', name: 'Paused Member', program: 'Lunch', meals: 5, status: 'Paused' },
  { id: 'MT-3', name: 'Empty Member', program: 'Lunch', meals: 0, status: 'Active' },
]
const today = new Date(2026, 11, 15, 12, 0)
const yesterday = new Date(2026, 11, 14, 12, 0)

describe('checkMealPass', () => {
  it('serves an active member with meals left and counts down', () => {
    const check = checkMealPass('MT-1', members, [], today)
    expect(check.result).toBe('served')
    expect(check.mealsLeft).toBe(1)
  })

  it('accepts IDs with spaces or lower case', () => {
    expect(checkMealPass('  mt-1 ', members, [], today).result).toBe('served')
  })

  it('refuses a second meal on the same day', () => {
    const log = [createScanEntry(checkMealPass('MT-1', members, [], today), today)]
    expect(checkMealPass('MT-1', members, log, today).result).toBe('alreadyServed')
  })

  it('serves again on a new day, until the meals run out', () => {
    const first = [createScanEntry(checkMealPass('MT-1', members, [], yesterday), yesterday)]
    expect(checkMealPass('MT-1', members, first, today).result).toBe('served')
    const twoDaysAgo = new Date(2026, 11, 13, 12, 0)
    const used = [...first, createScanEntry(checkMealPass('MT-1', members, first, twoDaysAgo), twoDaysAgo)]
    expect(checkMealPass('MT-1', members, used, today).result).toBe('noMealsLeft')
  })

  it('rejects inactive members, empty balances and unknown codes', () => {
    expect(checkMealPass('MT-2', members, [], today).result).toBe('inactive')
    expect(checkMealPass('MT-3', members, [], today).result).toBe('noMealsLeft')
    expect(checkMealPass('NOT-A-MEMBER', members, [], today)).toEqual({ result: 'unknown', code: 'NOT-A-MEMBER' })
  })

  it('does not count failed scans as meals', () => {
    const failed = { ...createScanEntry({ result: 'alreadyServed', member: members[0] }, yesterday) }
    expect(checkMealPass('MT-1', members, [failed], today).mealsLeft).toBe(1)
  })
})

describe('scan log storage', () => {
  beforeEach(() => installLocalStorage())

  it('saves and reads the log', () => {
    const entry = createScanEntry(checkMealPass('MT-1', members, [], today), today)
    saveScanLog([entry])
    expect(getScanLog()).toEqual([entry])
  })

  it('returns an empty log when nothing or broken data is saved', () => {
    expect(getScanLog()).toEqual([])
    localStorage.setItem('kamuta.scanner.log', '{not json')
    expect(getScanLog()).toEqual([])
  })
})

describe('localDateKey', () => {
  it('formats the local date', () => {
    expect(localDateKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
  })
})
