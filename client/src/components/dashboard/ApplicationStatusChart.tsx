
import { ChartPie } from 'lucide-react'

import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

import type { ApplicationStatus } from '../../types/application'

import { APPLICATION_STATUS_CONFIG } from '../../constants/application'

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../ui/Card'

import EmptyState from '../ui/EmptyState'

interface StatusDataPoint {
  status: ApplicationStatus
  count: number
}

interface ApplicationStatusChartProps {
  data: StatusDataPoint[]
}

const numberFormatter = new Intl.NumberFormat('en-GB')

const percentageFormatter = new Intl.NumberFormat('en-GB', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

function ApplicationStatusChart({
  data,
}: ApplicationStatusChartProps) {
  const totalApplications = data.reduce(
    (total, item) => total + item.count,
    0,
  )

  const chartData = data.map((item) => {
    const config = APPLICATION_STATUS_CONFIG[item.status]

    return {
      ...item,
      name: config.label,
      fill: config.chartColor,
      percentage:
        totalApplications > 0
          ? item.count / totalApplications
          : 0,
    }
  })

  const visibleChartData = chartData.filter(
    (item) => item.count > 0,
  )

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Application status</CardTitle>

        <CardDescription>
          Distribution of applications by hiring stage
        </CardDescription>
      </CardHeader>

      <CardContent>
        {totalApplications === 0 ? (
          <EmptyState
            icon={ChartPie}
            title="No applications yet"
            description="Your application status breakdown will appear here when you start tracking job opportunities."
          />
        ) : (
          <div className="space-y-6">
            <div className="relative h-64 w-full min-w-0">
              <ResponsiveContainer
                width="100%"
                height="100%"
                minWidth={0}
              >
                <PieChart accessibilityLayer>
                  <Pie
                    data={visibleChartData}
                    dataKey="count"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="58%"
                    outerRadius="85%"
                    paddingAngle={
                      visibleChartData.length > 1 ? 2 : 0
                    }
                    startAngle={90}
                    endAngle={-270}
                    stroke="var(--color-surface)"
                    strokeWidth={1}
                    isAnimationActive={false}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-button)',
                      boxShadow: 'var(--shadow-card)',
                      fontSize: '12px',
                    }}
                    itemStyle={{
                      color: 'var(--color-text-primary)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div
                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
                aria-hidden="true"
              >
                <p className="text-3xl font-bold tracking-tight text-text-primary tabular-nums">
                  {numberFormatter.format(totalApplications)}
                </p>

                <p className="mt-1 text-xs text-text-muted">
                  Applications
                </p>
              </div>
            </div>

            <p className="sr-only">
              Total applications: {totalApplications}
            </p>

            <ul
              aria-label="Application status breakdown"
              className="space-y-3"
            >
              {chartData.map((item) => (
                <li
                  key={item.status}
                  className="flex items-center gap-3 text-sm"
                >
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: item.fill,
                    }}
                    aria-hidden="true"
                  />

                  <span className="min-w-0 flex-1 text-text-secondary">
                    {item.name}
                  </span>

                  <span className="font-semibold text-text-primary tabular-nums">
                    {numberFormatter.format(item.count)}
                  </span>

                  <span className="w-14 shrink-0 text-right text-xs text-text-muted tabular-nums">
                    {percentageFormatter.format(
                      item.percentage,
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default ApplicationStatusChart
