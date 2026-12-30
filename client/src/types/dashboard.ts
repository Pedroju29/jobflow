
import type {
  ApplicationStatus,
  JobApplication,
} from './application'

import type { Interview } from './interview'

export interface DashboardStats {
  totalApplications: number
  activeApplications: number
  interviews: number
  offersReceived: number
}

export interface ApplicationActivity {
  date: string
  applications: number
}

export interface ApplicationStatusCount {
  status: ApplicationStatus
  count: number
}

export interface UpcomingInterview extends Interview {
  company: string
  jobTitle: string
}

export interface DashboardData {
  stats: DashboardStats
  applicationActivity: ApplicationActivity[]
  applicationStatus: ApplicationStatusCount[]
  recentApplications: JobApplication[]
  upcomingInterviews: UpcomingInterview[]
}
