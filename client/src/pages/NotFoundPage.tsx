
import {
  ArrowLeft,
  FileQuestion,
  House,
} from 'lucide-react'

import { Link, useNavigate } from 'react-router-dom'

function NotFoundPage() {
  const navigate = useNavigate()

  function handleGoBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1)
    } else {
      navigate('/', { replace: true })
    }
  }

  return (
    <section className="flex min-h-[calc(100dvh-8rem)] flex-col items-center justify-center px-4 py-12 text-center">
      {/* Error icon */}
      <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-primary-light text-primary">
        <FileQuestion
          size={40}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>

      {/* Error code */}
      <p className="text-6xl font-bold tracking-tight text-primary sm:text-7xl">
        404
      </p>

      {/* Error heading */}
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
        Page not found
      </h1>

      {/* Error description */}
      <p className="mt-4 max-w-md text-base leading-relaxed text-text-secondary">
        The page you're looking for may have been moved,
        deleted or never existed.
      </p>

      <p className="mt-2 max-w-md text-sm text-text-muted">
        Let's get you back on track with your job search.
      </p>

      {/* Recovery actions */}
      <div className="mt-8 flex w-full max-w-md flex-col justify-center gap-3 sm:w-auto sm:flex-row">
        <Link
          to="/"
          replace
          className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover motion-reduce:transition-none"
        >
          <House size={18} aria-hidden="true" />
          Back to dashboard
        </Link>

        <button
          type="button"
          onClick={handleGoBack}
          className="inline-flex items-center justify-center gap-2 rounded-button border border-border bg-surface px-5 py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-background hover:text-text-primary motion-reduce:transition-none"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Go back
        </button>
      </div>

      {/* Footer */}
      <div className="mt-10 w-full max-w-md border-t border-border pt-6">
        <p className="text-xs text-text-muted">
          JobFlow · Your job search, organised.
        </p>
      </div>
    </section>
  )
}

export default NotFoundPage
