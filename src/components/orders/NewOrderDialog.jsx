import { useState } from 'react'
import Icon from '../common/Icon'
import OrderDialog from './OrderDialog'
import { localDateKey } from '../../services/mealAccess'
import { formatMoney, paymentMethods, paymentTerms, validateOrder } from '../../services/orders'

const inputClassName = 'mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-[13px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10'
const labelClassName = 'block text-xs font-medium text-primary'
const emptyItem = () => ({ name: '', quantity: '', unitPrice: '' })

function FieldError({ text }) {
  return text ? <span className="mt-1 block text-xs font-normal text-danger">{text}</span> : null
}

// The form for a new business order: who ordered, what, when, and how they pay.
function NewOrderDialog({ onClose, onCreate }) {
  const [draft, setDraft] = useState({
    client: '', contactName: '', phone: '', email: '', eventName: '', eventDate: '', location: '', notes: '',
    items: [emptyItem()], paymentTerms: 'advance', advanceAmount: '', initialPayment: '', initialMethod: 'Mobile money',
  })
  // Errors show once the admin tries to save, then update as they type.
  const [triedToSave, setTriedToSave] = useState(false)
  const [saveError, setSaveError] = useState('')

  const errors = triedToSave ? validateOrder(draft) : {}
  const total = draft.items.reduce((sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0), 0)
  const set = (field) => (event) => setDraft((current) => ({ ...current, [field]: event.target.value }))
  const setItem = (index, field, value) => setDraft((current) => ({
    ...current,
    items: current.items.map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item)),
  }))

  function setAdvancePercent(percent) {
    setDraft((current) => ({ ...current, advanceAmount: String(Math.round((total * percent) / 100)) }))
  }

  function submit(event) {
    event.preventDefault()
    setTriedToSave(true)
    if (Object.keys(validateOrder(draft)).length) return
    try {
      onCreate(draft)
    } catch (error) {
      console.error('Unable to save the order.', error)
      setSaveError('The order could not be saved in this browser. Check available storage and try again.')
    }
  }

  return (
    <OrderDialog onClose={onClose} subtitle="Record an order placed by a business client." title="New order" titleId="new-order-title" wide>
      <form noValidate onSubmit={submit}>
        <div className="max-h-[calc(100vh-200px)] space-y-6 overflow-y-auto px-5 py-5">
          <fieldset className="border-0 p-0">
            <legend className="mb-3 text-xs font-bold tracking-[1.2px] text-forest">CLIENT</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={labelClassName}>Business name<input autoFocus className={inputClassName} onChange={set('client')} placeholder="e.g. Inzozi Tech Ltd" value={draft.client} /><FieldError text={errors.client} /></label>
              <label className={labelClassName}>Contact person<input className={inputClassName} onChange={set('contactName')} value={draft.contactName} /><FieldError text={errors.contactName} /></label>
              <label className={labelClassName}>Phone<input className={inputClassName} onChange={set('phone')} placeholder="+250 788 123 456" type="tel" value={draft.phone} /><FieldError text={errors.phone} /></label>
              <label className={labelClassName}>Email <span className="font-normal text-muted">(optional)</span><input className={inputClassName} onChange={set('email')} type="email" value={draft.email} /><FieldError text={errors.email} /></label>
            </div>
          </fieldset>

          <fieldset className="border-0 p-0">
            <legend className="mb-3 text-xs font-bold tracking-[1.2px] text-forest">ORDER</legend>
            <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
              <label className={labelClassName}>Event or order name<input className={inputClassName} onChange={set('eventName')} placeholder="e.g. Staff lunch" value={draft.eventName} /><FieldError text={errors.eventName} /></label>
              <label className={labelClassName}>Delivery date<input className={inputClassName} min={localDateKey(new Date())} onChange={set('eventDate')} type="date" value={draft.eventDate} /><FieldError text={errors.eventDate} /></label>
              <label className={`${labelClassName} sm:col-span-2`}>Delivery place <span className="font-normal text-muted">(optional)</span><input className={inputClassName} onChange={set('location')} value={draft.location} /></label>
            </div>

            <div className="mt-4 rounded-md border border-border">
              <div className="hidden grid-cols-[1fr_90px_130px_120px_36px] gap-2 border-b border-border bg-background px-3 py-2 text-xs font-medium text-muted sm:grid">
                <span>Item</span><span>Quantity</span><span>Unit price (RWF)</span><span className="text-right">Amount</span><span />
              </div>
              {draft.items.map((item, index) => (
                <div className="grid grid-cols-2 gap-2 border-b border-border px-3 py-2.5 last:border-b-0 sm:grid-cols-[1fr_90px_130px_120px_36px] sm:items-center" key={index}>
                  <input aria-label={`Item ${index + 1} name`} className={`${inputClassName} col-span-2 mt-0 sm:col-span-1`} onChange={(event) => setItem(index, 'name', event.target.value)} placeholder="e.g. Lunch buffet" value={item.name} />
                  <input aria-label={`Item ${index + 1} quantity`} className={`${inputClassName} mt-0`} min="1" onChange={(event) => setItem(index, 'quantity', event.target.value)} placeholder="Qty" step="1" type="number" value={item.quantity} />
                  <input aria-label={`Item ${index + 1} unit price`} className={`${inputClassName} mt-0`} min="0" onChange={(event) => setItem(index, 'unitPrice', event.target.value)} placeholder="Price" step="1" type="number" value={item.unitPrice} />
                  <span className="text-xs font-semibold tabular-nums text-ink sm:text-right">{formatMoney((Number(item.quantity) || 0) * (Number(item.unitPrice) || 0))}</span>
                  <button aria-label={`Remove item ${index + 1}`} className="justify-self-end rounded px-2 py-1 text-muted hover:bg-danger-soft hover:text-danger disabled:invisible" disabled={draft.items.length === 1} onClick={() => setDraft((current) => ({ ...current, items: current.items.filter((_, itemIndex) => itemIndex !== index) }))} type="button">×</button>
                </div>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-background px-3 py-2.5">
                <button className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-forest hover:bg-white" onClick={() => setDraft((current) => ({ ...current, items: [...current.items, emptyItem()] }))} type="button"><Icon name="plus" size={14} />Add item</button>
                <span className="text-[13px] text-muted">Total <strong className="ml-1 font-semibold tabular-nums text-ink">{formatMoney(total)}</strong></span>
              </div>
            </div>
            <FieldError text={errors.items} />
          </fieldset>

          <fieldset className="border-0 p-0">
            <legend className="mb-3 text-xs font-bold tracking-[1.2px] text-forest">PAYMENT</legend>
            <div className="grid gap-2 sm:grid-cols-3" role="radiogroup">
              {Object.entries(paymentTerms).map(([id, term]) => (
                <label className={`cursor-pointer rounded-md border p-3 transition ${draft.paymentTerms === id ? 'border-forest bg-background' : 'border-border hover:bg-background'}`} key={id}>
                  <span className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                    <input checked={draft.paymentTerms === id} className="accent-forest" name="paymentTerms" onChange={set('paymentTerms')} type="radio" value={id} />{term.label}
                  </span>
                  <span className="mt-1 block text-xs leading-[1.5] text-muted">{term.description}</span>
                </label>
              ))}
            </div>
            <FieldError text={errors.paymentTerms} />

            {draft.paymentTerms === 'advance' && (
              <div className="mt-3">
                <label className={labelClassName}>Advance amount (RWF)<input className={inputClassName} min="1" onChange={set('advanceAmount')} step="1" type="number" value={draft.advanceAmount} /></label>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-muted">Quick:</span>
                  {[30, 50, 70].map((percent) => (
                    <button className="rounded-full border border-border px-2.5 py-1 text-xs font-medium text-forest hover:bg-background disabled:opacity-50" disabled={!total} key={percent} onClick={() => setAdvancePercent(percent)} type="button">{percent}%</button>
                  ))}
                  {Number(draft.advanceAmount) > 0 && total > 0 && <span className="text-xs text-muted">· {formatMoney(Math.max(0, total - Number(draft.advanceAmount)))} left after the advance</span>}
                </div>
                <FieldError text={errors.advanceAmount} />
              </div>
            )}

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className={labelClassName}>Amount received now <span className="font-normal text-muted">(optional)</span><input className={inputClassName} min="0" onChange={set('initialPayment')} placeholder="0" step="1" type="number" value={draft.initialPayment} /><FieldError text={errors.initialPayment} /></label>
              <label className={labelClassName}>Paid by<select className={inputClassName} onChange={set('initialMethod')} value={draft.initialMethod}>{paymentMethods.map((method) => <option key={method}>{method}</option>)}</select></label>
            </div>
          </fieldset>

          <label className={labelClassName}>Notes <span className="font-normal text-muted">(optional)</span><textarea className={`${inputClassName} h-20 py-2`} onChange={set('notes')} placeholder="Dietary needs, delivery time…" value={draft.notes} /></label>
        </div>

        {saveError && <p className="m-0 px-5 pb-2 text-xs text-danger" role="alert">{saveError}</p>}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4">
          <span className="text-xs text-muted">Order total <strong className="text-[14px] font-semibold text-ink">{formatMoney(total)}</strong></span>
          <div className="flex gap-2">
            <button className="rounded-md border border-border px-3 py-2 text-xs font-medium text-primary hover:bg-background" onClick={onClose} type="button">Cancel</button>
            <button className="rounded-md bg-forest px-3.5 py-2 text-xs font-semibold text-white hover:bg-forest-dark" type="submit">Save order</button>
          </div>
        </div>
      </form>
    </OrderDialog>
  )
}

export default NewOrderDialog
