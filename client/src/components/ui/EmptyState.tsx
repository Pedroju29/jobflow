
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

import { Inbox } from 'lucide-react'

import { cn } from '../../utils/classNames'

interface EmptyStateProps {
  title: string
  description: string
  icon?: LucideIcon
  action?: ReactNode
  className?: string
}

function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center px-6 py-12 text-center',
        className,
      )}
    >
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary-light text-primary">
        <Icon
          size={28}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>

      <h3 className="text-base font-semibold text-text-primary">
        {title}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
        {description}
      </p>

      {action && (
        <div className="mt-5">
          {action}
        </div>
      )}
    </div>
  )
}

export default EmptyState
