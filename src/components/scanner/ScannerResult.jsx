import Icon from '../common/Icon'
import { scanResults } from '../../services/mealScans'

const toneClasses = {
  success: 'border-success bg-success-soft text-success',
  warning: 'border-warning bg-warning-soft text-warning',
  danger: 'border-danger bg-danger-soft text-danger',
}

function resultDetail(check) {
  switch (check.result) {
    case 'served': return `${check.mealsLeft} ${check.mealsLeft === 1 ? 'meal' : 'meals'} left · ${check.member.program}`
    case 'alreadyServed': return 'This pass was already used today. Do not serve another meal.'
    case 'noMealsLeft': return 'This member has used all their meals. Ask an admin to top up the balance.'
    case 'inactive': return `This member’s status is “${check.member.status}”. Ask an admin to review it.`
    default: return `No member has the ID “${check.code}”. Check the pass or type the ID again.`
  }
}

// The large coloured panel staff see after each scan.
function ScannerResult({ check }) {
  if (!check) {
    return (
      <div className="grid min-h-[150px] place-items-center rounded-lg border border-dashed border-border bg-background p-5 text-center" aria-live="polite">
        <p className="m-0 text-sm text-muted">The result of each scan appears here.</p>
      </div>
    )
  }

  const { tone, title } = scanResults[check.result]
  return (
    <div aria-live="assertive" className={`flex min-h-[150px] items-center gap-4 rounded-lg border-2 p-5 ${toneClasses[tone]}`} role="status">
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white/70">
        <Icon name={tone === 'success' ? 'check' : 'info'} size={30} />
      </span>
      <div className="min-w-0">
        <strong className="block text-2xl font-semibold">{title}</strong>
        {check.member && <span className="mt-1 block text-base font-semibold text-ink">{check.member.name} · {check.member.id}</span>}
        <span className="mt-1 block text-sm text-ink">{resultDetail(check)}</span>
      </div>
    </div>
  )
}

export default ScannerResult
