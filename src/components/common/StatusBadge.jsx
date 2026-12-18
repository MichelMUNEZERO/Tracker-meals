import { statusTones } from '../../services/mealAccess'

const toneClasses = {
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
  neutral: 'bg-background text-muted',
}
const dotClasses = { success: 'bg-success', warning: 'bg-warning', danger: 'bg-danger', neutral: 'bg-border' }

// A small coloured pill. Pass `status` (a member status) or `tone` and `label`.
function StatusBadge({ status, tone = statusTones[status] ?? 'neutral', label = status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 text-xs font-medium ${toneClasses[tone]}`}>
      <span className={`size-1.5 rounded-full ${dotClasses[tone]}`} />{label}
    </span>
  )
}

export default StatusBadge
