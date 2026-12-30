
import { BarChart3 } from 'lucide-react'

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../ui/Card'

import EmptyState from '../ui/EmptyState'

import {
  formatDate,
  formatShortDate,
} from '../../utils/formatters'

interface ActivityDataPoint {
  date: string
  applications: number
}

interface ApplicationActivityChartProps {
  data: ActivityDataPoint[]
}

const numberFormatter = new Intl.NumberFormat('en-GB')

function ApplicationActivityChart({
  data,
}: ApplicationActivityChartProps) {
  const totalApplications = data.reduce(
    (total, item) => total + item.applications,
    0,
  )

  const chartData = data.map((item) => ({
    ...item,
    label: formatShortDate(item.date),
    fullDate: formatDate(item.date),
  }))

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Application activity</CardTitle>

        <CardDescription>
          Applications submitted over the last 7 days
        </CardDescription>
      </CardHeader>

      <CardContent>
        {data.length === 0 ? (
          <EmptyState
            icon={BarChart3}
            title="No activity data"
            description="Your application activity will appear here when data becomes available."
          />
        ) : (
          <div className="space-y-6">
            <div>
              <p className="text-3xl font-bold tracking-tight text-text-primary tabular-nums">
                {numberFormatter.format(totalApplications)}
              </p>

              <p className="mt-1 text-sm text-text-muted">
                Applications submitted
              </p>
            </div>

            <div className="h-64 w-full min-w-0 sm:h-72">
              <ResponsiveContainer
                width="100%"
                height="100%"
                minWidth={0}
              >
                <BarChart
                  data={chartData}
                  accessibilityLayer
                  margin={{
                    top: 10,
                    right: 4,
                    left: 0,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid
                    vertical={false}
                    stroke="var(--color-border)"
                    strokeDasharray="4 4"
                  />

                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: 'var(--color-text-muted)',
                      fontSize: 11,
                    }}
                    tickMargin={12}
                    minTickGap={12}
                  />

                  <YAxis
                    allowDecimals={false}
                    domain={[0, 'auto']}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: 'var(--color-text-muted)',
                      fontSize: 11,
                    }}
                    tickMargin={8}
                    width={32}
                  />

                  <Tooltip
                    cursor={{
                      fill: 'var(--color-primary-light)',
                    }}
                    contentStyle={{
                      backgroundColor: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-button)',
                      boxShadow: 'var(--shadow-card)',
                      fontSize: '12px',
                    }}
                    labelStyle={{
                      color: 'var(--color-text-primary)',
                      fontWeight: 600,
                      marginBottom: 4,
                    }}
                    itemStyle={{
                      color: 'var(--color-text-secondary)',
                    }}
                    formatter={(value) => [
                      value,
                      'Applications submitted',
                    ]}
                  />

                  <Bar
                    dataKey="applications"
                    name="Applications submitted"
                    fill="var(--color-primary)"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={40}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-text-muted">
              <span
                className="size-2.5 rounded-sm bg-primary"
                aria-hidden="true"
              />

              <span>Applications submitted</span>
            </div>

            <details className="border-t border-border pt-4">
              <summary className="cursor-pointer rounded-sm text-sm font-medium text-text-secondary hover:text-text-primary">
                View chart data
              </summary>

              <table className="mt-4 w-full text-left text-sm">
                <caption className="sr-only">
                  Daily application submission counts
                </caption>

                <thead>
                  <tr className="border-b border-border text-text-muted">
                    <th
                      scope="col"
                      className="pb-2 font-medium"
                    >
                      Date
                    </th>

                    <th
                      scope="col"
                      className="pb-2 text-right font-medium"
                    >
                      Applications
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {chartData.map((item) => (
                    <tr
                      key={item.date}
                      className="border-b border-border last:border-0"
                    >
                      <td className="py-2 text-text-secondary">
                        {item.fullDate}
                      </td>

                      <td className="py-2 text-right font-medium text-text-primary tabular-nums">
                        {numberFormatter.format(
                          item.applications,
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default ApplicationActivityChart
