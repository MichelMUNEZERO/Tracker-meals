import { getSignedInMember } from './customerAuth'
import { isPlainObject, readStoredJson } from './storage'

// The signed-in member's display name and photo. The email address is their
// username, so it comes from the member record and is not changed here.
const profileStorageKey = 'gatherly.customer.profiles'

function getSavedProfiles() {
  return readStoredJson(profileStorageKey, isPlainObject) ?? {}
}

export function getCustomerProfile() {
  const member = getSignedInMember()
  if (!member) return { name: 'Member', email: '', avatar: '' }
  const saved = getSavedProfiles()[member.id] ?? {}
  return { name: saved.name || member.name, email: member.email, avatar: saved.avatar ?? '' }
}

export function saveCustomerProfile(profile) {
  const member = getSignedInMember()
  if (!member) throw new Error('No member is signed in.')
  localStorage.setItem(profileStorageKey, JSON.stringify({
    ...getSavedProfiles(),
    [member.id]: { name: profile.name, avatar: profile.avatar ?? '' },
  }))
}
