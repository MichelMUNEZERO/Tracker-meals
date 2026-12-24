import { addDays, localDateKey } from './mealAccess'
import { readStoredJson } from './storage'

// Catering orders placed by business clients, saved in this browser until the
// backend exists. Swap these functions for API calls when it does; the pages
// only use the functions exported here.
//
// An order:
// { id,                                   — "ORD-1001"
//   client, contactName, phone, email,    — the business and who to call
//   eventName, eventDate, location,       — eventDate is a "YYYY-MM-DD" key
//   items: [{ name, quantity, unitPrice }],
//   paymentTerms,                         — a key of `paymentTerms` below
//   advanceAmount,                        — only for 'advance'
//   payments: [{ id, amount, date, method, note }],
//   status,                               — one of `orderStatuses`
//   notes, createdAt }

const ordersStorageKey = 'gatherly.orders'

// When the business pays for an order.
export const paymentTerms = {
  beforeDelivery: { label: 'Pay before', description: 'The full amount is paid before the order is delivered.' },
  afterDelivery: { label: 'Pay after', description: 'The full amount is paid after the order is delivered.' },
  advance: { label: 'Advance', description: 'An advance is paid first; the rest is paid later.' },
}
export const paymentTermIds = Object.keys(paymentTerms)

export const orderStatuses = ['Pending', 'Confirmed', 'Delivered', 'Cancelled']
export const paymentMethods = ['Cash', 'Mobile money', 'Bank transfer', 'Card']

export function formatMoney(amount) {
  return `${Math.round(amount).toLocaleString('en-US')} RWF`
}

// ---- Amounts ------------------------------------------------------------------

export function orderTotal(order) {
  return order.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
}

export function amountPaid(order) {
  return order.payments.reduce((sum, payment) => sum + payment.amount, 0)
}

export function orderBalance(order) {
  return Math.max(0, orderTotal(order) - amountPaid(order))
}

// The advance still to be paid before the order goes ahead.
export function advanceDue(order) {
  if (order.paymentTerms !== 'advance') return 0
  return Math.max(0, Math.min(order.advanceAmount, orderTotal(order)) - amountPaid(order))
}

export function paymentStatus(order) {
  const paid = amountPaid(order)
  if (paid >= orderTotal(order) && paid > 0) return 'Paid'
  return paid > 0 ? 'Partly paid' : 'Unpaid'
}

export const paymentStatusTones = { Paid: 'success', 'Partly paid': 'warning', Unpaid: 'danger' }
export const orderStatusTones = { Pending: 'warning', Confirmed: 'neutral', Delivered: 'success', Cancelled: 'danger' }

// What the business has to pay now, by the order's terms:
// pay before → everything before delivery; advance → the advance first, the
// rest once delivered; pay after → everything once delivered.
export function amountDueNow(order) {
  if (order.status === 'Cancelled') return 0
  const balance = orderBalance(order)
  if (order.status === 'Delivered') return balance
  if (order.paymentTerms === 'beforeDelivery') return balance
  if (order.paymentTerms === 'advance') return advanceDue(order)
  return 0
}

// One short line saying where the payment stands, for lists and the detail view.
export function paymentNote(order, today = localDateKey(new Date())) {
  if (order.status === 'Cancelled') {
    const paid = amountPaid(order)
    return paid > 0 ? { tone: 'warning', text: `Cancelled · ${formatMoney(paid)} was paid` } : { tone: 'neutral', text: 'Cancelled' }
  }
  const balance = orderBalance(order)
  if (balance === 0) return { tone: 'success', text: 'Fully paid' }

  const late = order.eventDate < today
  if (order.status === 'Delivered') return { tone: 'danger', text: `${formatMoney(balance)} due now` }
  if (order.paymentTerms === 'beforeDelivery') return { tone: late ? 'danger' : 'warning', text: `${formatMoney(balance)} due before delivery` }
  if (order.paymentTerms === 'advance') {
    const advance = advanceDue(order)
    if (advance > 0) return { tone: late ? 'danger' : 'warning', text: `Advance of ${formatMoney(advance)} due` }
    return { tone: 'neutral', text: `Advance paid · ${formatMoney(balance)} after delivery` }
  }
  return { tone: 'neutral', text: `${formatMoney(balance)} due after delivery` }
}

// Why an order cannot be marked delivered yet, or '' when it can.
export function deliveryBlockReason(order) {
  if (order.status === 'Cancelled') return 'This order was cancelled.'
  if (order.status === 'Delivered') return 'This order is already delivered.'
  if (order.paymentTerms === 'beforeDelivery' && orderBalance(order) > 0) {
    return `This order is paid before delivery: ${formatMoney(orderBalance(order))} is still to be paid.`
  }
  if (order.paymentTerms === 'advance' && advanceDue(order) > 0) {
    return `The advance is not fully paid: ${formatMoney(advanceDue(order))} is still to be paid.`
  }
  return ''
}

// ---- Checking what the admin typed ----------------------------------------------

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[\d\s()-]{7,20}$/

// Returns { field: message } for every problem; an empty object means the order can be saved.
export function validateOrder(draft) {
  const errors = {}
  if (!draft.client.trim()) errors.client = 'Enter the business name.'
  if (!draft.contactName.trim()) errors.contactName = 'Enter the contact person.'
  if (!draft.phone.trim()) errors.phone = 'Enter a phone number.'
  else if (!phonePattern.test(draft.phone.trim())) errors.phone = 'Enter a valid phone number, for example +250 788 123 456.'
  if (draft.email.trim() && !emailPattern.test(draft.email.trim())) errors.email = 'Enter a valid email address.'
  if (!draft.eventName.trim()) errors.eventName = 'Enter the event or order name.'
  if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.eventDate)) errors.eventDate = 'Choose the delivery date.'

  const items = draft.items.filter((item) => item.name.trim() || item.quantity !== '' || item.unitPrice !== '')
  if (!items.length) errors.items = 'Add at least one item.'
  else if (items.some((item) => !item.name.trim() || !(Number(item.quantity) >= 1) || !Number.isInteger(Number(item.quantity)) || !(Number(item.unitPrice) >= 0))) {
    errors.items = 'Each item needs a name, a whole quantity of at least 1 and a price.'
  }

  const total = items.reduce((sum, item) => sum + Number(item.quantity) * Number(item.unitPrice), 0)
  if (!errors.items && total <= 0) errors.items = 'The order total must be more than 0.'

  if (!paymentTermIds.includes(draft.paymentTerms)) errors.paymentTerms = 'Choose when the business pays.'
  if (draft.paymentTerms === 'advance' && !errors.items) {
    const advance = Number(draft.advanceAmount)
    if (!(advance > 0)) errors.advanceAmount = 'Enter the advance amount.'
    else if (advance >= total) errors.advanceAmount = `The advance must be less than the total (${formatMoney(total)}). Choose “Pay before” to collect everything first.`
  }

  if (draft.initialPayment !== '' && draft.initialPayment !== undefined && !errors.items) {
    const initial = Number(draft.initialPayment)
    if (!(initial >= 0)) errors.initialPayment = 'Enter a valid amount.'
    else if (initial > total) errors.initialPayment = `This is more than the order total (${formatMoney(total)}).`
  }
  return errors
}

// Returns an error message, or '' when the payment can be recorded.
export function validatePayment(order, amount) {
  const value = Number(amount)
  if (order.status === 'Cancelled') return 'Payments cannot be added to a cancelled order.'
  if (!(value > 0)) return 'Enter an amount greater than 0.'
  if (value > orderBalance(order)) return `This is more than the balance of ${formatMoney(orderBalance(order))}.`
  return ''
}

// ---- Saving -------------------------------------------------------------------

function isOrderList(value) {
  return Array.isArray(value) && value.every((order) => order
    && typeof order.id === 'string'
    && typeof order.client === 'string'
    && typeof order.eventDate === 'string'
    && Array.isArray(order.items)
    && Array.isArray(order.payments)
    && paymentTermIds.includes(order.paymentTerms)
    && orderStatuses.includes(order.status))
}

export function getOrders() {
  return readStoredJson(ordersStorageKey, isOrderList) ?? createSampleOrders()
}

export function saveOrders(orders) {
  localStorage.setItem(ordersStorageKey, JSON.stringify(orders))
}

export function nextOrderId(orders) {
  const highest = orders.reduce((max, order) => Math.max(max, Number(/^ORD-(\d+)$/.exec(order.id)?.[1] ?? 0)), 1000)
  return `ORD-${highest + 1}`
}

function paymentId() {
  return `PAY-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

// Builds and saves a new order from the form. Returns the new list.
export function createOrder(draft, now = new Date()) {
  const orders = getOrders()
  const items = draft.items
    .filter((item) => item.name.trim())
    .map((item) => ({ name: item.name.trim(), quantity: Number(item.quantity), unitPrice: Number(item.unitPrice) }))
  const initial = Number(draft.initialPayment) || 0
  const order = {
    id: nextOrderId(orders),
    client: draft.client.trim(),
    contactName: draft.contactName.trim(),
    phone: draft.phone.trim(),
    email: draft.email.trim(),
    eventName: draft.eventName.trim(),
    eventDate: draft.eventDate,
    location: draft.location.trim(),
    items,
    paymentTerms: draft.paymentTerms,
    advanceAmount: draft.paymentTerms === 'advance' ? Number(draft.advanceAmount) : 0,
    payments: initial > 0
      ? [{ id: paymentId(), amount: initial, date: localDateKey(now), method: draft.initialMethod || 'Cash', note: 'Paid when the order was placed' }]
      : [],
    status: 'Pending',
    notes: draft.notes.trim(),
    createdAt: now.toISOString(),
  }
  const updated = [order, ...orders]
  saveOrders(updated)
  return updated
}

export function recordPayment(orderId, { amount, method, note = '', date }, now = new Date()) {
  const orders = getOrders().map((order) => (order.id === orderId
    ? { ...order, payments: [...order.payments, { id: paymentId(), amount: Number(amount), date: date || localDateKey(now), method, note: note.trim() }] }
    : order))
  saveOrders(orders)
  return orders
}

export function setOrderStatus(orderId, status) {
  const orders = getOrders().map((order) => (order.id === orderId ? { ...order, status } : order))
  saveOrders(orders)
  return orders
}

// ---- Demo data ----------------------------------------------------------------

export function createSampleOrders(today = localDateKey(new Date())) {
  const created = `${addDays(today, -12)}T09:00:00.000Z`
  const order = (fields) => ({ email: '', location: '', notes: '', advanceAmount: 0, payments: [], createdAt: created, ...fields })
  const pay = (id, amount, daysAgo, method) => ({ id, amount, date: addDays(today, -daysAgo), method, note: '' })
  return [
    order({ id: 'ORD-1006', client: 'Inzozi Tech Ltd', contactName: 'Diane Uwimana', phone: '+250 788 410 233', email: 'events@inzozitech.example', eventName: 'Quarterly staff lunch', eventDate: addDays(today, 4), location: 'Kacyiru office', items: [{ name: 'Lunch buffet', quantity: 80, unitPrice: 6500 }, { name: 'Soft drinks', quantity: 80, unitPrice: 800 }], paymentTerms: 'advance', advanceAmount: 250000, payments: [pay('PAY-s1', 250000, 3, 'Bank transfer')], status: 'Confirmed' }),
    order({ id: 'ORD-1005', client: 'Hope Foundation', contactName: 'Samuel Rukundo', phone: '+250 783 220 918', eventName: 'Donor breakfast', eventDate: addDays(today, 2), location: 'Kigali Convention Centre', items: [{ name: 'Breakfast package', quantity: 120, unitPrice: 4000 }], paymentTerms: 'beforeDelivery', status: 'Pending' }),
    order({ id: 'ORD-1004', client: 'Umurage Bank', contactName: 'Claudine Mukeshimana', phone: '+250 722 655 104', email: 'admin@umurage.example', eventName: 'Board meeting catering', eventDate: addDays(today, 7), location: 'Head office, 5th floor', items: [{ name: 'Executive lunch', quantity: 15, unitPrice: 12000 }, { name: 'Coffee break', quantity: 30, unitPrice: 2500 }], paymentTerms: 'afterDelivery', status: 'Confirmed' }),
    order({ id: 'ORD-1003', client: 'Green Hills Academy', contactName: 'Patrick Habineza', phone: '+250 789 300 471', eventName: 'Sports day meals', eventDate: addDays(today, -2), location: 'School grounds', items: [{ name: 'Packed lunch', quantity: 200, unitPrice: 3000 }], paymentTerms: 'afterDelivery', payments: [pay('PAY-s2', 300000, 1, 'Mobile money')], status: 'Delivered' }),
    order({ id: 'ORD-1002', client: 'Kivu Logistics', contactName: 'Alice Ingabire', phone: '+250 788 117 562', eventName: 'Team dinner', eventDate: addDays(today, -6), location: 'Kimihurura', items: [{ name: 'Dinner menu', quantity: 40, unitPrice: 9000 }], paymentTerms: 'beforeDelivery', payments: [pay('PAY-s3', 360000, 9, 'Bank transfer')], status: 'Delivered' }),
    order({ id: 'ORD-1001', client: 'Rwanda Youth Forum', contactName: 'Eric Niyonsenga', phone: '+250 785 990 340', eventName: 'Workshop snacks', eventDate: addDays(today, -10), items: [{ name: 'Snack box', quantity: 60, unitPrice: 2000 }], paymentTerms: 'advance', advanceAmount: 50000, payments: [pay('PAY-s4', 50000, 14, 'Cash')], status: 'Cancelled' }),
  ]
}
