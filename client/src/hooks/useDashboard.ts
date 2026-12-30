
import { useQuery } from '@tanstack/react-query'

import {
  getDashboard,
  type DashboardScenario,
} from '../services/dashboardService'

export function useDashboard(
  scenario: DashboardScenario = 'success',
) {
  return useQuery({
    queryKey: ['dashboard', scenario],
    queryFn: () => getDashboard(scenario),
  })
}
