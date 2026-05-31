import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import { API_URLS } from '../config/api'

const AuthContext = createContext(null)

// Axios interceptor — ajoute le token à chaque requête
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('edura_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Axios interceptor — gère l'expiration du token
axios.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('edura_token')
      localStorage.removeItem('edura_user')
      window.location.href = '/'
    }
    return Promise.reject(err)
  }
)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Restaurer la session au démarrage
  useEffect(() => {
    const token = localStorage.getItem('edura_token')
    const stored = localStorage.getItem('edura_user')
    if (token && stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.clear()
      }
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email, password, role) => {
    try {
      // Appel réel au backend auth
      const res = await axios.post(`${API_URLS.AUTH}/auth/login`, {
        email, password, role
      })
      const { access_token, user: userData } = res.data
      localStorage.setItem('edura_token', access_token)
      localStorage.setItem('edura_user', JSON.stringify(userData))
      setUser(userData)
      return { ok: true, user: userData }
    } catch (err) {
      // Mode démo si pas de backend auth encore
      if (import.meta.env.DEV && import.meta.env.VITE_DEMO_MODE === 'true') {
        const demoUser = { id: Date.now(), email, role, name: email.split('@')[0] }
        const fakeToken = btoa(JSON.stringify(demoUser))
        localStorage.setItem('edura_token', fakeToken)
        localStorage.setItem('edura_user', JSON.stringify(demoUser))
        setUser(demoUser)
        return { ok: true, user: demoUser }
      }
      return { ok: false, error: err.response?.data?.detail || 'Erreur de connexion' }
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('edura_token')
    localStorage.removeItem('edura_user')
    setUser(null)
  }, [])

  const isRole = useCallback((role) => user?.role === role, [user])

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth doit être utilisé dans AuthProvider')
  return ctx
}
