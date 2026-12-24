const adminAuthStorageKey = 'gatherly.admin.authenticated'
const demoAdminEmail = 'admin@trackers.com'
const demoAdminPassword = 'admin123'

export function signInAdmin(email, password, rememberMe) {
  const isValidCredentials = email.trim().toLowerCase() === demoAdminEmail
    && password === demoAdminPassword

  if (!isValidCredentials) return false

  const storage = rememberMe ? localStorage : sessionStorage
  const otherStorage = rememberMe ? sessionStorage : localStorage
  storage.setItem(adminAuthStorageKey, 'true')
  otherStorage.removeItem(adminAuthStorageKey)
  return true
}

export function isAdminAuthenticated() {
  return localStorage.getItem(adminAuthStorageKey) === 'true'
    || sessionStorage.getItem(adminAuthStorageKey) === 'true'
}

export function signOutAdmin() {
  localStorage.removeItem(adminAuthStorageKey)
  sessionStorage.removeItem(adminAuthStorageKey)
}
