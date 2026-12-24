import { beforeEach, describe, expect, it } from 'vitest'
import { migrateStorage } from '../migrateStorage'
import { installLocalStorage } from './localStorageStub'

describe('migrateStorage', () => {
  beforeEach(() => installLocalStorage())

  it('moves every old key to its new name and leaves other keys alone', () => {
    localStorage.setItem('kamuta.members', '[1]')
    localStorage.setItem('kamuta.orders', '[2]')
    localStorage.setItem('mytrack.admin.displayName', 'Jordan')
    localStorage.setItem('scanner-sidebar-collapsed', 'true')
    migrateStorage(localStorage)
    expect(localStorage.getItem('gatherly.members')).toBe('[1]')
    expect(localStorage.getItem('gatherly.orders')).toBe('[2]')
    expect(localStorage.getItem('gatherly.admin.displayName')).toBe('Jordan')
    expect(localStorage.getItem('mytrack.admin.displayName')).toBeNull()
    expect(localStorage.getItem('kamuta.members')).toBeNull()
    expect(localStorage.getItem('kamuta.orders')).toBeNull()
    expect(localStorage.getItem('scanner-sidebar-collapsed')).toBe('true')
  })

  it('does not overwrite data already saved under the new name', () => {
    localStorage.setItem('kamuta.members', 'old')
    localStorage.setItem('gatherly.members', 'new')
    migrateStorage(localStorage)
    expect(localStorage.getItem('gatherly.members')).toBe('new')
  })
})
