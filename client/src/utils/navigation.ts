
import { matchPath } from 'react-router-dom'

import { NAVIGATION_ITEMS } from '../constants/navigation'
import type { NavigationItem } from '../types/navigation'

export function getActiveNavigationItem(
  pathname: string,
): NavigationItem | undefined {
  return NAVIGATION_ITEMS.find((item) =>
    matchPath(
      {
        path: item.path,
        end: item.path === '/',
      },
      pathname,
    ),
  )
}
