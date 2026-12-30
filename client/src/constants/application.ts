
import type { ApplicationStatus } from '../types/application'

interface ApplicationStatusConfig {
  label: string
  className: string
  chartColor: string
}

export const APPLICATION_STATUS_CONFIG: Record<
  ApplicationStatus,
  ApplicationStatusConfig
> = {
  saved: {
    label: 'Saved',
    className: 'bg-status-saved-bg text-status-saved',
    chartColor: 'var(--color-status-saved)',
  },

  applied: {
    label: 'Applied',
    className: 'bg-status-applied-bg text-status-applied',
    chartColor: 'var(--color-status-applied)',
  },

  interview: {
    label: 'Interview',
    className: 'bg-status-interview-bg text-status-interview',
    chartColor: 'var(--color-status-interview)',
  },

  offer: {
    label: 'Offer',
    className: 'bg-status-offer-bg text-status-offer',
    chartColor: 'var(--color-status-offer)',
  },

  rejected: {
    label: 'Rejected',
    className: 'bg-status-rejected-bg text-status-rejected',
    chartColor: 'var(--color-status-rejected)',
  },

  withdrawn: {
    label: 'Withdrawn',
    className: 'bg-status-withdrawn-bg text-status-withdrawn',
    chartColor: 'var(--color-status-withdrawn)',
  },
}
