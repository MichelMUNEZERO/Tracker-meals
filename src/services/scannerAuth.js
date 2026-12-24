import { isPlainObject, readStoredJson } from './storage'

// Sign-in for scanner staff: the people at the serving point who scan
// members' meal passes. A scanner can open the meal scanner and nothing else.
//
// FRONTEND DEMO: the backend will check passwords. Until then the demo
// password below is accepted, and a password the scanner sets on the Settings
// page is kept only as a salted SHA-256 hash in this browser.
const scannerAuthStorageKey = 'gatherly.scanner.authenticated'
const profileStorageKey = 'gatherly.scanner.profile'
const passwordHashKey = 'gatherly.scanner.passwordHash'
const demoScannerEmail = 'scanner.demo@gatherly.example'
const demoScannerPassword = 'scanner123'

// The default profile matches the Scanner user on the Users page.
const defaultProfile = { name: 'Alexis Uwimana', email: demoScannerEmail, phone: '', avatar: '' }

async function hashPassword(password, salt) {
  const bytes = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

function isPasswordHash(value) {
  return isPlainObject(value) && typeof value.salt === 'string' && typeof value.hash === 'string'
}

async function isCurrentPassword(password) {
  const saved = readStoredJson(passwordHashKey, isPasswordHash)
  return saved ? (await hashPassword(password, saved.salt)) === saved.hash : password === demoScannerPassword
}

export async function signInScanner(email, password, rememberMe) {
  const isValidCredentials = email.trim().toLowerCase() === demoScannerEmail
    && await isCurrentPassword(password)

  if (!isValidCredentials) return false

  const storage = rememberMe ? localStorage : sessionStorage
  const otherStorage = rememberMe ? sessionStorage : localStorage
  storage.setItem(scannerAuthStorageKey, 'true')
  otherStorage.removeItem(scannerAuthStorageKey)
  return true
}

export function isScannerAuthenticated() {
  return localStorage.getItem(scannerAuthStorageKey) === 'true'
    || sessionStorage.getItem(scannerAuthStorageKey) === 'true'
}

export function signOutScanner() {
  localStorage.removeItem(scannerAuthStorageKey)
  sessionStorage.removeItem(scannerAuthStorageKey)
}

// The signed-in scanner's name, phone and photo. The email address is their
// username, so only an administrator can change it.
export function getScannerProfile() {
  const saved = readStoredJson(profileStorageKey, isPlainObject) ?? {}
  return {
    name: typeof saved.name === 'string' && saved.name.trim() ? saved.name : defaultProfile.name,
    email: defaultProfile.email,
    phone: typeof saved.phone === 'string' ? saved.phone : defaultProfile.phone,
    avatar: typeof saved.avatar === 'string' ? saved.avatar : defaultProfile.avatar,
  }
}

export function saveScannerProfile(profile) {
  localStorage.setItem(profileStorageKey, JSON.stringify({
    name: profile.name,
    phone: profile.phone ?? '',
    avatar: profile.avatar ?? '',
  }))
}

// Returns '' when saved, or a message saying what is wrong.
export async function changeScannerPassword(currentPassword, newPassword) {
  if (!await isCurrentPassword(currentPassword)) return 'Your current password is not correct.'
  const salt = crypto.getRandomValues(new Uint32Array(4)).join('-')
  localStorage.setItem(passwordHashKey, JSON.stringify({ salt, hash: await hashPassword(newPassword, salt) }))
  return ''
}
