import { useEffect, useState } from 'react'
import CustomerWorkspace from '../src/components/customer/CustomerWorkspace'

const member = {
  id: 'MT-2048',
  program: 'Community Lunch',
  mealType: 'Lunch',
}

function Icon({ name, size = 20 }) {
  const paths = {
    meal: <><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" /><path d="M8.5 12h7" /></>,
    pass: <><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3" /><path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  }

  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      {paths[name]}
    </svg>
  )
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
        <span className="text-[9px] font-bold tracking-[1.5px] text-forest">YOUR MEAL ACCESS</span>
        <h1 className="mb-1 mt-2 text-[26px] font-semibold tracking-[-1.2px] md:text-[30px]">My meal pass</h1>
        <p className="m-0 text-[12px] text-[#666666]">Show your QR pass when you check in for a meal.</p>
      </div>

      <div className="mt-5 rounded-md border border-[#f5c6cb] bg-[#fdecea] px-4 py-3 text-[10px] leading-[1.7] text-[#b42318]" role="note">
        Customer dashboard preview — this pass uses sample member information and is not connected to a live meal service.
      </div>

      <section aria-label="Your meal pass" className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.75fr)]">
        <article className="overflow-hidden rounded-lg border border-[#dee2e6] bg-white">
          <div className="flex items-start justify-between gap-4 border-b border-[#dee2e6] px-5 py-4 md:px-6">
            <div><h2 className="m-0 text-[14px] font-semibold">Your meal pass</h2><p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Keep this QR code ready to make check-in easier.</p></div>
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#f8f9fa] text-forest"><Icon name="pass" size={19} /></span>
          </div>
          <div className="grid gap-5 p-5 md:grid-cols-[minmax(0,1fr)_220px] md:items-center md:px-6 md:py-6">
            <div>
              <span className="text-[9px] font-bold tracking-[1.1px] text-[#666666]">MEMBER ID</span>
              <p className="mb-0 mt-1 text-[24px] font-semibold tracking-[-1px] text-forest">{member.id}</p>
              <p className="mb-0 mt-2 text-[12px] font-medium text-[#333333]">{member.program}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#f8f9fa] px-2.5 py-1 text-[9px] font-medium text-[#2c3e50]">{member.mealType} access</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#f8f9fa] px-2.5 py-1 text-[9px] font-medium text-[#2c3e50]"><Icon name="check" size={12} />Active</span>
              </div>
              <button className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-forest px-4 text-[10px] font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!qrImage} onClick={downloadQrCode} type="button">
                <Icon name="download" size={15} />Download QR code
              </button>
              <p className="mb-0 mt-2 text-[9px] text-[#666666]">Save a copy to your device for quick access.</p>
              {qrError && <p className="mb-0 mt-3 text-[10px] text-[#b42318]" role="alert">{qrError}</p>}
            </div>
            <div className="mx-auto grid min-h-[220px] w-full max-w-[220px] place-items-center rounded-lg border border-[#dee2e6] bg-[#f8f9fa] p-3">
              {qrImage
                ? <img alt={`QR code for member ${member.id}`} className="size-[190px]" height="190" src={qrImage} width="190" />
                : !qrError && <span aria-live="polite" className="text-[10px] text-[#666666]">Preparing your QR pass…</span>}
            </div>
          </div>
        </article>

        <article className="rounded-lg border border-[#dee2e6] bg-white p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div><h2 className="m-0 text-[14px] font-semibold">Pass details</h2><p className="mb-0 mt-1.5 text-[10px] text-[#666666]">Program access assigned to your pass</p></div>
            <span className="grid size-9 place-items-center rounded-md bg-[#fdecea] text-[#b42318]"><Icon name="meal" size={19} /></span>
          </div>
          <dl className="mb-0 mt-5 divide-y divide-[#dee2e6]">
            <div className="flex items-center justify-between gap-3 py-3 text-[10px]"><dt className="text-[#666666]">Program</dt><dd className="m-0 text-right font-semibold text-[#333333]">{member.program}</dd></div>
            <div className="flex items-center justify-between gap-3 py-3 text-[10px]"><dt className="text-[#666666]">Eligible meal</dt><dd className="m-0 font-semibold text-[#333333]">{member.mealType}</dd></div>
            <div className="flex items-center justify-between gap-3 py-3 text-[10px]"><dt className="text-[#666666]">Pass status</dt><dd className="m-0 inline-flex items-center gap-1.5 font-semibold text-[#2c3e50]"><Icon name="check" size={13} />Active</dd></div>
          </dl>
          <a className="mt-4 inline-flex text-[10px] font-semibold text-forest no-underline hover:text-forest-dark" href="/customer/activity">View meal activity →</a>
        </article>
      </section>
    </CustomerWorkspace>
  )
}

export default CustomerMealPassDashboard
