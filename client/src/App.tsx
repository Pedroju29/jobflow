
import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'

import AppLayout from './components/layout/AppLayout'

const DashboardPage = lazy(
  () => import('./pages/DashboardPage'),
)

const ApplicationsPage = lazy(
  () => import('./pages/ApplicationsPage'),
)

const KanbanPage = lazy(
  () => import('./pages/KanbanPage'),
)

const InterviewsPage = lazy(
  () => import('./pages/InterviewsPage'),
)

const AnalyticsPage = lazy(
  () => import('./pages/AnalyticsPage'),
)

const SettingsPage = lazy(
  () => import('./pages/SettingsPage'),
)

const NotFoundPage = lazy(
  () => import('./pages/NotFoundPage'),
)

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<DashboardPage />} />

        <Route
          path="applications"
          element={<ApplicationsPage />}
        />

        <Route
          path="kanban"
          element={<KanbanPage />}
        />

        <Route
          path="interviews"
          element={<InterviewsPage />}
        />

        <Route
          path="analytics"
          element={<AnalyticsPage />}
        />

        <Route
          path="settings"
          element={<SettingsPage />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
