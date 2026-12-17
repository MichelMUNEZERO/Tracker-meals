// Sign-in for scanner staff: the people at the serving point who scan
// members' meal passes. A scanner can open the meal scanner and nothing else.
const scannerAuthStorageKey = 'kamuta.scanner.authenticated'
const demoScannerEmail = 'scanner.demo@kamuta.example'
const demoScannerPassword = 'scanner123'

// The signed-in scanner, shown in the sidebar. Matches the Scanner user on the Users page.
export const scannerProfile = { name: 'Alexis Uwimana', email: demoScannerEmail }

export function signInScanner(email, password, rememberMe) {
  const isValidCredentials = email.trim().toLowerCase() === demoScannerEmail
    && password === demoScannerPassword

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
