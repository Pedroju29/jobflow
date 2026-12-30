
import Skeleton from '../ui/Skeleton'
import { Card, CardContent } from '../ui/Card'

function DashboardSkeleton() {
  return (
    <div
      role="status"
      className="mx-auto w-full min-w-0 max-w-[1600px] space-y-6 lg:space-y-8"
    >
      <span className="sr-only">
        Loading dashboard. Please wait.
      </span>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-3">
          <Skeleton className="h-4 w-40 max-w-full" />
          <Skeleton className="h-8 w-64 max-w-full" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>

        <Skeleton className="h-11 w-full sm:w-44" />
      </div>

      <div className="space-y-4">
        <Skeleton className="h-5 w-40" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <Card key={index}>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="size-11 shrink-0" />
                </div>

                <Skeleton className="h-9 w-16" />
                <Skeleton className="h-3 w-32 max-w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardContent className="space-y-4">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-64 w-full sm:h-72" />
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardContent className="space-y-4">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3 w-28" />

            <div className="flex justify-center py-4">
              <Skeleton className="aspect-square w-44 max-w-full rounded-full" />
            </div>

            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-3"
              >
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-8" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-6 2xl:grid-cols-5">
        <Card className="2xl:col-span-3">
          <CardContent className="space-y-5">
            <Skeleton className="h-5 w-44" />

            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={index}
                className="flex items-center gap-3 border-b border-border pb-4"
              >
                <Skeleton className="size-10 shrink-0" />

                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>

                <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="2xl:col-span-2">
          <CardContent className="space-y-4">
            <Skeleton className="h-5 w-44" />

            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="space-y-3 rounded-card border border-border p-4"
              >
                <div className="flex items-start gap-3">
                  <Skeleton className="h-14 w-14 shrink-0" />

                  <div className="min-w-0 flex-1 space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-3 w-2/3" />
                    <Skeleton className="h-3 w-3/4" />
                  </div>
                </div>

                <Skeleton className="h-3 w-2/3" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default DashboardSkeleton
