
import DashboardContent from '../components/dashboard/DashboardContent'
import DashboardWelcome from '../components/dashboard/DashboardWelcome'
import DashboardSkeleton from '../components/dashboard/DashboardSkeleton'
import DashboardEmptyState from '../components/dashboard/DashboardEmptyState'

import ErrorState from '../components/ui/ErrorState'

import { useDashboard } from '../hooks/useDashboard'

import { MOCK_REFERENCE_DATE } from '../data/mockDashboard'

import type {
  DashboardScenario,
} from '../services/dashboardService'

const DASHBOARD_SCENARIO: DashboardScenario = 'success'

function DashboardPage() {
  const {
    data,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useDashboard(DASHBOARD_SCENARIO)

  if (isPending) {
    return <DashboardSkeleton />
  }

  if (!data) {
    return (
      <div className="mx-auto w-full max-w-[1600px] space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-text-primary">
          Dashboard
        </h1>

        <ErrorState
          title="Unable to load dashboard"
          description="Something went wrong while loading your dashboard. Please try again."
          isRetrying={isFetching}
          onRetry={() => {
            void refetch()
          }}
        />
      </div>
    )
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-[1600px] space-y-4">
      {isError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-button border border-amber-200 bg-amber-50 p-4 text-sm text-status-interview"
        >
          <span>
            Unable to refresh dashboard. Showing the
            last available data.
          </span>

          <button
            type="button"
            disabled={isFetching}
            onClick={() => {
              void refetch()
            }}
            className="font-semibold underline underline-offset-4 disabled:opacity-50"
          >
            Try again
          </button>
        </div>
      )}

      {isFetching && (
        <p
          role="status"
          className="text-right text-xs text-text-muted"
        >
          Refreshing dashboard...
        </p>
      )}

      {data.stats.totalApplications === 0 ? (
        <div className="space-y-6 lg:space-y-8">
          <DashboardWelcome
            userName="Pedro"
            date={MOCK_REFERENCE_DATE}
            isDemo
          />

          <DashboardEmptyState />
        </div>
      ) : (
        <DashboardContent
          data={data}
          userName="Pedro"
          referenceDate={MOCK_REFERENCE_DATE}
          isDemo
        />
      )}
    </div>
  )
}

export default DashboardPage
