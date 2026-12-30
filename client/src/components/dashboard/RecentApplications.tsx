
import { ArrowRight, BriefcaseBusiness } from 'lucide-react'
import { Link } from 'react-router-dom'

import type { JobApplication } from '../../types/application'

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../ui/Card'

import StatusBadge from '../ui/StatusBadge'
import EmptyState from '../ui/EmptyState'

import { formatShortDate } from '../../utils/formatters'

interface RecentApplicationsProps {
  applications: JobApplication[]
}

function getCompanyInitials(company: string): string {
  return (
    company
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join('')
      .toUpperCase() || '?'
  )
}

function RecentApplications({
  applications,
}: RecentApplicationsProps) {
  return (
    <Card className="h-full min-w-0">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle>Recent applications</CardTitle>

            <CardDescription>
              Your latest tracked job opportunities
            </CardDescription>
          </div>

          <Link
            to="/applications"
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
        {applications.length === 0 ? (
          <EmptyState
            icon={BriefcaseBusiness}
            title="No applications yet"
            description="Your recent job applications will appear here when you start tracking opportunities."
          />
        ) : (
          <>
            <div
              role="region"
              aria-label="Recent applications table"
              tabIndex={0}
              className="overflow-x-auto rounded-button"
            >
              <table className="w-full min-w-[480px] text-left text-sm">
                <caption className="sr-only">
                  Recent job applications and their
                  current hiring stages
                </caption>

                <thead className="bg-background text-text-muted">
                  <tr>
                    <th
                      scope="col"
                      className="rounded-l-button px-3 py-3 font-medium"
                    >
                      Position / Company
                    </th>

                    <th
                      scope="col"
                      className="px-3 py-3 font-medium"
                    >
                      Status
                    </th>

                    <th
                      scope="col"
                      className="rounded-r-button px-3 py-3 font-medium"
                    >
                      Applied
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {applications.map((application) => (
                    <tr
                      key={application.id}
                      className="transition-colors hover:bg-background motion-reduce:transition-none"
                    >
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex size-10 shrink-0 items-center justify-center rounded-button bg-primary-light text-xs font-semibold text-primary"
                            aria-hidden="true"
                          >
                            {getCompanyInitials(
                              application.company,
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="font-medium text-text-primary">
                              {application.jobTitle}
                            </p>

                            <p className="mt-1 text-xs text-text-muted">
                              {application.company}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-3 py-4">
                        <StatusBadge
                          status={application.status}
                        />
                      </td>

                      <td className="whitespace-nowrap px-3 py-4 text-text-secondary">
                        {application.appliedAt ? (
                          <time
                            dateTime={application.appliedAt}
                          >
                            {formatShortDate(
                              application.appliedAt,
                            )}
                          </time>
                        ) : (
                          <span className="text-text-muted">
                            <span aria-hidden="true">—</span>

                            <span className="sr-only">
                              Not yet applied
                            </span>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs text-text-muted">
              Showing {applications.length} recent{' '}
              {applications.length === 1
                ? 'application'
                : 'applications'}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  )
}

export default RecentApplications
