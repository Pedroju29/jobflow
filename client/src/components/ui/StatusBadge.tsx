
import type { ApplicationStatus } from '../../types/application'

import { APPLICATION_STATUS_CONFIG } from '../../constants/application'
import { cn } from '../../utils/classNames'

interface StatusBadgeProps {
  status: ApplicationStatus
  className?: string
}

function StatusBadge({
  status,
  className,
}: StatusBadgeProps) {
  const config = APPLICATION_STATUS_CONFIG[status]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium',
        config.className,
        className,
      )}
    >
      <span
        className="size-1.5 shrink-0 rounded-full bg-current"
        aria-hidden="true"
      />

      {config.label}
    </span>
  )
}

export default StatusBadge
