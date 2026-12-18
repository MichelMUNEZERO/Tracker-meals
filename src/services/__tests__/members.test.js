import { beforeEach, describe, expect, it } from 'vitest'
import { createSampleMembers, findMemberByEmail, findMemberById, getMembers, nextMemberIds, removeMember, saveMembers, updateMember } from '../members'
import { installLocalStorage } from './localStorageStub'

describe('findMemberById', () => {
  const members = createSampleMembers('2026-12-15')

  it('finds the demo member whose pass is shown in the member area', () => {
    expect(findMemberById(members, 'MT-2048')?.name).toBe('Amara Niyonzima')
  })

  it('returns null for unknown IDs', () => {
    expect(findMemberById(members, 'MT-0000')).toBeNull()
  })

  it('finds members by email, ignoring case', () => {
    expect(findMemberByEmail(members, ' AMARA.N@example.org ')?.id).toBe('MT-2048')
  })
})

describe('member storage', () => {
  beforeEach(() => installLocalStorage())

  it('starts with the sample members, then keeps changes', () => {
    expect(getMembers().length).toBe(7)
    updateMember('MT-2048', { phone: '+250 700 000 000' })
    expect(findMemberById(getMembers(), 'MT-2048').phone).toBe('+250 700 000 000')
    removeMember('MT-2048')
    expect(findMemberById(getMembers(), 'MT-2048')).toBeNull()
  })

  it('falls back to the sample members when the saved list is broken', () => {
    saveMembers([{ id: 'MT-1' }])
    expect(getMembers().length).toBe(7)
  })
})

describe('nextMemberIds', () => {
  it('continues after the highest member number', () => {
    expect(nextMemberIds([{ id: 'MT-2301' }, { id: 'MT-1932' }], 2)).toEqual(['MT-2302', 'MT-2303'])
  })
})
