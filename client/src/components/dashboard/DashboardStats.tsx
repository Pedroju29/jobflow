
import type { ComponentProps } from 'react'

import {
  BriefcaseBusiness,
  Send,
  CalendarDays,
  Trophy,
} from 'lucide-react'

import type {
  DashboardStats as DashboardStatsData,
} from '../../types/dashboard'

import StatCard from './StatCard'

interface DashboardStatsProps {
  stats: DashboardStatsData
}

function DashboardStats({
  stats,
}: DashboardStatsProps) {
  const statCards: ComponentProps<typeof StatCard>[] = [
    {
      title: 'Total applications',
      value: stats.totalApplications,
      description: 'All tracked opportunities',
      icon: BriefcaseBusiness,
      variant: 'primary',
    },
    {
      title: 'Active applications',
      value: stats.activeApplications,
      description: 'Applications in progress',
      icon: Send,
      variant: 'info',
    },
    {
      title: 'Interviews',
      value: stats.interviews,
      description: 'At interview stage',
      icon: CalendarDays,
      variant: 'warning',
    },
    {
      title: 'Offers received',
      value: stats.offersReceived,
      description: 'Applications at offer stage',
      icon: Trophy,
      variant: 'success',
    },
  ]

  return (
    <section
      aria-labelledby="dashboard-stats-title"
      className="space-y-4"
    >
      <h2
        id="dashboard-stats-title"
        className="text-lg font-semibold tracking-tight text-text-primary"
      >
        Job search overview
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <StatCard
            key={card.title}
            {...card}
          />
        ))}
      </div>
    </section>
  )
}

export default DashboardStats
