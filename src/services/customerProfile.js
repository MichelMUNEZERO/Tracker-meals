const profileStorageKey = 'kamuta.customer.profile'

const defaultProfile = {
  name: 'Amara Niyonzima',
  email: 'amara.n@example.org',
  avatar: '',
}

export function getCustomerProfile() {
  const savedProfile = localStorage.getItem(profileStorageKey)
  return savedProfile ? { ...defaultProfile, ...JSON.parse(savedProfile) } : defaultProfile
}

export function saveCustomerProfile(profile) {
  localStorage.setItem(profileStorageKey, JSON.stringify(profile))
}
