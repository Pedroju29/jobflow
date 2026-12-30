
import type { DashboardData } from '../types/dashboard'

import {
  MOCK_DASHBOARD_DATA,
  MOCK_REFERENCE_DATE,
} from '../data/mockDashboard'

import { getDashboardData } from '../utils/dashboard'

export type DashboardScenario =
  | 'success'
  | 'empty'
  | 'error'

const MOCK_REQUEST_DELAY = 1000

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds)
  })
}

export async function getDashboard(
  scenario: DashboardScenario = 'success',
): Promise<DashboardData> {
  await delay(MOCK_REQUEST_DELAY)

  if (scenario === 'error') {
    throw new Error('Unable to retrieve dashboard data.')
  }

  if (scenario === 'empty') {
    return getDashboardData(
      [],
      [],
      new Date(MOCK_REFERENCE_DATE),
    )
  }

  return MOCK_DASHBOARD_DATA
}
