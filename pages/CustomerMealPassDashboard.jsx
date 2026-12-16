import { useEffect, useState } from 'react'
import Icon from '../src/components/common/Icon'
import CustomerWorkspace from '../src/components/customer/CustomerWorkspace'

const member = {
  id: 'MT-2048',
  program: 'Community Lunch',
  mealType: 'Lunch',
}


function CustomerMealPassDashboard() {
  const [qrImage, setQrImage] = useState('')
  const [qrError, setQrError] = useState('')

  useEffect(() => {
    let active = true

    import('qrcode')
      .then(({ default: QRCode }) => QRCode.toDataURL(member.id, {
        errorCorrectionLevel: 'H',
        margin: 2,
        width: 240,
        color: { dark: '#2c3e50', light: '#ffffff' },
      }))
      .then((image) => {
        if (active) setQrImage(image)
      })
      .catch((error) => {
        console.error('Unable to generate the customer meal pass QR code.', error)
        if (active) setQrError('Your QR pass could not be generated. Please refresh the page and try again.')
      })

    return () => {
      active = false
    }
  }, [])

  function downloadQrCode() {
    if (!qrImage) return

    const link = document.createElement('a')
    link.href = qrImage
    link.download = `kamuta-ltd-${member.id}-qr.png`
    link.click()
  }

  return (
    <CustomerWorkspace currentPage="My meal pass">
      <div>
        <span className="text-xs font-bold tracking-[1.5px] text-forest">YOUR MEAL ACCESS</span>
        <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">My meal pass</h1>
        <p className="m-0 text-[12px] text-muted">Show your QR pass when you check in for a meal.</p>
      </div>

      <div className="mt-5 rounded-md border border-danger-border bg-danger-soft px-4 py-3 text-xs leading-[1.7] text-danger" role="note">
        Customer dashboard preview — this pass uses sample member information and is not connected to a live meal service.
      </div>

      <section aria-label="Your meal pass" className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.75fr)]">
        <article className="overflow-hidden rounded-lg border border-border bg-white">
          <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 md:px-6">
            <div><h2 className="m-0 text-[14px] font-semibold">Your meal pass</h2><p className="mb-0 mt-1.5 text-xs text-muted">Keep this QR code ready to make check-in easier.</p></div>
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-background text-forest"><Icon name="pass" size={19} /></span>
          </div>
          <div className="grid gap-5 p-5 md:grid-cols-[minmax(0,1fr)_220px] md:items-center md:px-6 md:py-6">
            <div>
              <span className="text-xs font-bold tracking-[1.1px] text-muted">MEMBER ID</span>
              <p className="mb-0 mt-1 text-[24px] font-semibold tracking-[-1px] text-forest">{member.id}</p>
              <p className="mb-0 mt-2 text-[12px] font-medium text-ink">{member.program}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary">{member.mealType} access</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary"><Icon name="check" size={12} />Active</span>
              </div>
              <button className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-forest px-4 text-xs font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!qrImage} onClick={downloadQrCode} type="button">
                <Icon name="download" size={15} />Download QR code
              </button>
              <p className="mb-0 mt-2 text-xs text-muted">Save a copy to your device for quick access.</p>
              {qrError && <p className="mb-0 mt-3 text-xs text-danger" role="alert">{qrError}</p>}
            </div>
            <div className="mx-auto grid min-h-[220px] w-full max-w-[220px] place-items-center rounded-lg border border-border bg-background p-3">
              {qrImage
                ? <img alt={`QR code for member ${member.id}`} className="size-[190px]" height="190" src={qrImage} width="190" />
                : !qrError && <span aria-live="polite" className="text-xs text-muted">Preparing your QR pass…</span>}
            </div>
          </div>
        </article>

        <article className="rounded-lg border border-border bg-white p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div><h2 className="m-0 text-[14px] font-semibold">Pass details</h2><p className="mb-0 mt-1.5 text-xs text-muted">Program access assigned to your pass</p></div>
            <span className="grid size-9 place-items-center rounded-md bg-danger-soft text-danger"><Icon name="meal" size={19} /></span>
          </div>
          <dl className="mb-0 mt-5 divide-y divide-border">
            <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Program</dt><dd className="m-0 text-right font-semibold text-ink">{member.program}</dd></div>
            <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Eligible meal</dt><dd className="m-0 font-semibold text-ink">{member.mealType}</dd></div>
            <div className="flex items-center justify-between gap-3 py-3 text-xs"><dt className="text-muted">Pass status</dt><dd className="m-0 inline-flex items-center gap-1.5 font-semibold text-primary"><Icon name="check" size={13} />Active</dd></div>
          </dl>
          <a className="mt-4 inline-flex text-xs font-semibold text-forest no-underline hover:text-forest-dark" href="/customer/activity">View meal activity →</a>
        </article>
      </section>
    </CustomerWorkspace>
  )
}

export default CustomerMealPassDashboard
