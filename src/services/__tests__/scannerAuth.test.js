import { beforeEach, describe, expect, it } from 'vitest'
import { isScannerAuthenticated, signInScanner, signOutScanner } from '../scannerAuth'
import { installLocalStorage } from './localStorageStub'

describe('scanner sign-in', () => {
  beforeEach(() => {
    // The stub replaces localStorage each time; keep one copy as sessionStorage.
    globalThis.sessionStorage = installLocalStorage()
    installLocalStorage()
  })

  it('accepts the demo scanner account, ignoring email case and spaces', () => {
    expect(signInScanner('  Scanner.Demo@Kamuta.example ', 'scanner123', false)).toBe(true)
    expect(isScannerAuthenticated()).toBe(true)
  })

  it('rejects a wrong password or another account', () => {
    expect(signInScanner('scanner.demo@kamuta.example', 'wrong', true)).toBe(false)
    expect(signInScanner('admin@trackers.com', 'admin123', true)).toBe(false)
    expect(isScannerAuthenticated()).toBe(false)
  })

  it('keeps the sign-in only for this session unless asked to remember it', () => {
    signInScanner('scanner.demo@kamuta.example', 'scanner123', false)
    expect(sessionStorage.getItem('kamuta.scanner.authenticated')).toBe('true')
    expect(localStorage.getItem('kamuta.scanner.authenticated')).toBeNull()

    signInScanner('scanner.demo@kamuta.example', 'scanner123', true)
    expect(localStorage.getItem('kamuta.scanner.authenticated')).toBe('true')
    expect(sessionStorage.getItem('kamuta.scanner.authenticated')).toBeNull()
  })

  it('signs out of both storages', () => {
    signInScanner('scanner.demo@kamuta.example', 'scanner123', true)
    signOutScanner()
    expect(isScannerAuthenticated()).toBe(false)
  })
})
