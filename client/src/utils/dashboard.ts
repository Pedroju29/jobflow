
import type {
  ApplicationStatus,
  JobApplication,
} from '../types/application'

import type { Interview } from '../types/interview'

import type {
  ApplicationActivity,
  ApplicationStatusCount,
  DashboardData,
  DashboardStats,
  UpcomingInterview,
} from '../types/dashboard'

const APPLICATION_STATUSES: ApplicationStatus[] = [
  'saved',
  'applied',
  'interview',
  'offer',
  'rejected',
  'withdrawn',
]

export function getDashboardStats(
  applications: JobApplication[],
): DashboardStats {
  return {
    totalApplications: applications.length,

    activeApplications: applications.filter(
      (application) =>
        application.status === 'applied' ||
        application.status === 'interview',
    ).length,

    interviews: applications.filter(
      (application) => application.status === 'interview',
    ).length,

    offersReceived: applications.filter(
      (application) => application.status === 'offer',
    ).length,
  }
}

export function getApplicationStatusCounts(
  applications: JobApplication[],
): ApplicationStatusCount[] {
  return APPLICATION_STATUSES.map((status) => ({
    status,
    count: applications.filter(
      (application) => application.status === status,
    ).length,
  }))
}

export function getApplicationActivity(
  applications: JobApplication[],
  referenceDate: Date,
  days = 7,
): ApplicationActivity[] {
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(referenceDate)

    date.setUTCDate(
      date.getUTCDate() - (days - 1 - index),
    )

    const dateKey = date.toISOString().slice(0, 10)

    const count = applications.filter(
      (application) =>
        application.appliedAt?.slice(0, 10) === dateKey,
    ).length

    return {
      date: dateKey,
      applications: count,
    }
  })
}

export function getRecentApplications(
  applications: JobApplication[],
  limit = 5,
): JobApplication[] {
  return [...applications]
    .sort(
      (first, second) =>
        new Date(second.updatedAt).getTime() -
        new Date(first.updatedAt).getTime(),
    )
    .slice(0, limit)
}

export function getUpcomingInterviews(
  interviews: Interview[],
  applications: JobApplication[],
  referenceDate: Date,
  limit = 3,
): UpcomingInterview[] {
  const applicationsById = new Map(
    applications.map((application) => [
      application.id,
      application,
    ]),
  )

  const upcomingInterviews: UpcomingInterview[] = []

  for (const interview of interviews) {
    const application = applicationsById.get(
      interview.applicationId,
    )

    if (
      interview.status !== 'scheduled' ||
      new Date(interview.scheduledAt).getTime() <
        referenceDate.getTime() ||
      !application
    ) {
      continue
    }

    upcomingInterviews.push({
      ...interview,
      company: application.company,
      jobTitle: application.jobTitle,
    })
  }

  return upcomingInterviews
    .sort(
      (first, second) =>
        new Date(first.scheduledAt).getTime() -
        new Date(second.scheduledAt).getTime(),
    )
    .slice(0, limit)
}

export function getDashboardData(
  applications: JobApplication[],
  interviews: Interview[],
  referenceDate: Date,
): DashboardData {
  return {
    stats: getDashboardStats(applications),

    applicationActivity: getApplicationActivity(
      applications,
      referenceDate,
    ),

    applicationStatus:
      getApplicationStatusCounts(applications),

    recentApplications:
      getRecentApplications(applications),

    upcomingInterviews: getUpcomingInterviews(
      interviews,
      applications,
      referenceDate,
    ),
  }
}
