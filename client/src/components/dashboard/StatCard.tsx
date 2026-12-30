
import type { LucideIcon } from 'lucide-react'

import { Card, CardContent } from '../ui/Card'
import { cn } from '../../utils/classNames'

type StatCardVariant =
  | 'primary'
  | 'info'
  | 'warning'
  | 'success'

interface StatCardProps {
  title: string
  value: number
  description: string
  icon: LucideIcon
  variant?: StatCardVariant
}

const ICON_STYLES: Record<StatCardVariant, string> = {
  primary: 'bg-primary-light text-primary',
  info: 'bg-status-applied-bg text-status-applied',
  warning: 'bg-status-interview-bg text-status-interview',
  success: 'bg-status-offer-bg text-status-offer',
}

const numberFormatter = new Intl.NumberFormat('en-GB')

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  variant = 'primary',
}: StatCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-medium leading-relaxed text-text-secondary">
            {title}
          </h3>

          <div
            className={cn(
              'flex size-11 shrink-0 items-center justify-center rounded-button',
              ICON_STYLES[variant],
            )}
          >
            <Icon
              size={22}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>
        </div>

        <p className="text-3xl font-bold tracking-tight text-text-primary tabular-nums">
          {numberFormatter.format(value)}
        </p>

        <p className="mt-auto text-xs leading-relaxed text-text-muted">
          {description}
        </p>
      </CardContent>
    </Card>
  )
}

export default StatCard
