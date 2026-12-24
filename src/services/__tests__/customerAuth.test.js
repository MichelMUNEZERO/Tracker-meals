import { beforeEach, describe, expect, it } from 'vitest'
import { customerMustChangePassword, getSignedInMember, isCustomerAuthenticated, setCustomerPassword, signInCustomer, signOutCustomer, validateNewPassword } from '../customerAuth'
import { getMembers, updateMember } from '../members'
import { installLocalStorage } from './localStorageStub'

describe('member sign-in', () => {
  beforeEach(() => {
    globalThis.sessionStorage = installLocalStorage()
    installLocalStorage()
  })

  it('signs in an activated member with their email address', async () => {
    expect(await signInCustomer('Amara.N@example.org', 'customer123', false)).toEqual({ ok: true, mustChangePassword: false })
    expect(getSignedInMember().id).toBe('MT-2048')
    signOutCustomer()
    expect(isCustomerAuthenticated()).toBe(false)
  })

  it('rejects a wrong password', async () => {
    expect((await signInCustomer('amara.n@example.org', 'wrong', false)).ok).toBe(false)
  })

  it('makes a new member replace the temporary password, then uses the new one', async () => {
    expect(await signInCustomer('eric.h@example.org', 'Welcome123', false)).toEqual({ ok: true, mustChangePassword: true })
    expect(customerMustChangePassword()).toBe(true)

    await setCustomerPassword('NewPassw0rd')
    expect(customerMustChangePassword()).toBe(false)
    expect(getMembers().find((member) => member.id === 'MT-1851').accountStatus).toBe('Active')
    expect(localStorage.getItem('gatherly.customer.passwordHashes')).not.toContain('NewPassw0rd')

    signOutCustomer()
    expect((await signInCustomer('eric.h@example.org', 'Welcome123', false)).ok).toBe(false)
    expect((await signInCustomer('eric.h@example.org', 'NewPassw0rd', false)).ok).toBe(true)
  })

  it('refuses an expired temporary password', async () => {
    updateMember('MT-1851', { temporaryPasswordExpires: '2020-01-01T00:00:00.000Z' })
    const result = await signInCustomer('eric.h@example.org', 'Welcome123', false)
    expect(result.ok).toBe(false)
    expect(result.message).toMatch(/expired/)
  })

  it('signs out a member who is suspended after signing in', async () => {
    expect((await signInCustomer('amara.n@example.org', 'customer123', true)).ok).toBe(true)
    expect(isCustomerAuthenticated()).toBe(true)

    updateMember('MT-2048', { accountStatus: 'Suspended' })
    expect(isCustomerAuthenticated()).toBe(false)
    expect(localStorage.getItem('gatherly.customer.session')).toBeNull()
  })

  it('checks new passwords', () => {
    expect(validateNewPassword('short1', 'short1')).toMatch(/8/)
    expect(validateNewPassword('lettersonly', 'lettersonly')).toMatch(/numbers/)
    expect(validateNewPassword('Passw0rd1', 'Passw0rd2')).toMatch(/match/)
    expect(validateNewPassword('Passw0rd1', 'Passw0rd1')).toBe('')
  })
})
