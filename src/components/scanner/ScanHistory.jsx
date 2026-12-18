import { scanResults } from '../../services/mealScans'

const dotClasses = { success: 'bg-success', warning: 'bg-warning', danger: 'bg-danger' }

// A list of scans, newest first.
function ScanHistory({ scans, emptyMessage = 'No passes scanned on this device today.' }) {
  if (scans.length === 0) {
    return <p className="m-0 px-5 py-8 text-center text-sm text-muted">{emptyMessage}</p>
  }

  return (
    <ul className="m-0 list-none divide-y divide-border p-0">
      {scans.map((scan) => {
        const { tone, title } = scanResults[scan.result]
        return (
          <li className="flex items-center justify-between gap-3 px-5 py-3 text-sm" key={scan.id}>
            <span className="min-w-0">
              <strong className="block truncate font-semibold text-ink">{scan.name}</strong>
              <small className="mt-0.5 block text-xs text-muted">{[scan.memberId, scan.meal, scan.time].filter(Boolean).join(' · ')}</small>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-ink"><span className={`size-2 rounded-full ${dotClasses[tone]}`} />{title}</span>
          </li>
        )
      })}
    </ul>
  )
}

export default ScanHistory
