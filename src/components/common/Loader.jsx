// Full-page loading state, shown while a page's code or data is loading.
function Loader({ label = 'Loading…' }) {
  return (
    <main aria-busy="true" className="grid min-h-screen place-items-center bg-background text-ink">
      <div className="flex flex-col items-center gap-3" role="status">
        <span aria-hidden="true" className="size-8 animate-spin rounded-full border-[3px] border-border border-t-forest" />
        <span className="text-sm text-muted">{label}</span>
      </div>
    </main>
  )
}

export default Loader
