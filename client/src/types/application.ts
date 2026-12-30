
export type ApplicationStatus =
  | 'saved'
  | 'applied'
  | 'interview'
  | 'offer'
  | 'rejected'
  | 'withdrawn'

export type EmploymentType =
  | 'full-time'
  | 'part-time'
  | 'contract'
  | 'internship'
  | 'temporary'
  | 'apprenticeship'

export type WorkArrangement =
  | 'on-site'
  | 'remote'
  | 'hybrid'

export interface JobApplication {
  id: string
  company: string
  jobTitle: string
  location: string
  employmentType: EmploymentType
  workArrangement: WorkArrangement
  status: ApplicationStatus
  salaryMin: number | null
  salaryMax: number | null
  currency: string
  jobUrl: string | null
  notes: string
  appliedAt: string | null
  createdAt: string
  updatedAt: string
}
