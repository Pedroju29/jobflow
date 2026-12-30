
import { CloudOff, RefreshCw } from 'lucide-react'

import Button from './Button'
import { Card } from './Card'

interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
  isRetrying?: boolean
}

function ErrorState({
  title = 'Something went wrong',
  description = 'We were unable to load this information. Please try again.',
  onRetry,
  isRetrying = false,
}: ErrorStateProps) {
  return (
    <Card>
      <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div role="alert" className="flex flex-col items-center">
          <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-status-rejected-bg text-danger">
            <CloudOff
              size={30}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>

          <h2 className="text-xl font-semibold tracking-tight text-text-primary">
            {title}
          </h2>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
            {description}
          </p>
        </div>

        {onRetry && (
          <Button
            className="mt-6"
            onClick={onRetry}
            isLoading={isRetrying}
            leftIcon={
              <RefreshCw
                size={16}
                aria-hidden="true"
              />
            }
          >
            {isRetrying ? 'Trying again...' : 'Try again'}
          </Button>
        )}
      </div>
    </Card>
  )
}

export default ErrorState
