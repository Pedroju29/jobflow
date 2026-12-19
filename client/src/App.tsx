
function App() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-card border border-border bg-surface p-8 shadow-card">
        <h1 className="text-3xl font-bold text-primary">
          JobFlow
        </h1>

        <p className="mt-2 text-text-secondary">
          Your job search, organised.
        </p>

        <div className="my-6 border-t border-border" />

        <h2 className="text-lg font-semibold">
          Application statuses
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-status-saved-bg px-3 py-1 text-xs font-medium text-status-saved">
            Saved
          </span>

          <span className="rounded-full bg-status-applied-bg px-3 py-1 text-xs font-medium text-status-applied">
            Applied
          </span>

          <span className="rounded-full bg-status-interview-bg px-3 py-1 text-xs font-medium text-status-interview">
            Interview
          </span>

          <span className="rounded-full bg-status-offer-bg px-3 py-1 text-xs font-medium text-status-offer">
            Offer
          </span>

          <span className="rounded-full bg-status-rejected-bg px-3 py-1 text-xs font-medium text-status-rejected">
            Rejected
          </span>

          <span className="rounded-full bg-status-withdrawn-bg px-3 py-1 text-xs font-medium text-status-withdrawn">
            Withdrawn
          </span>
        </div>

        <div className="mt-8 space-y-3">
          <button
            type="button"
            className="w-full rounded-button bg-primary px-4 py-3 font-medium text-white transition-colors hover:bg-primary-hover"
          >
            Add Application
          </button>

          <button
            type="button"
            className="w-full rounded-button border border-border bg-surface px-4 py-3 font-medium text-text-secondary transition-colors hover:bg-background"
          >
            View Applications
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-text-muted">
          JobFlow Design System v1.0
        </p>
      </div>
    </main>
  )
}

export default App
