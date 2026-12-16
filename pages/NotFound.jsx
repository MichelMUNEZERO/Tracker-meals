import Brand from '../src/components/common/Brand'

function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 text-ink">
      <div className="max-w-[420px] text-center">
        <div className="flex justify-center"><Brand /></div>
        <p className="mb-0 mt-8 text-xs font-bold tracking-[1.5px] text-forest">ERROR 404</p>
        <h1 className="mb-2 mt-2 text-3xl font-semibold">Page not found</h1>
        <p className="m-0 text-sm text-muted">The page you are looking for doesn’t exist or has moved.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a className="inline-flex h-10 items-center rounded-md bg-forest px-4 text-sm font-semibold text-white no-underline transition hover:bg-forest-dark" href="/">Go to home page</a>
          <a className="inline-flex h-10 items-center rounded-md border border-border bg-white px-4 text-sm font-semibold text-forest no-underline transition hover:bg-background" href="/login">Sign in</a>
        </div>
      </div>
    </main>
  )
}

export default NotFound
