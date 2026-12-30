
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Info,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import { formatLongDate } from '../../utils/formatters'

interface DashboardWelcomeProps {
  userName: string
  date: string | Date
  isDemo?: boolean
}

function DashboardWelcome({
  userName,
  date,
  isDemo = false,
}: DashboardWelcomeProps) {
  return (
    <section
      aria-labelledby="dashboard-welcome-title"
      className="space-y-4"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="mb-3 flex items-center gap-2 text-sm text-text-muted">
            <CalendarDays
              size={16}
              className="shrink-0"
              aria-hidden="true"
            />

            <time dateTime={new Date(date).toISOString()}>
              {formatLongDate(date)}
            </time>
          </div>

          <h1
            id="dashboard-welcome-title"
            className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
          >
            Welcome back, {userName}!
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
            Here's what's happening with your job search.
          </p>
        </div>

        <Link
          to="/applications"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-button bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover motion-reduce:transition-none"
        >
          <BriefcaseBusiness
            size={18}
            aria-hidden="true"
          />

          View applications

          <ArrowRight
            size={16}
            aria-hidden="true"
          />
        </Link>
      </div>

      {isDemo && (
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <Info
            size={14}
            className="shrink-0"
            aria-hidden="true"
          />

          <span>Demo workspace · Sample data</span>
        </div>
      )}
    </section>
  )
}

export default DashboardWelcome
