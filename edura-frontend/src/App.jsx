import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/layout/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import MeetingPage from './pages/MeetingPage'
import DashboardPage from './pages/DashboardPage'
import PostMeetingPage from './pages/PostMeetingPage'
import ReportPage from './pages/ReportPage'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Publique */}
        <Route path="/" element={<LoginPage />} />

        {/* Étudiant seulement */}
        <Route path="/meeting" element={
          <ProtectedRoute allowedRoles={['student']}>
            <MeetingPage />
          </ProtectedRoute>
        } />
        <Route path="/summary" element={
          <ProtectedRoute allowedRoles={['student']}>
            <PostMeetingPage />
          </ProtectedRoute>
        } />

        {/* Prof seulement */}
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={['prof']}>
            <DashboardPage />
          </ProtectedRoute>
        } />
        <Route path="/report" element={
          <ProtectedRoute allowedRoles={['prof']}>
            <ReportPage />
          </ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}