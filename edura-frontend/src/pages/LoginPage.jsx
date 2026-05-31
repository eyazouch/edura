import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { GraduationCap, BookOpen, ArrowRight, Brain, TrendingUp, FileText, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import clsx from 'clsx'

const FEATURES = [
  { icon: Brain, text: 'Assistant IA pendant le cours' },
  { icon: TrendingUp, text: 'Suivi de compréhension en temps réel' },
  { icon: FileText, text: 'Résumés et rapports automatiques' },
]

const ROLE_REDIRECTS = {
  student: '/meeting',
  prof: '/dashboard',
}

export default function LoginPage() {
  const [role, setRole] = useState('student')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Rediriger vers la page demandée avant le login, sinon vers la page par défaut
  const from = location.state?.from?.pathname || ROLE_REDIRECTS[role]

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Remplis tous les champs')
      return
    }
    setError('')
    setIsLoading(true)
    const result = await login(email, password, role)
    setIsLoading(false)

    if (result.ok) {
      navigate(ROLE_REDIRECTS[result.user.role], { replace: true })
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-4xl grid grid-cols-2 rounded-2xl overflow-hidden shadow-xl border border-gray-100">

        {/* Left */}
        <div className="bg-primary p-12 flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
            <span className="font-display text-xl text-white">Edura</span>
          </div>
          <div>
            <h1 className="font-display text-3xl text-white leading-tight mb-4">
              Apprendre mieux,<br />ensemble.
            </h1>
            <p className="text-white/70 text-sm leading-relaxed">
              La plateforme qui transforme chaque cours en une expérience intelligente et interactive.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {FEATURES.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-white" />
                </div>
                <span className="text-white/85 text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="bg-white p-12 flex flex-col justify-center gap-6">
          <div>
            <h2 className="text-2xl font-display text-gray-900">Connexion</h2>
            <p className="text-sm text-gray-400 mt-1">Bienvenue sur Edura</p>
          </div>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'student', icon: GraduationCap, label: 'Étudiant' },
              { id: 'prof', icon: BookOpen, label: 'Professeur' },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setRole(id)}
                className={clsx(
                  'flex flex-col items-center gap-2 p-4 rounded-xl border transition-all',
                  role === id
                    ? 'border-primary bg-primary-light text-primary'
                    : 'border-gray-100 text-gray-400 hover:border-gray-200'
                )}
              >
                <Icon size={22} />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-500">Email</label>
              <input
                className="input-field"
                type="email"
                placeholder="eya@univ.tn"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-500">Mot de passe</label>
              <input
                className="input-field"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                <AlertCircle size={13} className="text-red-500 flex-shrink-0" />
                <span className="text-xs text-red-600">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary justify-center py-3 mt-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                  Connexion...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Se connecter <ArrowRight size={15} />
                </span>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-100"></div>
            <span className="text-xs text-gray-300">ou</span>
            <div className="flex-1 h-px bg-gray-100"></div>
          </div>

          <button className="w-full border border-gray-100 rounded-xl py-2.5 text-sm text-gray-600 flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"/><path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.823l-4.04 3.067A11.965 11.965 0 0 0 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987Z"/><path fill="#4A90E2" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21Z"/><path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067Z"/></svg>
            Continuer avec Google
          </button>
        </div>
      </div>
    </div>
  )
}