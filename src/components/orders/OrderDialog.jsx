import { useEffect } from 'react'

// The frame shared by the order dialogs: backdrop, title bar and close button.
// The content sets its own padding so that its dividers can span the full width.
function OrderDialog({ title, titleId, subtitle, onClose, wide = false, children }) {
  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex justify-center overflow-y-auto bg-primary/40 p-4">
      <section aria-labelledby={titleId} aria-modal="true" className={`my-auto h-fit w-full rounded-lg border border-border bg-white shadow-xl ${wide ? 'max-w-[820px]' : 'max-w-[480px]'}`} role="dialog">
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            <h2 className="m-0 text-[15px] font-semibold" id={titleId}>{title}</h2>
            {subtitle && <p className="mb-0 mt-1 text-xs text-muted">{subtitle}</p>}
          </div>
          <button aria-label="Close dialog" className="rounded px-2 py-1 text-muted hover:bg-background" onClick={onClose} type="button">×</button>
        </div>
        {children}
      </section>
    </div>
  )
}

export default OrderDialog
