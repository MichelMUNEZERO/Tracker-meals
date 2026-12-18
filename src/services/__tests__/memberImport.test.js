import { describe, expect, it } from 'vitest'
import { createAccounts, parseMemberRows } from '../memberImport'

describe('parseMemberRows', () => {
  it('reads columns in any order and with different names', () => {
    const { columns, rows } = parseMemberRows([
      ['Reg No', 'E-mail', 'Tel', 'Full Name', 'ID'],
      ['REG-1', 'Ana@Example.org', 250788120448, 'Ana  Uwase', 7],
    ])
    expect(columns).toEqual({ regNumber: 0, email: 1, phone: 2, name: 3, externalId: 4 })
    expect(rows[0]).toMatchObject({ row: 2, name: 'Ana Uwase', email: 'ana@example.org', phone: '250788120448', regNumber: 'REG-1', externalId: '7', status: 'Ready' })
  })

  it('finds a header row below a title row', () => {
    const { rows } = parseMemberRows([['Holiday meal list'], [], ['Name', 'Email Address'], ['Ana', 'ana@example.org']])
    expect(rows).toHaveLength(1)
    expect(rows[0].row).toBe(4)
  })

  it('skips empty rows and keeps valid rows when others are wrong', () => {
    const { rows } = parseMemberRows([
      ['Name', 'Email', 'Phone'],
      ['Ana', 'ana@example.org', ''],
      [null, '', null],
      ['', 'no-name@example.org', ''],
      ['Bad Email', 'not-an-email', ''],
      ['Bad Phone', 'phone@example.org', '12'],
    ])
    expect(rows.map((row) => row.status)).toEqual(['Ready', 'Rejected', 'Rejected', 'Rejected'])
    expect(rows[1].errors).toContain('Full name is missing')
    expect(rows[2].errors).toContain('Email is not valid')
    expect(rows[3].errors).toContain('Phone number is not valid')
  })

  it('rejects duplicates in the file and people already registered', () => {
    const existing = [{ email: 'taken@example.org', regNumber: 'REG-9' }]
    const { rows } = parseMemberRows([
      ['Name', 'Email', 'Registration number'],
      ['A', 'same@example.org', 'REG-1'],
      ['B', 'SAME@example.org', 'REG-2'],
      ['C', 'taken@example.org', 'REG-3'],
      ['D', 'd@example.org', 'reg-9'],
    ], existing)
    expect(rows[0].errors).toContain('Email appears more than once in the file')
    expect(rows[1].status).toBe('Rejected')
    expect(rows[2].errors).toContain('Email is already registered')
    expect(rows[3].errors).toContain('Registration number is already registered')
  })

  it('explains when the name or email column is missing', () => {
    expect(parseMemberRows([['Phone', 'Email'], ['0788', 'a@example.org']]).error).toMatch(/name and an email/)
  })
})

describe('createAccounts', () => {
  it('creates pending accounts with a 7-day temporary password', () => {
    const now = new Date('2026-12-18T09:00:00.000Z')
    const [account] = createAccounts([{ name: 'Ana', email: 'ana@example.org', phone: '', regNumber: 'R1', externalId: '' }], [{ id: 'MT-2301' }], { packageId: 'lunch', accessStart: '2026-12-20', accessDays: 14 }, now)
    expect(account).toMatchObject({ id: 'MT-2302', packageId: 'lunch', accessDays: 14, accountStatus: 'Pending activation', temporaryPasswordExpires: '2026-12-25T09:00:00.000Z' })
  })
})
