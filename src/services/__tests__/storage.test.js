import { beforeEach, describe, expect, it } from 'vitest'
import { isPlainObject, isStringArray, readStoredJson } from '../storage'
import { installLocalStorage } from './localStorageStub'

describe('readStoredJson', () => {
  beforeEach(() => installLocalStorage())

  it('returns null when nothing is saved', () => {
    expect(readStoredJson('missing', isPlainObject)).toBeNull()
  })

  it('returns a valid saved value', () => {
    localStorage.setItem('profile', JSON.stringify({ name: 'Amara' }))
    expect(readStoredJson('profile', isPlainObject)).toEqual({ name: 'Amara' })
  })

  it('removes broken JSON and returns null', () => {
    localStorage.setItem('profile', '{broken')
    expect(readStoredJson('profile', isPlainObject)).toBeNull()
    expect(localStorage.getItem('profile')).toBeNull()
  })

  it('removes values of the wrong shape', () => {
    localStorage.setItem('list', JSON.stringify([1, 2]))
    expect(readStoredJson('list', isStringArray)).toBeNull()
    expect(localStorage.getItem('list')).toBeNull()
  })
})
