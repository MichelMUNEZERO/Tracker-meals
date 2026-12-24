import { isStringArray, readStoredJson } from './storage'

const notificationReadStorageKey = 'gatherly.customer.notifications.read'

const customerNotifications = [
  {
    id: 'meal-pass-ready',
    category: 'Meal pass',
    title: 'Your meal pass is active',
    message: 'Your QR meal pass is ready. Show it at the serving point during your meal times.',
    time: 'Today',
    href: '/customer/meal-pass',
    action: 'View meal pass',
  },
  {
    id: 'meal-check-in',
    category: 'Meal activity',
    title: 'Your meals are recorded',
    message: 'Each meal you receive is recorded with the time. See them all in your meal activity.',
    time: 'Today',
    href: '/customer/activity',
    action: 'View meal activity',
  },
]

export function getCustomerNotifications() {
  const readIds = readStoredJson(notificationReadStorageKey, isStringArray) ?? []

  return customerNotifications.map((notification) => ({
    ...notification,
    unread: !readIds.includes(notification.id),
  }))
}

export function getCustomerUnreadNotificationCount() {
  return getCustomerNotifications().filter((notification) => notification.unread).length
}

export function saveCustomerNotificationReadIds(readIds) {
  localStorage.setItem(notificationReadStorageKey, JSON.stringify(readIds))
}
