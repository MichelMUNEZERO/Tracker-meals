const notificationReadStorageKey = 'kamuta.customer.notifications.read'

const customerNotifications = [
  {
    id: 'meal-pass-ready',
    category: 'Meal pass',
    title: 'Your meal pass is active',
    message: 'Your Community Lunch pass is ready to use at your assigned service location.',
    time: 'Today',
    href: '/customer/meal-pass',
    action: 'View meal pass',
  },
  {
    id: 'meal-check-in',
    category: 'Meal activity',
    title: 'Meal check-in recorded',
    message: 'Your lunch check-in at Kigali Centre was verified.',
    time: 'Today',
    href: '/customer/activity',
    action: 'View meal activity',
  },
]

export function getCustomerNotifications() {
  const savedReadIds = localStorage.getItem(notificationReadStorageKey)
  let readIds = []

  if (savedReadIds) {
    readIds = JSON.parse(savedReadIds)
    if (!Array.isArray(readIds) || !readIds.every((id) => typeof id === 'string')) {
      throw new Error('Saved customer notification state is invalid.')
    }
  }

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
