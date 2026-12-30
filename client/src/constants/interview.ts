
import {
  MapPin,
  Phone,
  Video,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

import type {
  InterviewFormat,
  InterviewType,
} from '../types/interview'

interface InterviewFormatConfig {
  label: string
  icon: LucideIcon
}

export const INTERVIEW_FORMAT_CONFIG: Record<
  InterviewFormat,
  InterviewFormatConfig
> = {
  phone: {
    label: 'Phone call',
    icon: Phone,
  },

  video: {
    label: 'Video call',
    icon: Video,
  },

  'in-person': {
    label: 'In person',
    icon: MapPin,
  },
}

export const INTERVIEW_TYPE_LABELS: Record<
  InterviewType,
  string
> = {
  'phone-screen': 'Phone screening',
  'first-interview': 'First interview',
  technical: 'Technical interview',
  behavioural: 'Behavioural interview',
  final: 'Final interview',
  assessment: 'Assessment',
}
