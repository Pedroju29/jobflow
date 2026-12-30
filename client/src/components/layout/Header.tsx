
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
} from 'lucide-react'

import { useLocation } from 'react-router-dom'

import { getActiveNavigationItem } from '../../utils/navigation'


interface HeaderProps {
  onMenuClick: () => void
  isSidebarOpen: boolean
}

function Header({
  onMenuClick,
  isSidebarOpen,
}: HeaderProps) {
  const { pathname } = useLocation()

  const currentPage = getActiveNavigationItem(pathname)
  const pageTitle = currentPage?.label ?? 'Page not found'

  return (
    <header className="flex min-h-16 items-center justify-between gap-2 border-b border-border bg-surface px-4 sm:gap-4 sm:px-6 lg:px-8">
      {/* Mobile menu and page title */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          aria-expanded={isSidebarOpen}
          aria-haspopup="dialog"
          className="flex size-10 shrink-0 items-center justify-center rounded-button text-text-secondary hover:bg-background lg:hidden"
        >
          <Menu size={24} aria-hidden="true" />
        </button>

        <p className="truncate text-base font-semibold text-text-primary sm:text-lg">
          {pageTitle}
        </p>
      </div>

      {/* Header actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        {/* Search placeholder */}
        <div className="relative hidden md:block">
          <Search
            size={18}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />

          <input
            type="search"
            placeholder="Search applications..."
            aria-label="Search applications"
            disabled
            className="w-48 rounded-button border border-border bg-background py-2 pl-10 pr-3 text-sm text-text-primary placeholder:text-text-muted xl:w-56"
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          disabled
          className="flex size-10 items-center justify-center rounded-button text-text-secondary hover:bg-background"
        >
          <Bell size={21} aria-hidden="true" />
        </button>

        {/* Divider */}
        <div
          className="hidden h-8 w-px bg-border sm:block"
          aria-hidden="true"
        />

        {/* User profile */}
        <button
          type="button"
          aria-label="Account menu"
          disabled
          className="flex items-center gap-3 rounded-button p-1"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-light text-sm font-semibold text-primary">
            P
          </div>

          <div className="hidden text-left xl:block">
            <p className="text-sm font-medium text-text-primary">
              Pedro
            </p>

            <p className="text-xs text-text-muted">
              My account
            </p>
          </div>

          <ChevronDown
            size={16}
            className="hidden text-text-muted sm:block"
            aria-hidden="true"
          />
        </button>
      </div>
    </header>
  )
}

export default Header
