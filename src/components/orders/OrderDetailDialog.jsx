import { useState } from 'react'
import StatusBadge from '../common/StatusBadge'
import OrderDialog from './OrderDialog'
import { formatDate, localDateKey } from '../../services/mealAccess'
import {
  advanceDue, amountDueNow, amountPaid, deliveryBlockReason, formatMoney, orderBalance, orderStatusTones, orderTotal,
  paymentMethods, paymentNote, paymentStatus, paymentStatusTones, paymentTerms, validatePayment,
} from '../../services/orders'

const inputClassName = 'mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10'
const toneText = { success: 'text-success', warning: 'text-warning', danger: 'text-danger', neutral: 'text-muted' }

function Row({ label, children }) {
  return <div className="flex justify-between gap-3 py-1.5 text-xs"><span className="text-muted">{label}</span><span className="text-right font-medium text-ink">{children}</span></div>
}

// One order: what was ordered, the money in and still due, and the actions
// that move it forward (record a payment, confirm, deliver, cancel).
function OrderDetailDialog({ order, onClose, onRecordPayment, onChangeStatus }) {
  const [payment, setPayment] = useState({ amount: '', method: 'Mobile money', note: '', date: localDateKey(new Date()) })
  const [paymentError, setPaymentError] = useState('')
  const [actionError, setActionError] = useState('')
  const [confirmCancel, setConfirmCancel] = useState(false)

  const total = orderTotal(order)
  const paid = amountPaid(order)
  const balance = orderBalance(order)
  const dueNow = amountDueNow(order)
  const note = paymentNote(order)
  const blockReason = deliveryBlockReason(order)
  const percent = total ? Math.min(100, Math.round((paid / total) * 100)) : 0
  const advancePercent = total && order.paymentTerms === 'advance' ? Math.min(100, (order.advanceAmount / total) * 100) : 0
  const isOpen = order.status !== 'Cancelled'

  function submitPayment(event) {
    event.preventDefault()
    const error = validatePayment(order, payment.amount)
    setPaymentError(error)
    if (error) return
    try {
      onRecordPayment(order.id, payment)
      setPayment((current) => ({ ...current, amount: '', note: '' }))
    } catch (saveError) {
      console.error('Unable to save the payment.', saveError)
      setPaymentError('The payment could not be saved in this browser. Please try again.')
    }
  }

  function changeStatus(status) {
    try {
      onChangeStatus(order.id, status)
      setActionError('')
      setConfirmCancel(false)
    } catch (error) {
      console.error('Unable to change the order status.', error)
      setActionError('The order could not be updated in this browser. Please try again.')
    }
  }

  return (
    <OrderDialog onClose={onClose} subtitle={`${order.id} · ${order.eventName}`} title={order.client} titleId="order-detail-title" wide>
      <div className="max-h-[calc(100vh-140px)] overflow-y-auto">
        <div className="flex flex-wrap items-center gap-2 border-b border-border px-5 py-3">
          <StatusBadge label={order.status} tone={orderStatusTones[order.status]} />
          <StatusBadge label={paymentStatus(order)} tone={paymentStatusTones[paymentStatus(order)]} />
          <span className="rounded-full bg-background px-2 py-1 text-xs font-medium text-primary">{paymentTerms[order.paymentTerms].label}</span>
          <span className={`ml-auto text-xs font-semibold ${toneText[note.tone]}`}>{note.text}</span>
        </div>

        <div className="grid gap-5 px-5 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section>
            <h3 className="m-0 text-xs font-bold tracking-[1.2px] text-forest">CLIENT & DELIVERY</h3>
            <div className="mt-2 divide-y divide-border">
              <Row label="Contact">{order.contactName}</Row>
              <Row label="Phone"><a className="text-forest no-underline" href={`tel:${order.phone.replace(/\s/g, '')}`}>{order.phone}</a></Row>
              {order.email && <Row label="Email"><a className="text-forest no-underline" href={`mailto:${order.email}`}>{order.email}</a></Row>}
              <Row label="Delivery date">{formatDate(order.eventDate, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</Row>
              {order.location && <Row label="Place">{order.location}</Row>}
            </div>
            {order.notes && <p className="mb-0 mt-3 rounded-md bg-background px-3 py-2 text-xs leading-[1.6] text-muted">{order.notes}</p>}

            <h3 className="mb-0 mt-5 text-xs font-bold tracking-[1.2px] text-forest">ITEMS</h3>
            <table className="mt-2 w-full border-collapse text-xs">
              <tbody>
                {order.items.map((item, index) => (
                  <tr className="border-b border-border" key={index}>
                    <td className="py-2 text-ink">{item.name}<span className="block text-muted">{item.quantity} × {formatMoney(item.unitPrice)}</span></td>
                    <td className="py-2 text-right font-medium tabular-nums">{formatMoney(item.quantity * item.unitPrice)}</td>
                  </tr>
                ))}
                <tr><td className="pt-2.5 font-semibold">Total</td><td className="pt-2.5 text-right text-[14px] font-semibold tabular-nums">{formatMoney(total)}</td></tr>
              </tbody>
            </table>
          </section>

          <section>
            <h3 className="m-0 text-xs font-bold tracking-[1.2px] text-forest">PAYMENT</h3>
            <div className="mt-3 rounded-md border border-border p-3.5">
              <div className="flex items-end justify-between gap-2">
                <div><span className="block text-xs text-muted">Paid</span><strong className="text-[18px] font-semibold tabular-nums">{formatMoney(paid)}</strong></div>
                <div className="text-right"><span className="block text-xs text-muted">Balance</span><strong className={`text-[18px] font-semibold tabular-nums ${balance > 0 ? 'text-danger' : 'text-success'}`}>{formatMoney(balance)}</strong></div>
              </div>
              <div aria-label={`${percent}% paid`} className="relative mt-3 h-2 overflow-hidden rounded-full bg-background">
                <div className="h-full rounded-full bg-forest" style={{ width: `${percent}%` }} />
                {advancePercent > 0 && <span aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-accent-dark" style={{ left: `${advancePercent}%` }} />}
              </div>
              <div className="mt-2 divide-y divide-border">
                {order.paymentTerms === 'advance' && <Row label="Advance agreed">{formatMoney(order.advanceAmount)}{advanceDue(order) > 0 ? <span className="block text-xs font-normal text-warning">{formatMoney(advanceDue(order))} still to pay</span> : <span className="block text-xs font-normal text-success">Paid</span>}</Row>}
                <Row label="Due now"><span className={dueNow > 0 ? 'text-danger' : ''}>{formatMoney(dueNow)}</span></Row>
              </div>
            </div>

            {isOpen && balance > 0 && (
              <form className="mt-3 rounded-md bg-background p-3.5" noValidate onSubmit={submitPayment}>
                <span className="text-xs font-semibold text-ink">Record a payment</span>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <label className="text-xs text-muted">Amount (RWF)<input className={inputClassName} max={balance} min="1" onChange={(event) => setPayment((current) => ({ ...current, amount: event.target.value }))} step="1" type="number" value={payment.amount} /></label>
                  <label className="text-xs text-muted">Paid by<select className={inputClassName} onChange={(event) => setPayment((current) => ({ ...current, method: event.target.value }))} value={payment.method}>{paymentMethods.map((method) => <option key={method}>{method}</option>)}</select></label>
                  <label className="text-xs text-muted">Date<input className={inputClassName} max={localDateKey(new Date())} onChange={(event) => setPayment((current) => ({ ...current, date: event.target.value }))} type="date" value={payment.date} /></label>
                  <label className="text-xs text-muted">Reference <span className="opacity-70">(optional)</span><input className={inputClassName} onChange={(event) => setPayment((current) => ({ ...current, note: event.target.value }))} placeholder="Receipt no." value={payment.note} /></label>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {dueNow > 0 && dueNow !== balance && <button className="rounded-full border border-border bg-white px-2.5 py-1 text-xs font-medium text-forest hover:bg-background" onClick={() => setPayment((current) => ({ ...current, amount: String(dueNow) }))} type="button">Due now · {formatMoney(dueNow)}</button>}
                  <button className="rounded-full border border-border bg-white px-2.5 py-1 text-xs font-medium text-forest hover:bg-background" onClick={() => setPayment((current) => ({ ...current, amount: String(balance) }))} type="button">Full balance · {formatMoney(balance)}</button>
                </div>
                {paymentError && <p className="mb-0 mt-2 text-xs text-danger" role="alert">{paymentError}</p>}
                <button className="mt-3 w-full rounded-md bg-forest px-3 py-2 text-xs font-semibold text-white hover:bg-forest-dark" type="submit">Save payment</button>
              </form>
            )}

            <h3 className="mb-0 mt-5 text-xs font-bold tracking-[1.2px] text-forest">PAYMENT HISTORY</h3>
            {order.payments.length ? (
              <ul className="m-0 mt-2 list-none divide-y divide-border p-0">
                {[...order.payments].reverse().map((item) => (
                  <li className="flex justify-between gap-3 py-2 text-xs" key={item.id}>
                    <span><span className="block font-medium text-ink">{item.method}</span><span className="text-muted">{formatDate(item.date)}{item.note ? ` · ${item.note}` : ''}</span></span>
                    <strong className="font-semibold tabular-nums text-success">+{formatMoney(item.amount)}</strong>
                  </li>
                ))}
              </ul>
            ) : <p className="mb-0 mt-2 text-xs text-muted">No payments yet.</p>}
          </section>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-border px-5 py-4">
          {order.status !== 'Delivered' && blockReason && <p className="mb-3 mt-0 rounded-md bg-warning-soft px-3 py-2 text-xs text-warning">{blockReason}</p>}
          {actionError && <p className="mb-3 mt-0 text-xs text-danger" role="alert">{actionError}</p>}
          {confirmCancel ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-danger">Cancel this order?{paid > 0 ? ` ${formatMoney(paid)} was already paid and may need a refund.` : ''}</span>
              <div className="flex gap-2">
                <button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary" onClick={() => setConfirmCancel(false)} type="button">Keep order</button>
                <button className="rounded-md bg-danger px-3 py-2 text-xs font-semibold text-white" onClick={() => changeStatus('Cancelled')} type="button">Cancel order</button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap justify-end gap-2">
              {order.status !== 'Delivered' && <button className="mr-auto rounded-md px-3 py-2 text-xs font-medium text-danger hover:bg-danger-soft" onClick={() => setConfirmCancel(true)} type="button">Cancel order</button>}
              {order.status === 'Pending' && <button className="rounded-md border border-border px-3 py-2 text-xs font-semibold text-forest hover:bg-background" onClick={() => changeStatus('Confirmed')} type="button">Confirm order</button>}
              {order.status === 'Delivered'
                ? <button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary hover:bg-background" onClick={() => changeStatus('Confirmed')} type="button">Undo delivered</button>
                : <button className="rounded-md bg-forest px-3 py-2 text-xs font-semibold text-white hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={Boolean(blockReason)} onClick={() => changeStatus('Delivered')} title={blockReason || undefined} type="button">Mark delivered</button>}
            </div>
          )}
        </div>
      )}
    </OrderDialog>
  )
}

export default OrderDetailDialog
