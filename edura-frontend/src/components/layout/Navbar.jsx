import { Video, Clock, Users, LogOut } from 'lucide-react'

export default function Navbar({ isLive, duration, participants, role, userName }) {
  return (
    <nav className="bg-white border-b border-gray-100 h-13 px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-primary"></div>
        <span className="font-display text-lg text-gray-900">Edura</span>
      </div>

      <div className="flex items-center gap-3">
        {isLive && (
          <div className="badge-live">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
            En direct
          </div>
        )}
        {duration && (
          <div className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100">
            <Clock size={11} /> {duration}
          </div>
        )}
        {participants && (
          <div className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100">
            <Users size={11} /> {participants}
          </div>
        )}
        {role && (
          <div className="text-xs bg-primary-light text-primary px-2.5 py-1 rounded-full font-medium">
            {role === 'prof' ? 'Professeur' : 'Étudiant'}
          </div>
        )}
        {userName && (
          <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center text-xs font-medium text-primary">
            {userName.slice(0,2).toUpperCase()}
          </div>
        )}
      </div>
    </nav>
  )
}
