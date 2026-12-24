import { useMemo, useState } from 'react'
import AdminLayout from '../src/components/layout/AdminLayout'
import Icon from '../src/components/common/Icon'
import Pagination from '../src/components/common/Pagination'
import StatCard from '../src/components/common/StatCard'
import StatusBadge from '../src/components/common/StatusBadge'
import NewOrderDialog from '../src/components/orders/NewOrderDialog'
import OrderDetailDialog from '../src/components/orders/OrderDetailDialog'
import usePagination from '../src/hooks/usePagination'
import { formatDate, localDateKey } from '../src/services/mealAccess'
import {
  advanceDue, amountDueNow, amountPaid, createOrder, formatMoney, getOrders, orderBalance, orderStatuses, orderStatusTones,
  orderTotal, paymentNote, paymentStatus, paymentStatusTones, paymentTerms, recordPayment, setOrderStatus,
} from '../src/services/orders'

const toneText = { success: 'text-success', warning: 'text-warning', danger: 'text-danger', neutral: 'text-muted' }
const paymentFilters = ['All payments', 'Due now', 'Unpaid', 'Partly paid', 'Paid']
const isOpenOrder = (order) => order.status === 'Pending' || order.status === 'Confirmed'

// Upcoming open orders first (soonest at the top), then delivered and
// cancelled ones, newest first.
function sortOrders(orders) {
  return [...orders].sort((a, b) => {
    if (isOpenOrder(a) !== isOpenOrder(b)) return isOpenOrder(a) ? -1 : 1
    return isOpenOrder(a) ? a.eventDate.localeCompare(b.eventDate) : b.eventDate.localeCompare(a.eventDate)
  })
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="relative flex h-9 items-center rounded-md border border-border">
      <span className="sr-only">{label}</span>
      <select className="h-full appearance-none bg-transparent pl-3 pr-8 text-xs text-muted outline-none" onChange={(event) => onChange(event.target.value)} value={value}>
        {options.map((option) => <option key={option.value ?? option} value={option.value ?? option}>{option.label ?? option}</option>)}
      </select>
      <span className="pointer-events-none absolute right-2.5 text-muted"><Icon name="down" size={13} /></span>
    </label>
  )
}

// Catering orders from business clients: what they ordered, when it is
// delivered, and whether they pay before, after, or with an advance.
function OrdersDashboard() {
  const [orders, setOrders] = useState(getOrders)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All orders')
  const [paymentFilter, setPaymentFilter] = useState('All payments')
  const [termsFilter, setTermsFilter] = useState('all')
  const [isCreating, setIsCreating] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [feedback, setFeedback] = useState('')
  const [today] = useState(() => localDateKey(new Date()))

  const liveOrders = orders.filter((order) => order.status !== 'Cancelled')
  const totalValue = liveOrders.reduce((sum, order) => sum + orderTotal(order), 0)
  const collected = orders.reduce((sum, order) => sum + amountPaid(order), 0)
  const outstanding = liveOrders.reduce((sum, order) => sum + orderBalance(order), 0)
  const dueNow = liveOrders.reduce((sum, order) => sum + amountDueNow(order), 0)
  const advancesWaiting = liveOrders.filter((order) => advanceDue(order) > 0).length
  const openOrders = orders.filter(isOpenOrder)
  const thisWeek = openOrders.filter((order) => order.eventDate >= today && order.eventDate <= localDateKey(new Date(Date.now() + 7 * 86_400_000))).length

  const filterKey = `${query}|${statusFilter}|${paymentFilter}|${termsFilter}`
  const filteredOrders = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return sortOrders(orders).filter((order) => {
      const matchesSearch = !searchTerm || [order.id, order.client, order.contactName, order.eventName, order.phone].some((value) => value.toLowerCase().includes(searchTerm))
      const matchesStatus = statusFilter === 'All orders' || (statusFilter === 'Open' ? isOpenOrder(order) : order.status === statusFilter)
      const matchesPayment = paymentFilter === 'All payments'
        || (paymentFilter === 'Due now' ? amountDueNow(order) > 0 : order.status !== 'Cancelled' && paymentStatus(order) === paymentFilter)
      const matchesTerms = termsFilter === 'all' || order.paymentTerms === termsFilter
      return matchesSearch && matchesStatus && matchesPayment && matchesTerms
    })
  }, [orders, query, statusFilter, paymentFilter, termsFilter])
  const pagination = usePagination(filteredOrders, 8, filterKey)
  const selectedOrder = orders.find((order) => order.id === selectedId) ?? null

  function handleCreate(draft) {
    const updated = createOrder(draft)
    setOrders(updated)
    setIsCreating(false)
    setFeedback(`Order ${updated[0].id} for ${updated[0].client} was saved.`)
    setSelectedId(updated[0].id)
  }

  function handleRecordPayment(orderId, payment) {
    setOrders(recordPayment(orderId, payment))
    setFeedback(`Payment of ${formatMoney(Number(payment.amount))} recorded for ${orderId}.`)
  }

  function handleChangeStatus(orderId, status) {
    setOrders(setOrderStatus(orderId, status))
    setFeedback(`${orderId} is now ${status.toLowerCase()}.`)
  }

  return (
    <AdminLayout title="Orders" note={{ title: 'PAYMENT TERMS', text: 'Pay before: collect everything before delivery. Advance: collect the deposit first. Pay after: collect once delivered.' }}>
      <main className="w-full px-5 pb-10 pt-7 md:px-8 md:pt-9 2xl:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-[1.5px] text-forest">BUSINESS CATERING</span>
            <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">Orders</h1>
            <p className="m-0 text-[12px] text-muted">Orders from business clients, their delivery dates and payments.</p>
          </div>
          <button className="inline-flex h-10 items-center gap-2 rounded-md bg-forest px-3.5 text-[13px] font-semibold text-white transition hover:bg-forest-dark" onClick={() => setIsCreating(true)} type="button"><Icon name="plus" size={15} />New order</button>
        </div>

        <section aria-label="Order statistics" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard detail={`${thisWeek} to deliver in the next 7 days`} icon="orders" label="Open orders" value={openOrders.length} />
          <StatCard detail={`${liveOrders.length} orders, cancelled ones left out`} icon="reports" label="Order value" value={formatMoney(totalValue)} />
          <StatCard detail={totalValue ? `${Math.round((collected / Math.max(totalValue, collected)) * 100)}% of the order value` : 'No payments yet'} icon="payment" iconClass="bg-success-soft text-success" label="Collected" value={formatMoney(collected)} />
          <StatCard detail={`${formatMoney(dueNow)} due now · ${advancesWaiting} advance${advancesWaiting === 1 ? '' : 's'} waiting`} icon="clock" iconClass="bg-danger-soft text-danger" label="Outstanding" value={formatMoney(outstanding)} />
        </section>

        <section className="mt-4 grid gap-3 md:grid-cols-3" aria-label="Orders by payment terms">
          {Object.entries(paymentTerms).map(([id, term]) => {
            const termOrders = liveOrders.filter((order) => order.paymentTerms === id)
            const termTotal = termOrders.reduce((sum, order) => sum + orderTotal(order), 0)
            const termPaid = termOrders.reduce((sum, order) => sum + amountPaid(order), 0)
            const percent = termTotal ? Math.round((termPaid / termTotal) * 100) : 0
            return (
              <button aria-pressed={termsFilter === id} className={`rounded-lg border bg-white p-4 text-left transition hover:border-forest ${termsFilter === id ? 'border-forest' : 'border-border'}`} key={id} onClick={() => setTermsFilter((current) => (current === id ? 'all' : id))} type="button">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">{term.label}</span>
                  <span className="text-xs text-muted">{termOrders.length} order{termOrders.length === 1 ? '' : 's'}</span>
                </div>
                <strong className="mt-2 block text-[18px] font-semibold tabular-nums">{formatMoney(termPaid)}<span className="text-[12px] font-medium text-muted"> / {formatMoney(termTotal)}</span></strong>
                <div aria-label={`${percent}% collected`} className="mt-2 h-1.5 overflow-hidden rounded-full bg-background"><div className="h-full rounded-full bg-forest" style={{ width: `${percent}%` }} /></div>
                <span className="mt-2 block text-xs text-muted">{term.description}</span>
              </button>
            )
          })}
        </section>

        <section className="mt-5 rounded-lg border border-border bg-white">
          <div className="border-b border-border px-4 py-4 md:px-5">
            <h2 className="m-0 text-[14px] font-semibold">All orders</h2>
            <p className="mb-0 mt-1 text-xs text-muted">Open an order to record a payment, confirm it or mark it delivered.</p>
          </div>
          {feedback && <p aria-live="polite" className="m-0 border-b border-border bg-background px-5 py-2.5 text-xs text-primary">{feedback}</p>}
          <div className="flex flex-wrap gap-2.5 px-4 py-3 md:px-5">
            <label className="flex h-9 min-w-[210px] flex-1 items-center gap-2 rounded-md border border-border px-3 text-muted sm:max-w-[360px]">
              <Icon name="search" size={15} />
              <input aria-label="Search orders" className="w-full border-0 bg-transparent text-xs text-ink outline-none placeholder:text-muted" onChange={(event) => setQuery(event.target.value)} placeholder="Search client, event, contact or order ID..." value={query} />
            </label>
            <Select label="Filter by order status" onChange={setStatusFilter} options={['All orders', 'Open', ...orderStatuses]} value={statusFilter} />
            <Select label="Filter by payment" onChange={setPaymentFilter} options={paymentFilters} value={paymentFilter} />
            <Select label="Filter by payment terms" onChange={setTermsFilter} options={[{ value: 'all', label: 'All payment terms' }, ...Object.entries(paymentTerms).map(([value, term]) => ({ value, label: term.label }))]} value={termsFilter} />
          </div>
          <div aria-label="Orders table" className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain" role="region" tabIndex={0}>
            <table className="w-full min-w-[1000px] border-collapse text-left">
              <thead><tr className="bg-background text-xs font-semibold text-muted">
                <th className="px-5 py-3 font-medium">ORDER</th><th className="px-4 py-3 font-medium">DELIVERY</th><th className="px-4 py-3 font-medium">TERMS</th><th className="px-4 py-3 font-medium">PAID</th><th className="px-4 py-3 font-medium">PAYMENT</th><th className="px-4 py-3 font-medium">STATUS</th><th className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
              </tr></thead>
              <tbody>
                {pagination.pageItems.map((order) => {
                  const total = orderTotal(order)
                  const paid = amountPaid(order)
                  const percent = total ? Math.min(100, Math.round((paid / total) * 100)) : 0
                  const note = paymentNote(order, today)
                  const isLate = isOpenOrder(order) && order.eventDate < today
                  return (
                    <tr className="cursor-pointer border-t border-border text-xs transition hover:bg-background" key={order.id} onClick={() => setSelectedId(order.id)}>
                      <td className="px-5 py-3.5"><strong className="block font-semibold text-ink">{order.client}</strong><small className="mt-1 block text-xs text-muted">{order.id} · {order.eventName}</small></td>
                      <td className="whitespace-nowrap px-4 py-3.5"><span className={isLate ? 'font-semibold text-danger' : 'text-ink'}>{formatDate(order.eventDate, { weekday: 'short', day: 'numeric', month: 'short' })}</span>{isLate && <small className="mt-1 block text-xs text-danger">Date passed</small>}{order.eventDate === today && isOpenOrder(order) && <small className="mt-1 block text-xs font-semibold text-forest">Today</small>}</td>
                      <td className="px-4 py-3.5"><span className="whitespace-nowrap rounded-full bg-background px-2 py-1 text-xs font-medium text-primary">{paymentTerms[order.paymentTerms].label}</span>{order.paymentTerms === 'advance' && <small className="mt-1.5 block text-xs text-muted">{formatMoney(order.advanceAmount)} first</small>}</td>
                      <td className="px-4 py-3.5"><div className="min-w-[170px]"><div className="flex flex-wrap items-baseline justify-between gap-x-2 whitespace-nowrap"><strong className="font-semibold tabular-nums">{formatMoney(paid)}</strong><span className="text-muted">of {formatMoney(total)}</span></div><div aria-label={`${percent}% paid`} className="mt-2 h-1.5 overflow-hidden rounded-full bg-background"><div className={`h-full rounded-full ${percent === 100 ? 'bg-success' : 'bg-forest'}`} style={{ width: `${percent}%` }} /></div></div></td>
                      <td className="px-4 py-3.5">{order.status !== 'Cancelled' && <StatusBadge label={paymentStatus(order)} tone={paymentStatusTones[paymentStatus(order)]} />}<small className={`mt-1.5 block text-xs ${toneText[note.tone]}`}>{note.text}</small></td>
                      <td className="px-4 py-3.5"><StatusBadge label={order.status} tone={orderStatusTones[order.status]} /></td>
                      <td className="px-4 py-3.5 text-right"><button className="whitespace-nowrap rounded-md border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-forest hover:bg-background" onClick={(event) => { event.stopPropagation(); setSelectedId(order.id) }} type="button">{amountDueNow(order) > 0 ? 'Record payment' : 'View'}</button></td>
                    </tr>
                  )
                })}
                {filteredOrders.length === 0 && <tr><td className="px-5 py-10 text-center text-[13px] text-muted" colSpan="7">No orders match your filters.</td></tr>}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={pagination.currentPage} onPageChange={pagination.setCurrentPage} pageSize={pagination.pageSize} totalItems={pagination.totalItems} />
          <div className="border-t border-border px-5 py-3 text-right text-xs text-muted">Orders are saved in this browser until the backend is connected</div>
        </section>
        <footer className="py-5 text-xs text-muted">© 2026 Gatherly Event · Business orders</footer>
      </main>

      {isCreating && <NewOrderDialog onClose={() => setIsCreating(false)} onCreate={handleCreate} />}
      {selectedOrder && <OrderDetailDialog key={selectedOrder.id} onChangeStatus={handleChangeStatus} onClose={() => setSelectedId(null)} onRecordPayment={handleRecordPayment} order={selectedOrder} />}
    </AdminLayout>
  )
}

export default OrdersDashboard
