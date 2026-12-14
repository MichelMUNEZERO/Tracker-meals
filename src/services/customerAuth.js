const customerAuthStorageKey = 'kamuta.customer.authenticated'
const demoCustomerUsername = 'amara.n'
const demoCustomerPassword = 'customer123'

export function signInCustomer(username, password, rememberMe) {
  const isValidCredentials = username.trim().toLowerCase() === demoCustomerUsername
    && password === demoCustomerPassword

  if (!isValidCredentials) return false

  const storage = rememberMe ? localStorage : sessionStorage
  const otherStorage = rememberMe ? sessionStorage : localStorage
  storage.setItem(customerAuthStorageKey, 'true')
  otherStorage.removeItem(customerAuthStorageKey)
  return true
}

export function isCustomerAuthenticated() {
  return localStorage.getItem(customerAuthStorageKey) === 'true'
    || sessionStorage.getItem(customerAuthStorageKey) === 'true'
}

export function signOutCustomer() {
  localStorage.removeItem(customerAuthStorageKey)
  sessionStorage.removeItem(customerAuthStorageKey)
}
