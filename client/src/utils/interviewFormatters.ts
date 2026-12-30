
const TIME_ZONE = 'Europe/London'

const dayFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  timeZone: TIME_ZONE,
})

const monthFormatter = new Intl.DateTimeFormat('en-GB', {
  month: 'short',
  timeZone: TIME_ZONE,
})

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: TIME_ZONE,
})

const fullDateFormatter = new Intl.DateTimeFormat(
  'en-GB',
  {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: TIME_ZONE,
  },
)

const dateKeyFormatter = new Intl.DateTimeFormat(
  'en-GB',
  {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: TIME_ZONE,
  },
)

export function formatInterviewDay(
  date: string,
): string {
  return dayFormatter.format(new Date(date))
}

export function formatInterviewMonth(
  date: string,
): string {
  return monthFormatter
    .format(new Date(date))
    .toUpperCase()
}

export function formatInterviewDate(
  date: string,
): string {
  return fullDateFormatter.format(new Date(date))
}

export function formatInterviewTime(
  date: string,
): string {
  return timeFormatter.format(new Date(date))
}

export function getInterviewEndTime(
  scheduledAt: string,
  durationMinutes: number,
): string {
  const startTime = new Date(scheduledAt).getTime()

  const endTime =
    startTime + durationMinutes * 60 * 1000

  return new Date(endTime).toISOString()
}

export function formatInterviewTimeRange(
  scheduledAt: string,
  durationMinutes: number,
): string {
  const endTime = getInterviewEndTime(
    scheduledAt,
    durationMinutes,
  )

  const startDateKey = dateKeyFormatter.format(
    new Date(scheduledAt),
  )

  const endDateKey = dateKeyFormatter.format(
    new Date(endTime),
  )

  const startLabel =
    formatInterviewTime(scheduledAt)

  const endLabel = formatInterviewTime(endTime)

  if (startDateKey !== endDateKey) {
    return `${startLabel} – ${endLabel} (${endDateKey})`
  }

  return `${startLabel} – ${endLabel}`
}
