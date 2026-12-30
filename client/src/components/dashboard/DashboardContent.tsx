
import type { DashboardData } from '../../types/dashboard'

import DashboardWelcome from './DashboardWelcome'
import DashboardStats from './DashboardStats'
import ApplicationActivityChart from './ApplicationActivityChart'
import ApplicationStatusChart from './ApplicationStatusChart'
import RecentApplications from './RecentApplications'
import UpcomingInterviews from './UpcomingInterviews'

interface DashboardContentProps {
  data: DashboardData
  userName: string
  referenceDate: string | Date
  isDemo?: boolean
}

function DashboardContent({
  data,
  userName,
  referenceDate,
  isDemo = false,
}: DashboardContentProps) {
  return (
    <div className="mx-auto w-full min-w-0 max-w-[1600px] space-y-6 lg:space-y-8">
      <DashboardWelcome
        userName={userName}
        date={referenceDate}
        isDemo={isDemo}
      />

      <DashboardStats stats={data.stats} />

      <section
        aria-label="Application insights"
        className="grid min-w-0 grid-cols-1 items-stretch gap-6 xl:grid-cols-5"
      >
        <div className="min-w-0 xl:col-span-3">
          <ApplicationActivityChart
            data={data.applicationActivity}
          />
        </div>

        <div className="min-w-0 xl:col-span-2">
          <ApplicationStatusChart
            data={data.applicationStatus}
          />
        </div>
      </section>

      <section
        aria-label="Recent activity and upcoming interviews"
        className="grid min-w-0 grid-cols-1 items-stretch gap-6 2xl:grid-cols-5"
      >
        <div className="min-w-0 2xl:col-span-3">
          <RecentApplications
            applications={data.recentApplications}
          />
        </div>

        <div className="min-w-0 2xl:col-span-2">
          <UpcomingInterviews
            interviews={data.upcomingInterviews}
          />
        </div>
      </section>
    </div>
  )
}

export default DashboardContent
