import Icon from './Icon'

// One number with a label, used in the stat rows at the top of admin pages.
function StatCard({ label, value, detail, icon, iconClass = 'bg-background text-forest' }) {
  return (
    <article className="rounded-lg border border-border bg-white p-4 md:p-[18px]">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted">{label}</span>
        {icon && <span className={`grid size-8 place-items-center rounded-md ${iconClass}`}><Icon name={icon} size={17} /></span>}
      </div>
      <strong className="mt-3 block text-[25px] font-semibold tracking-[-1px]">{value}</strong>
      {detail && <span className="mt-1.5 block text-xs text-muted">{detail}</span>}
    </article>
  )
}

export default StatCard
