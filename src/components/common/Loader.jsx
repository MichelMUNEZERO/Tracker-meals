import loaderUrl from '../../assets/brand/gatherly-loader.webp'
import loaderStillUrl from '../../assets/brand/gatherly-loader-still.webp'

// Full-page loading state, shown while a page's code or data is loading.
// The Gatherly logo draws itself; people who prefer reduced motion see it still.
function Loader({ label = 'Loading…' }) {
  return (
    <main aria-busy="true" className="grid min-h-screen place-items-center bg-background text-ink">
      <div className="flex flex-col items-center gap-3" role="status">
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcSet={loaderStillUrl} />
          <img alt="" className="block size-24" height="96" src={loaderUrl} width="96" />
        </picture>
        <span className="text-sm text-muted">{label}</span>
      </div>
    </main>
  )
}

export default Loader
