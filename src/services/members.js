import { addDays, localDateKey, packageIds, temporaryPasswordDays } from './mealAccess'
import { readStoredJson } from './storage'

// Members (the people who receive meals) are saved in this browser until the
// backend exists. Swap these functions for API calls when it does; the pages
// only use the functions exported here.
//
// A member:
// { id, name, email, phone, regNumber,          — `id` is printed in the QR pass
//   packageId, accessStart, accessDays,          — see mealAccess.js
//   accountStatus,                               — Active | Pending activation | Suspended
//   temporaryPasswordExpires,                    — ISO time, only while pending
//   invitation,                                  — 'Sent' | 'Waiting for server'
//   createdAt }

const membersStorageKey = 'gatherly.members'

// Demo members, with dates around `today` so the demo always has a mix of
// active, expired and upcoming access.
export function createSampleMembers(today = localDateKey(new Date())) {
  const created = `${addDays(today, -30)}T08:00:00.000Z`
  const member = (fields) => ({ phone: '', regNumber: '', invitation: 'Sent', temporaryPasswordExpires: '', createdAt: created, ...fields })
  return [
    member({ id: 'MT-2048', name: 'Amara Niyonzima', email: 'amara.n@example.org', phone: '+250 788 120 448', regNumber: 'REG-2026-0148', packageId: 'fullBoard', accessStart: addDays(today, -5), accessDays: 30, accountStatus: 'Active' }),
    member({ id: 'MT-1932', name: 'Jean Claude Mugenzi', email: 'jc.mugenzi@example.org', phone: '+250 788 331 902', regNumber: 'REG-2026-0152', packageId: 'breakfastLunch', accessStart: addDays(today, -3), accessDays: 14, accountStatus: 'Active' }),
    member({ id: 'MT-2175', name: 'Aline Uwase', email: 'aline.uwase@example.org', phone: '+250 783 445 210', regNumber: 'REG-2026-0161', packageId: 'lunch', accessStart: addDays(today, -10), accessDays: 14, accountStatus: 'Active' }),
    member({ id: 'MT-1851', name: 'Eric Habimana', email: 'eric.h@example.org', phone: '+250 722 118 534', regNumber: 'REG-2026-0170', packageId: 'breakfast', accessStart: today, accessDays: 14, accountStatus: 'Pending activation', temporaryPasswordExpires: new Date(Date.now() + temporaryPasswordDays * 86_400_000).toISOString() }),
    member({ id: 'MT-2260', name: 'Mireille Kayitesi', email: 'mireille.k@example.org', phone: '+250 788 902 117', regNumber: 'REG-2026-0103', packageId: 'fullBoard', accessStart: addDays(today, -20), accessDays: 14, accountStatus: 'Active' }),
    member({ id: 'MT-1764', name: 'Patrick Ndayisaba', email: 'patrick.n@example.org', phone: '+250 789 640 225', regNumber: 'REG-2026-0119', packageId: 'lunch', accessStart: addDays(today, -2), accessDays: 30, accountStatus: 'Suspended' }),
    member({ id: 'MT-2301', name: 'Grace Mukamana', email: 'grace.m@example.org', phone: '+250 785 210 663', regNumber: 'REG-2026-0188', packageId: 'breakfastLunch', accessStart: addDays(today, 3), accessDays: 21, accountStatus: 'Active' }),
  ]
}

function isMemberList(value) {
  return Array.isArray(value) && value.every((member) => member
    && typeof member.id === 'string'
    && typeof member.name === 'string'
    && typeof member.email === 'string'
    && packageIds.includes(member.packageId)
    && typeof member.accessStart === 'string'
    && Number.isSafeInteger(member.accessDays))
}

export function getMembers() {
  return readStoredJson(membersStorageKey, isMemberList) ?? createSampleMembers()
}

export function saveMembers(members) {
  localStorage.setItem(membersStorageKey, JSON.stringify(members))
}

export function updateMember(id, changes) {
  const members = getMembers().map((member) => (member.id === id ? { ...member, ...changes } : member))
  saveMembers(members)
  return members
}

export function removeMember(id) {
  const members = getMembers().filter((member) => member.id !== id)
  saveMembers(members)
  return members
}

export function findMemberById(members, id) {
  const wanted = String(id).trim().toUpperCase()
  return members.find((member) => member.id.toUpperCase() === wanted) ?? null
}

export function findMemberByEmail(members, email) {
  const wanted = String(email).trim().toLowerCase()
  return members.find((member) => member.email.toLowerCase() === wanted) ?? null
}

// The next free "MT-" number after the highest one in use.
export function nextMemberIds(members, count) {
  const highest = members.reduce((max, member) => {
    const number = Number(/^MT-(\d+)$/i.exec(member.id)?.[1] ?? 0)
    return Math.max(max, number)
  }, 2000)
  return Array.from({ length: count }, (_, index) => `MT-${highest + index + 1}`)
}

export function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] ?? '').join('').toUpperCase()
}
