
import type { DashboardData } from '../types/dashboard'

import { MOCK_APPLICATIONS } from './mockApplications'
import { MOCK_INTERVIEWS } from './mockInterviews'

import { getDashboardData } from '../utils/dashboard'

export const MOCK_REFERENCE_DATE =
  '2026-12-30T12:00:00.000Z'

export const MOCK_DASHBOARD_DATA: DashboardData =
  getDashboardData(
    MOCK_APPLICATIONS,
    MOCK_INTERVIEWS,
    new Date(MOCK_REFERENCE_DATE),
  )
