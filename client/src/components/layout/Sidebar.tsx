
import { BriefcaseBusiness, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

import { NAVIGATION_ITEMS } from '../../constants/navigation'

interface SidebarProps {
  onClose?: () => void
}

function Sidebar({ onClose }: SidebarProps) {
  return (
    <aside className="flex h-full min-h-0 w-64 max-w-full shrink-0 flex-col bg-slate-900 text-white">
      {/* Brand */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-700 px-4 py-6">
        <Link
          to="/"
          onClick={onClose}
          className="flex min-w-0 items-center gap-3"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-button bg-primary">
            <BriefcaseBusiness size={22} aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <span className="text-xl font-bold">
              JobFlow
            </span>

            <p className="text-xs text-slate-400">
              Job search workspace
            </p>
          </div>
        </Link>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="flex size-9 shrink-0 items-center justify-center rounded-button text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X size={20} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav
        aria-label="Main navigation"
        className="min-h-0 flex-1 overflow-y-auto px-4 py-6"
      >
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <ul className="space-y-1">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-button px-3 py-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 motion-reduce:transition-none ${
                      isActive
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <Icon
                    size={20}
                    className="shrink-0"
                    aria-hidden="true"
                  />

                  <span>{item.label}</span>
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Workspace profile */}
      <div className="shrink-0 border-t border-slate-700 p-4">
        <div className="flex items-center gap-3 rounded-button px-2 py-2">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-semibold">
            P
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              Pedro
            </p>

            <p className="truncate text-xs text-slate-400">
              Personal workspace
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
