import { beforeEach, describe, expect, it } from 'vitest'
import {
  advanceDue, amountDueNow, amountPaid, createOrder, deliveryBlockReason, getOrders, nextOrderId,
  orderBalance, orderTotal, paymentNote, paymentStatus, recordPayment, setOrderStatus, validateOrder, validatePayment,
} from '../orders'
import { installLocalStorage } from './localStorageStub'

const base = {
  id: 'ORD-1', client: 'Acme', eventDate: '2026-12-30', status: 'Confirmed',
  items: [{ name: 'Lunch', quantity: 10, unitPrice: 5000 }], payments: [], advanceAmount: 0,
}
const paid = (amount) => [{ id: 'p', amount, date: '2026-12-20', method: 'Cash', note: '' }]

describe('order amounts', () => {
  it('adds up the total, the payments and the balance', () => {
    const order = { ...base, paymentTerms: 'afterDelivery', payments: paid(20000) }
    expect(orderTotal(order)).toBe(50000)
    expect(amountPaid(order)).toBe(20000)
    expect(orderBalance(order)).toBe(30000)
    expect(paymentStatus(order)).toBe('Partly paid')
  })

  it('pay before: everything is due before delivery, and delivery waits for it', () => {
    const order = { ...base, paymentTerms: 'beforeDelivery', payments: paid(10000) }
    expect(amountDueNow(order)).toBe(40000)
    expect(deliveryBlockReason(order)).toMatch(/paid before delivery/)
    expect(deliveryBlockReason({ ...order, payments: paid(50000) })).toBe('')
  })

  it('advance: the advance is due first, the rest after delivery', () => {
    const order = { ...base, paymentTerms: 'advance', advanceAmount: 15000, payments: paid(5000) }
    expect(advanceDue(order)).toBe(10000)
    expect(amountDueNow(order)).toBe(10000)
    expect(deliveryBlockReason(order)).toMatch(/advance/)

    const advancePaid = { ...order, payments: paid(15000) }
    expect(amountDueNow(advancePaid)).toBe(0)
    expect(deliveryBlockReason(advancePaid)).toBe('')
    expect(amountDueNow({ ...advancePaid, status: 'Delivered' })).toBe(35000)
  })

  it('pay after: nothing is due until delivery', () => {
    const order = { ...base, paymentTerms: 'afterDelivery' }
    expect(amountDueNow(order)).toBe(0)
    expect(deliveryBlockReason(order)).toBe('')
    expect(amountDueNow({ ...order, status: 'Delivered' })).toBe(50000)
    expect(paymentNote({ ...order, status: 'Delivered' }).tone).toBe('danger')
  })

  it('a cancelled order owes nothing', () => {
    expect(amountDueNow({ ...base, paymentTerms: 'beforeDelivery', status: 'Cancelled' })).toBe(0)
  })
})

describe('validateOrder', () => {
  const draft = {
    client: 'Acme', contactName: 'Jo', phone: '+250 788 000 000', email: '', eventName: 'Lunch', eventDate: '2026-12-30',
    location: '', notes: '', items: [{ name: 'Lunch', quantity: '10', unitPrice: '5000' }], paymentTerms: 'advance', advanceAmount: '20000', initialPayment: '',
  }

  it('accepts a complete order', () => {
    expect(validateOrder(draft)).toEqual({})
  })

  it('needs an advance below the total', () => {
    expect(validateOrder({ ...draft, advanceAmount: '' }).advanceAmount).toBeTruthy()
    expect(validateOrder({ ...draft, advanceAmount: '50000' }).advanceAmount).toBeTruthy()
  })

  it('needs at least one priced item', () => {
    expect(validateOrder({ ...draft, items: [{ name: '', quantity: '', unitPrice: '' }] }).items).toBeTruthy()
    expect(validateOrder({ ...draft, items: [{ name: 'Lunch', quantity: '0', unitPrice: '5000' }] }).items).toBeTruthy()
  })

  it('refuses a first payment above the total', () => {
    expect(validateOrder({ ...draft, initialPayment: '60000' }).initialPayment).toBeTruthy()
  })
})

describe('validatePayment', () => {
  it('refuses zero, overpayment and cancelled orders', () => {
    const order = { ...base, paymentTerms: 'afterDelivery', payments: paid(45000) }
    expect(validatePayment(order, '0')).toBeTruthy()
    expect(validatePayment(order, '6000')).toMatch(/balance/)
    expect(validatePayment(order, '5000')).toBe('')
    expect(validatePayment({ ...order, status: 'Cancelled' }, '5000')).toBeTruthy()
  })
})

describe('order storage', () => {
  beforeEach(() => installLocalStorage())

  it('creates an order with its first payment, then records more and changes status', () => {
    const before = getOrders().length
    const orders = createOrder({
      client: ' Acme ', contactName: 'Jo', phone: '+250 788 000 000', email: '', eventName: 'Lunch', eventDate: '2026-12-30',
      location: '', notes: '', items: [{ name: 'Lunch', quantity: '10', unitPrice: '5000' }, { name: '', quantity: '', unitPrice: '' }],
      paymentTerms: 'advance', advanceAmount: '20000', initialPayment: '20000', initialMethod: 'Mobile money',
    }, new Date(2026, 11, 22))
    const order = orders[0]
    expect(orders.length).toBe(before + 1)
    expect(order.client).toBe('Acme')
    expect(order.items).toHaveLength(1)
    expect(amountPaid(order)).toBe(20000)
    expect(order.status).toBe('Pending')

    recordPayment(order.id, { amount: '30000', method: 'Cash' })
    setOrderStatus(order.id, 'Delivered')
    const saved = getOrders().find((item) => item.id === order.id)
    expect(paymentStatus(saved)).toBe('Paid')
    expect(saved.status).toBe('Delivered')
  })

  it('numbers new orders after the highest one', () => {
    expect(nextOrderId([{ id: 'ORD-1009' }, { id: 'ORD-1002' }])).toBe('ORD-1010')
  })
})
