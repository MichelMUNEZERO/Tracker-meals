const profileKeys = {
  displayName: 'mytrack.admin.displayName',
  username: 'mytrack.admin.username',
  avatar: 'mytrack.admin.avatar',
}

export function getAdminProfile() {
  return {
    displayName: localStorage.getItem(profileKeys.displayName) || 'Jordan Mutesi',
    username: localStorage.getItem(profileKeys.username) || 'jordan.mutesi',
    avatar: localStorage.getItem(profileKeys.avatar) || '',
  }
}

export function saveAdminProfile(profile) {
  localStorage.setItem(profileKeys.displayName, profile.displayName)
  localStorage.setItem(profileKeys.username, profile.username)
  localStorage.setItem(profileKeys.avatar, profile.avatar)
}

export function getProfileInitials(displayName) {
  return displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}
