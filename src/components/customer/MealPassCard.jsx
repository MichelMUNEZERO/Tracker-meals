import { useEffect, useState } from 'react'
import Icon from '../common/Icon'
import StatusBadge from '../common/StatusBadge'
import { memberStatus, packageLabel } from '../../services/mealAccess'

// The member's QR meal pass. The QR code holds their member ID; the scanner
// checks their package, access period and meal times before approving a meal.
function MealPassCard({ member, description = 'Show this QR code when you collect a meal.' }) {
  const [qrImage, setQrImage] = useState('')
  const [qrError, setQrError] = useState('')
  const status = memberStatus(member)

  useEffect(() => {
    let active = true
    import('qrcode')
      .then(({ default: QRCode }) => QRCode.toDataURL(member.id, { errorCorrectionLevel: 'H', margin: 2, width: 240, color: { dark: '#002d73', light: '#ffffff' } }))
      .then((image) => { if (active) setQrImage(image) })
      .catch(() => { if (active) setQrError('Your QR pass could not be generated. Please refresh the page and try again.') })
    return () => { active = false }
  }, [member.id])

  function downloadQrCode() {
    const link = document.createElement('a')
    link.href = qrImage
    link.download = `gatherly-meal-pass-${member.id}.png`
    link.click()
  }

  return (
    <article className="overflow-hidden rounded-lg border border-border bg-white">
      <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 md:px-6">
        <div><h2 className="m-0 text-[14px] font-semibold">Your meal pass</h2><p className="mb-0 mt-1.5 text-xs text-muted">{description}</p></div>
        <span className="grid size-9 shrink-0 place-items-center rounded-md bg-background text-forest"><Icon name="pass" size={19} /></span>
      </div>
      <div className="grid gap-5 p-5 md:grid-cols-[minmax(0,1fr)_220px] md:items-center md:px-6 md:py-6">
        <div>
          <span className="text-xs font-bold tracking-[1.1px] text-muted">MEMBER ID</span>
          <p className="mb-0 mt-1 text-[24px] font-semibold tracking-[-1px] text-forest">{member.id}</p>
          <p className="mb-0 mt-2 text-[12px] font-medium text-ink">{packageLabel(member.packageId)}</p>
          <div className="mt-3"><StatusBadge status={status} /></div>
          {status !== 'Active' && <p className="mb-0 mt-3 text-xs text-muted">{status === 'Expired' ? 'Your access period has ended, so this pass will be rejected.' : status === 'Not started' ? 'This pass works from your access start date.' : 'This pass is not active. Contact the administrator.'}</p>}
          <button className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-forest px-4 text-xs font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50" disabled={!qrImage} onClick={downloadQrCode} type="button">
            <Icon name="download" size={15} />Download QR code
          </button>
          <p className="mb-0 mt-2 text-xs text-muted">Keep a copy on your phone or print it.</p>
          {qrError && <p className="mb-0 mt-3 text-xs text-danger" role="alert">{qrError}</p>}
        </div>
        <div className="mx-auto grid min-h-[220px] w-full max-w-[220px] place-items-center rounded-lg border border-border bg-background p-3">
          {qrImage
            ? <img alt={`QR meal pass for member ${member.id}`} className="size-[190px]" height="190" src={qrImage} width="190" />
            : !qrError && <span aria-live="polite" className="text-xs text-muted">Preparing your QR pass…</span>}
        </div>
      </div>
    </article>
  )
}

export default MealPassCard
