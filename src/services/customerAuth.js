import { findMemberByEmail, findMemberById, getMembers, updateMember } from './members'
import { isPlainObject, readStoredJson } from './storage'

// Member sign-in. Members sign in with their email address. A new account
// starts with a temporary password (sent by email by the backend) that lasts
// seven days and must be changed at the first sign-in.
//
// FRONTEND DEMO: the backend will check passwords. Until then the demo
// passwords below are accepted, and a password a member sets is kept only as a
// salted SHA-256 hash in this browser, never as readable text.

const sessionKey = 'gatherly.customer.session'
const passwordHashesKey = 'gatherly.customer.passwordHashes'

const demoPasswords = {
  'MT-2048': 'customer123', // Amara: an activated account
  'MT-1851': 'Welcome123', // Eric: a new account with a temporary password
}
const usernameAliases = { 'amara.n': 'amara.n@example.org' }

function readSession() {
  const raw = sessionStorage.getItem(sessionKey) ?? localStorage.getItem(sessionKey)
  if (!raw) return null
  try {
    const session = JSON.parse(raw)
    if (isPlainObject(session) && typeof session.memberId === 'string') return session
  } catch {
    // Fall through.
  }
  return null
}

function writeSession(session, rememberMe) {
  const storage = rememberMe ? localStorage : sessionStorage
  const otherStorage = rememberMe ? sessionStorage : localStorage
  storage.setItem(sessionKey, JSON.stringify(session))
  otherStorage.removeItem(sessionKey)
}

async function hashPassword(password, salt) {
  const bytes = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

function getPasswordHashes() {
  return readStoredJson(passwordHashesKey, isPlainObject) ?? {}
}

// Returns { ok: true, mustChangePassword } or { ok: false, message }.
export async function signInCustomer(username, password, rememberMe) {
  const email = usernameAliases[username.trim().toLowerCase()] ?? username
  const member = findMemberByEmail(getMembers(), email)
  if (!member) return { ok: false }

  const saved = getPasswordHashes()[member.id]
  const isValid = saved
    ? (await hashPassword(password, saved.salt)) === saved.hash
    : password === demoPasswords[member.id]
  if (!isValid) return { ok: false }

  if (member.accountStatus === 'Suspended') {
    return { ok: false, message: 'This account is suspended. Contact the meal service administrator.' }
  }

  const mustChangePassword = member.accountStatus === 'Pending activation'
  if (mustChangePassword && member.temporaryPasswordExpires && new Date(member.temporaryPasswordExpires) < new Date()) {
    return { ok: false, message: 'Your temporary password has expired. Ask the administrator to send you a new one.' }
  }

  writeSession({ memberId: member.id, mustChangePassword }, rememberMe)
  return { ok: true, mustChangePassword }
}

// A member removed or suspended by an admin is signed out at their next page.
export function isCustomerAuthenticated() {
  const session = readSession()
  const member = session ? findMemberById(getMembers(), session.memberId) : null
  if (member && member.accountStatus !== 'Suspended') return true
  if (session) signOutCustomer()
  return false
}

export function customerMustChangePassword() {
  return readSession()?.mustChangePassword === true
}

export function getSignedInMember() {
  const session = readSession()
  return session ? findMemberById(getMembers(), session.memberId) : null
}

// Returns an error message, or '' when the new password is acceptable.
export function validateNewPassword(password, confirmation) {
  if (password.length < 8) return 'Use at least 8 characters.'
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return 'Use both letters and numbers.'
  if (password !== confirmation) return 'The two passwords do not match.'
  return ''
}

// Replaces the temporary password and activates the account.
export async function setCustomerPassword(password) {
  const session = readSession()
  if (!session) throw new Error('Your session has ended. Please sign in again.')

  const salt = crypto.getRandomValues(new Uint32Array(4)).join('-')
  const hash = await hashPassword(password, salt)
  localStorage.setItem(passwordHashesKey, JSON.stringify({ ...getPasswordHashes(), [session.memberId]: { salt, hash } }))
  updateMember(session.memberId, { accountStatus: 'Active', temporaryPasswordExpires: '' })

  const rememberMe = localStorage.getItem(sessionKey) !== null
  writeSession({ ...session, mustChangePassword: false }, rememberMe)
}

export function signOutCustomer() {
  localStorage.removeItem(sessionKey)
  sessionStorage.removeItem(sessionKey)
}
