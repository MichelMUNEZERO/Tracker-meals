import { isPlainObject, readStoredJson } from './storage'

const profileStorageKey = 'kamuta.customer.profile'

const defaultProfile = {
  name: 'Amara Niyonzima',
  email: 'amara.n@example.org',
  avatar: '',
}

export function getCustomerProfile() {
  const savedProfile = readStoredJson(profileStorageKey, isPlainObject)
  return savedProfile ? { ...defaultProfile, ...savedProfile } : defaultProfile
}

export function saveCustomerProfile(profile) {
  localStorage.setItem(profileStorageKey, JSON.stringify(profile))
}
