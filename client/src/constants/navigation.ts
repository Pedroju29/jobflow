
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Columns3,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
} from 'lucide-react'

import type { NavigationItem } from '../types/navigation'

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    label: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    label: 'Applications',
    path: '/applications',
    icon: BriefcaseBusiness,
  },
  {
    label: 'Kanban Board',
    path: '/kanban',
    icon: Columns3,
  },
  {
    label: 'Interviews',
    path: '/interviews',
    icon: CalendarDays,
  },
  {
    label: 'Analytics',
    path: '/analytics',
    icon: ChartNoAxesCombined,
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
  },
]
