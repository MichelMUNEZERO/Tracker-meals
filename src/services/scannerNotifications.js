import { isStringArray, readStoredJson } from './storage'

const notificationReadStorageKey = 'gatherly.scanner.notifications.read'

// Updates for scanner staff. Sample messages for now: there is no live meal
// service behind them yet.
const scannerNotifications = [
  {
    id: 'scanner-ready',
    category: 'Meal scanner',
    title: 'Your scanner is ready',
    message: 'Open the meal scanner at the serving point and scan each member’s QR pass before serving.',
    time: 'Today',
    href: '/scanner',
    action: 'Open meal scanner',
  },
  {
    id: 'meal-times',
    category: 'Meal times',
    title: 'Passes only work during meal times',
    message: 'A pass scanned outside breakfast, lunch or dinner hours is refused. The scanner shows the reason on screen.',
    time: 'Today',
    href: '/scanner',
    action: 'Go to scanner',
  },
  {
    id: 'todays-scans',
    category: 'Today’s scans',
    title: 'Check today’s scans',
    message: 'Every scan made on this device today is listed with its result, so you can look up a member who was refused.',
    time: 'Today',
    href: '/scanner#todays-scans',
    action: 'View today’s scans',
  },
]

export function getScannerNotifications() {
  const readIds = readStoredJson(notificationReadStorageKey, isStringArray) ?? []

  return scannerNotifications.map((notification) => ({
    ...notification,
    unread: !readIds.includes(notification.id),
  }))
}

export function getScannerUnreadNotificationCount() {
  return getScannerNotifications().filter((notification) => notification.unread).length
}

export function saveScannerNotificationReadIds(readIds) {
  localStorage.setItem(notificationReadStorageKey, JSON.stringify(readIds))
}
