
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import { Card } from '../ui/Card'

const FEATURES = [
  {
    title: 'Track applications',
    description: 'Keep all your job opportunities organised in one place.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Manage interviews',
    description: 'Stay prepared for your upcoming interviews.',
    icon: CalendarDays,
  },
  {
    title: 'Monitor progress',
    description: 'Understand your job search activity and results.',
    icon: ChartNoAxesCombined,
  },
]

function DashboardEmptyState() {
  return (
    <Card>
      <div className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-primary-light text-primary">
            <BriefcaseBusiness
              size={36}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-text-primary">
            Start your job search
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
            Track your first job application to start
            building your dashboard and managing your
            job search with JobFlow.
          </p>

          <Link
            to="/applications"
            className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-button bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover motion-reduce:transition-none"
          >
            View applications

            <ArrowRight
              size={16}
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="rounded-card bg-background p-5 text-center"
              >
                <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-button bg-primary-light text-primary">
                  <Icon
                    size={22}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-sm font-semibold text-text-primary">
                  {feature.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}

export default DashboardEmptyState
