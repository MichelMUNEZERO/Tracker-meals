import { useId } from 'react'

// Animated dish: the cover lifts and steam rises from the meal underneath.
// Colours come from the theme; motion lives in index.css (.meal-loader-*).
function MealLoaderIcon() {
  // Unique ids so two loaders on one page never share a gradient or mask.
  const id = useId()
  const gradientId = `${id}-steam-fade`
  const maskId = `${id}-steam-mask`

  return (
    <svg
      aria-hidden="true"
      className="text-forest"
      fill="none"
      focusable="false"
      height="72"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.6"
      viewBox="0 0 64 64"
      width="72"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" />
          <stop offset=".45" stopColor="#fff" />
        </linearGradient>
        <mask height="16" id={maskId} maskUnits="userSpaceOnUse" width="64" x="0" y="18">
          <rect fill={`url(#${gradientId})`} height="16" width="64" y="18" />
        </mask>
      </defs>

      <g className="meal-loader-food" opacity="0">
        <g className="text-muted" mask={`url(#${maskId})`}>
          <g className="meal-loader-steam">
            <path d="M43.5 48q3.6-3.5 0-7t0-7 0-7 0-7 0-7 0-7" />
            <path d="M50 48q3.6-3.5 0-7t0-7 0-7 0-7 0-7 0-7" />
          </g>
        </g>
        <path className="text-peach" d="M24 43q1-7 8-6 6-4 11 0 6 0 7 6z" fill="currentColor" />
      </g>

      <g className="meal-loader-lid">
        <path d="M15 43a17 17 0 0 1 34 0z" />
        <circle cx="32" cy="22.5" r="1.8" />
      </g>
      <path d="M9 49h46" />
    </svg>
  )
}

// Full-page loading state, shown while a page's code or data is loading.
function Loader({ label = 'Loading…' }) {
  return (
    <main aria-busy="true" className="grid min-h-screen place-items-center bg-background text-ink">
      <div className="flex flex-col items-center gap-3" role="status">
        <MealLoaderIcon />
        <span className="text-sm text-muted">{label}</span>
      </div>
    </main>
  )
}

export default Loader
