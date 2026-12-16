import { Component } from 'react'

// Catches a crash in any page so the user sees a message instead of a blank screen.
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Page crashed:', error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <main className="grid min-h-screen place-items-center bg-background px-5 text-ink" role="alert">
        <div className="max-w-[420px] rounded-lg border border-border bg-white p-8 text-center">
          <h1 className="m-0 text-xl font-semibold">Something went wrong</h1>
          <p className="mb-6 mt-2 text-sm text-muted">This page ran into a problem. Reload to try again, or go back to the home page.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="inline-flex h-10 items-center rounded-md bg-forest px-4 text-sm font-semibold text-white transition hover:bg-forest-dark" onClick={() => window.location.reload()} type="button">Reload page</button>
            <a className="inline-flex h-10 items-center rounded-md border border-border px-4 text-sm font-semibold text-forest no-underline transition hover:bg-background" href="/">Go to home page</a>
          </div>
        </div>
      </main>
    )
  }
}

export default ErrorBoundary
