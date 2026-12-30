
import { LoaderCircle } from 'lucide-react'

function PageLoader() {
  return (
    <div
      role="status"
      className="flex min-h-64 flex-col items-center justify-center gap-4"
    >
      <LoaderCircle
        size={32}
        strokeWidth={1.75}
        className="animate-spin text-primary motion-reduce:animate-none"
        aria-hidden="true"
      />

      <p className="text-sm font-medium text-text-secondary">
        Loading page...
      </p>
    </div>
  )
}

export default PageLoader
