
export type InterviewType =
  | 'phone-screen'
  | 'first-interview'
  | 'technical'
  | 'behavioural'
  | 'final'
  | 'assessment'

export type InterviewFormat =
  | 'phone'
  | 'video'
  | 'in-person'

export type InterviewStatus =
  | 'scheduled'
  | 'completed'
  | 'cancelled'
  | 'rescheduled'

export interface Interview {
  id: string
  applicationId: string
  title: string
  type: InterviewType
  format: InterviewFormat
  status: InterviewStatus
  scheduledAt: string
  durationMinutes: number
  location: string | null
  meetingUrl: string | null
  interviewer: string | null
  notes: string
  createdAt: string
  updatedAt: string
}
