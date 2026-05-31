import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

// Spinner pendant le chargement
function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
        <span className="text-xs text-gray-400">Chargement...</span>
      </div>
    </div>
  )
}

// Route protégée par rôle
export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingScreen />

  // Pas connecté → login
  if (!user) return <Navigate to="/" state={{ from: location }} replace />

  // Mauvais rôle → redirection selon le rôle réel
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    const redirect = user.role === 'prof' ? '/dashboard' : '/meeting'
    return <Navigate to={redirect} replace />
  }

  return children
}
