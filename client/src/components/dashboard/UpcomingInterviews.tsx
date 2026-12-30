
import {
  ArrowRight,
  CalendarDays,
  Clock,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import type {
  UpcomingInterview,
} from '../../types/dashboard'

import {
  INTERVIEW_FORMAT_CONFIG,
  INTERVIEW_TYPE_LABELS,
} from '../../constants/interview'

import {
  formatInterviewDay,
  formatInterviewMonth,
  formatInterviewDate,
  formatInterviewTimeRange,
} from '../../utils/interviewFormatters'

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../ui/Card'

import EmptyState from '../ui/EmptyState'

interface UpcomingInterviewsProps {
  interviews: UpcomingInterview[]
}

function UpcomingInterviews({
  interviews,
}: UpcomingInterviewsProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle>
              Upcoming interviews
            </CardTitle>

            <CardDescription>
              Your next scheduled interviews
            </CardDescription>
          </div>

          <Link
            to="/interviews"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm text-sm font-medium text-primary transition-colors hover:text-primary-hover motion-reduce:transition-none"
          >
            View all

            <ArrowRight
              size={16}
              aria-hidden="true"
            />
          </Link>
        </div>
      </CardHeader>

      <CardContent>
        {interviews.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="No upcoming interviews"
            description="Your scheduled interviews will appear here so you can stay prepared and organised."
          />
        ) : (
          <>
            <ul className="space-y-3">
              {interviews.map((interview) => {
                const formatConfig =
                  INTERVIEW_FORMAT_CONFIG[
                    interview.format
                  ]

                const FormatIcon =
                  formatConfig.icon

                return (
                  <li
                    key={interview.id}
                    className="rounded-card border border-border p-4 transition-colors hover:bg-background motion-reduce:transition-none"
                  >
                    <div className="flex items-start gap-3">
                      <time
                        dateTime={interview.scheduledAt}
                        className="flex w-14 shrink-0 flex-col items-center justify-center rounded-button bg-primary-light px-2 py-2.5 text-primary"
                      >
                        <span
                          className="sr-only"
                        >
                          {formatInterviewDate(
                            interview.scheduledAt,
                          )}
                        </span>

                        <span
                          aria-hidden="true"
                          className="text-[10px] font-semibold tracking-wider"
                        >
                          {formatInterviewMonth(
                            interview.scheduledAt,
                          )}
                        </span>

                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-2xl font-bold leading-none tabular-nums"
                        >
                          {formatInterviewDay(
                            interview.scheduledAt,
                          )}
                        </span>
                      </time>

                      <div className="min-w-0 flex-1">
                        <h3 className="wrap-break-word text-sm font-semibold text-text-primary">
                          {interview.jobTitle}
                        </h3>

                        <p className="mt-1 wrap-break-word text-xs text-text-muted">
                          {interview.company}
                        </p>

                        <p className="mt-2 wrap-break-word text-xs text-text-secondary">
                          {interview.title ||
                            INTERVIEW_TYPE_LABELS[
                              interview.type
                            ]}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-xs text-text-secondary">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock
                          size={14}
                          className="shrink-0"
                          aria-hidden="true"
                        />

                        {formatInterviewTimeRange(
                          interview.scheduledAt,
                          interview.durationMinutes,
                        )}
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <FormatIcon
                          size={14}
                          className="shrink-0"
                          aria-hidden="true"
                        />

                        {formatConfig.label}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-text-muted">
                      {interview.durationMinutes} min
                      {' · '}
                      UK time
                    </p>
                  </li>
                )
              })}
            </ul>

            <p className="mt-4 text-xs text-text-muted">
              Showing {interviews.length} upcoming{' '}
              {interviews.length === 1
                ? 'interview'
                : 'interviews'}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  )
}

export default UpcomingInterviews
