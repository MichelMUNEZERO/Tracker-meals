import { beforeEach, describe, expect, it } from 'vitest'
import { changeScannerPassword, getScannerProfile, isScannerAuthenticated, saveScannerProfile, signInScanner, signOutScanner } from '../scannerAuth'
import { installLocalStorage } from './localStorageStub'

describe('scanner sign-in', () => {
  beforeEach(() => {
    // The stub replaces localStorage each time; keep one copy as sessionStorage.
    globalThis.sessionStorage = installLocalStorage()
    installLocalStorage()
  })

  it('accepts the demo scanner account, ignoring email case and spaces', async () => {
    expect(await signInScanner('  Scanner.Demo@Kamuta.example ', 'scanner123', false)).toBe(true)
    expect(isScannerAuthenticated()).toBe(true)
  })

  it('rejects a wrong password or another account', async () => {
    expect(await signInScanner('scanner.demo@kamuta.example', 'wrong', true)).toBe(false)
    expect(await signInScanner('admin@trackers.com', 'admin123', true)).toBe(false)
    expect(isScannerAuthenticated()).toBe(false)
  })

  it('keeps the sign-in only for this session unless asked to remember it', async () => {
    await signInScanner('scanner.demo@kamuta.example', 'scanner123', false)
    expect(sessionStorage.getItem('kamuta.scanner.authenticated')).toBe('true')
    expect(localStorage.getItem('kamuta.scanner.authenticated')).toBeNull()

    await signInScanner('scanner.demo@kamuta.example', 'scanner123', true)
    expect(localStorage.getItem('kamuta.scanner.authenticated')).toBe('true')
    expect(sessionStorage.getItem('kamuta.scanner.authenticated')).toBeNull()
  })

  it('signs out of both storages', async () => {
    await signInScanner('scanner.demo@kamuta.example', 'scanner123', true)
    signOutScanner()
    expect(isScannerAuthenticated()).toBe(false)
  })

  it('saves the name, phone and photo but keeps the email', () => {
    expect(getScannerProfile().name).toBe('Alexis Uwimana')
    saveScannerProfile({ name: 'Alexis U.', phone: '+250 788 000 111', avatar: 'data:image/png;base64,x', email: 'other@example.org' })
    expect(getScannerProfile()).toEqual({ name: 'Alexis U.', email: 'scanner.demo@kamuta.example', phone: '+250 788 000 111', avatar: 'data:image/png;base64,x' })
  })

  it('changes the password only when the current one is right', async () => {
    expect(await changeScannerPassword('wrong', 'newPass123')).toBe('Your current password is not correct.')
    expect(await changeScannerPassword('scanner123', 'newPass123')).toBe('')
    expect(localStorage.getItem('kamuta.scanner.passwordHash')).not.toContain('newPass123')
    expect(await signInScanner('scanner.demo@kamuta.example', 'scanner123', true)).toBe(false)
    expect(await signInScanner('scanner.demo@kamuta.example', 'newPass123', true)).toBe(true)
  })
})
