import Icon from '../common/Icon'
import { accessEndDate, formatDate, getMealTimes, formatMealWindow, packageLabel, packageMeals } from '../../services/mealAccess'
import { scanResults } from '../../services/mealScans'

const toneClasses = {
  success: 'border-success bg-success-soft text-success',
  warning: 'border-warning bg-warning-soft text-warning',
  danger: 'border-danger bg-danger-soft text-danger',
}

// What staff should do, in one sentence, for each result.
function resultDetail(check) {
  const { member, meal } = check
  switch (check.result) {
    case 'served': return `Serve ${meal.toLowerCase()}. Package: ${packageLabel(member.packageId)}.`
    case 'alreadyServed': return `Already received ${meal.toLowerCase()} today. Do not serve another.`
    case 'outsideMealTime': {
      const times = getMealTimes()
      return `Meals are served at: ${packageMeals(member.packageId).map((item) => `${item} ${formatMealWindow(times[item])}`).join(', ')}.`
    }
    case 'notInPackage': return `${packageLabel(member.packageId)} does not include ${meal.toLowerCase()}.`
    case 'expired': return `Access ended on ${formatDate(accessEndDate(member.accessStart, member.accessDays))}. Ask an admin to extend it.`
    case 'notStarted': return `Access starts on ${formatDate(member.accessStart)}.`
    case 'notActivated': return 'The member has not set their password yet. They must sign in once to activate the account.'
    case 'inactive': return 'This account is suspended. Ask an admin to review it.'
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
        <strong className="block text-2xl font-semibold">{check.result === 'served' ? `${check.meal} approved` : title}</strong>
        {check.member && <span className="mt-1 block text-base font-semibold text-ink">{check.member.name} · {check.member.id}{check.member.regNumber ? ` · ${check.member.regNumber}` : ''}</span>}
        <span className="mt-1 block text-sm text-ink">{resultDetail(check)}</span>
      </div>
    </div>
  )
}

export default ScannerResult
