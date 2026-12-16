import { describe, expect, it } from 'vitest'
import { findMemberById, sampleMembers } from '../members'

describe('findMemberById', () => {
  it('finds the demo member whose pass is shown in the member area', () => {
    expect(findMemberById(sampleMembers, 'MT-2048')?.name).toBe('Amara Niyonzima')
  })

  it('returns null for unknown IDs', () => {
    expect(findMemberById(sampleMembers, 'MT-0000')).toBeNull()
  })
})
