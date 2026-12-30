
import { Suspense, useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'

import PageLoader from '../ui/PageLoader'
import Sidebar from './Sidebar'
import Header from './Header'
import MobileSidebar from './MobileSidebar'

function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    const desktopMediaQuery = window.matchMedia(
      '(min-width: 1024px)',
    )

    function handleScreenChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsSidebarOpen(false)
      }
    }

    desktopMediaQuery.addEventListener(
      'change',
      handleScreenChange,
    )

    return () => {
      desktopMediaQuery.removeEventListener(
        'change',
        handleScreenChange,
      )
    }
  }, [])

  return (
    <div className="flex min-h-dvh">
      {/* Desktop sidebar */}
      <div className="sticky top-0 hidden h-dvh shrink-0 lg:block">
        <Sidebar />
      </div>

      {/* Mobile sidebar */}
      <MobileSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Application content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onMenuClick={() => setIsSidebarOpen(true)}
          isSidebarOpen={isSidebarOpen}
        />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}

export default AppLayout
