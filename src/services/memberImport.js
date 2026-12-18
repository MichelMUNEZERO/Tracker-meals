import { temporaryPasswordDays } from './mealAccess'
import { nextMemberIds } from './members'

// Reads member rows from a spreadsheet. Columns may be in any order and use
// different names for the same thing ("Email", "Email Address", "E-mail").
// Pure: the page reads the file and saves the result.

export const importFields = {
  name: { label: 'Full name', required: true, headers: ['name', 'names', 'fullname', 'fullnames', 'membername', 'studentname', 'beneficiaryname', 'nomcomplet'] },
  email: { label: 'Email', required: true, headers: ['email', 'emailaddress', 'mail', 'memberemail', 'emailid'] },
  phone: { label: 'Phone number', required: false, headers: ['phone', 'phonenumber', 'phoneno', 'telephone', 'telephonenumber', 'tel', 'mobile', 'mobilenumber', 'mobileno', 'contact', 'contactnumber'] },
  regNumber: { label: 'Registration number', required: false, headers: ['registrationnumber', 'registrationno', 'regnumber', 'regno', 'reg', 'registration', 'studentnumber', 'matricule'] },
  externalId: { label: 'ID', required: false, headers: ['id', 'userid', 'memberid', 'studentid', 'idnumber', 'nationalid', 'no', 'number'] },
}

export function normalizeHeader(value) {
  return String(value ?? '').trim().toLowerCase().replace(/[^a-z0-9]/g, '')
}

function cellText(value) {
  if (value === null || value === undefined) return ''
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return String(value).trim()
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidPhone(phone) {
  const digits = phone.replace(/[\s()+\-.]/g, '')
  return /^\d{9,15}$/.test(digits)
}

// Finds which column holds each field. The header row is the first of the
// first ten rows that has both a name and an email column.
export function findColumns(sheetRows) {
  for (let rowIndex = 0; rowIndex < Math.min(sheetRows.length, 10); rowIndex += 1) {
    const headers = (sheetRows[rowIndex] ?? []).map(normalizeHeader)
    const columns = {}
    for (const [field, { headers: names }] of Object.entries(importFields)) {
      const index = headers.findIndex((header) => names.includes(header))
      if (index !== -1) columns[field] = index
    }
    if (columns.name !== undefined && columns.email !== undefined) return { headerRow: rowIndex, columns }
  }
  return null
}

// Returns { columns, rows } or { error }. Each row has its spreadsheet row
// number, the values found, its errors, and status 'Ready' or 'Rejected'.
export function parseMemberRows(sheetRows, existingMembers = []) {
  const found = findColumns(sheetRows)
  if (!found) {
    return { error: 'No header row with a name and an email column was found. Accepted headers include “Full Name”, “Name”, “Email”, “Email Address” and “E-mail”.' }
  }

  const { headerRow, columns } = found
  const parsed = []
  sheetRows.slice(headerRow + 1).forEach((cells, index) => {
    if (!cells || cells.every((cell) => cellText(cell) === '')) return // completely empty row
    const value = (field) => (columns[field] === undefined ? '' : cellText(cells[columns[field]]))
    const row = { row: headerRow + index + 2, name: value('name').replace(/\s+/g, ' '), email: value('email').toLowerCase(), phone: value('phone'), regNumber: value('regNumber'), externalId: value('externalId'), errors: [] }

    if (!row.name) row.errors.push('Full name is missing')
    if (!row.email) row.errors.push('Email is missing')
    else if (!emailPattern.test(row.email)) row.errors.push('Email is not valid')
    if (row.phone && !isValidPhone(row.phone)) row.errors.push('Phone number is not valid')
    parsed.push(row)
  })

  if (!parsed.length) return { error: 'No member rows were found under the header row.' }

  // Duplicates inside the file, and people who already have an account.
  const counts = (field) => parsed.reduce((map, row) => {
    const key = row[field].toLowerCase()
    if (key) map.set(key, (map.get(key) ?? 0) + 1)
    return map
  }, new Map())
  const emailCounts = counts('email')
  const regCounts = counts('regNumber')
  const idCounts = counts('externalId')
  const existingEmails = new Set(existingMembers.map((member) => member.email.toLowerCase()))
  const existingRegs = new Set(existingMembers.map((member) => (member.regNumber ?? '').toLowerCase()).filter(Boolean))

  const rows = parsed.map((row) => {
    const errors = [...row.errors]
    if (row.email && emailCounts.get(row.email) > 1) errors.push('Email appears more than once in the file')
    if (row.regNumber && regCounts.get(row.regNumber.toLowerCase()) > 1) errors.push('Registration number appears more than once in the file')
    if (row.externalId && idCounts.get(row.externalId.toLowerCase()) > 1) errors.push('ID appears more than once in the file')
    if (row.email && existingEmails.has(row.email)) errors.push('Email is already registered')
    if (row.regNumber && existingRegs.has(row.regNumber.toLowerCase())) errors.push('Registration number is already registered')
    return { ...row, errors, status: errors.length ? 'Rejected' : 'Ready' }
  })

  return { columns, rows }
}

// Turns the ready rows into new member accounts waiting for activation.
export function createAccounts(readyRows, existingMembers, { packageId, accessStart, accessDays }, now = new Date()) {
  const ids = nextMemberIds(existingMembers, readyRows.length)
  const temporaryPasswordExpires = new Date(now.getTime() + temporaryPasswordDays * 86_400_000).toISOString()
  return readyRows.map((row, index) => ({
    id: ids[index],
    name: row.name,
    email: row.email,
    phone: row.phone,
    regNumber: row.regNumber,
    externalId: row.externalId,
    packageId,
    accessStart,
    accessDays,
    accountStatus: 'Pending activation',
    temporaryPasswordExpires,
    invitation: 'Waiting for server',
    createdAt: now.toISOString(),
  }))
}
