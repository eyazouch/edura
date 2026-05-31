import { Brain, Calendar, Clock, User, FileText, Youtube, BookOpen, CheckCircle, AlertCircle } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import ChatSidebar from '../components/chat/ChatSidebar'

const TOPICS = [
  { name: 'Réseaux de neurones convolutifs (CNN)', status: 'ok' },
  { name: 'Backpropagation', status: 'warn' },
  { name: 'Réseaux récurrents (RNN)', status: 'ok' },
  { name: 'Fonctions d\'activation', status: 'ok' },
]

const KEYPOINTS = [
  'Le CNN utilise des filtres convolutifs pour détecter les patterns visuels.',
  'La backpropagation calcule le gradient de chaque couche de façon récursive.',
  'Le RNN possède une mémoire interne pour traiter des séquences de données.',
]

const RESOURCES = [
  { icon: FileText, name: 'Résumé du cours', type: 'PDF généré par IA', color: 'text-blue-500' },
  { icon: Youtube, name: 'CNN expliqué en 5min', type: 'Vidéo recommandée', color: 'text-red-500' },
  { icon: BookOpen, name: 'Exercices backprop', type: 'À pratiquer', color: 'text-green-500' },
]

export default function PostMeetingPage() {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Navbar role="student" userName="EA" />
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-4">

          {/* Course header */}
          <div className="card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center flex-shrink-0">
              <Brain size={22} className="text-primary" />
            </div>
            <div className="flex-1">
              <h1 className="text-base font-medium text-gray-900">Machine Learning — Séance 4</h1>
              <div className="flex gap-4 mt-1.5">
                {[
                  { icon: Calendar, text: "Aujourd'hui, 10h00" },
                  { icon: Clock, text: '1h 42min' },
                  { icon: User, text: 'Prof. Rami' },
                ].map(({ icon: Icon, text }) => (
                  <span key={text} className="flex items-center gap-1 text-xs text-gray-400">
                    <Icon size={11} /> {text}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-medium text-green-500">78%</div>
              <div className="text-xs text-gray-400">Compréhension</div>
            </div>
          </div>

          {/* Topics */}
          <div className="card p-5">
            <h2 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
              <FileText size={14} className="text-primary" /> Sujets abordés
            </h2>
            <div className="flex flex-col gap-3">
              {TOPICS.map(({ name, status }) => (
                <div key={name} className="flex items-center gap-3">
                  {status === 'ok'
                    ? <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                    : <AlertCircle size={14} className="text-amber-500 flex-shrink-0" />
                  }
                  <span className="text-sm text-gray-700 flex-1">{name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    status === 'ok' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {status === 'ok' ? 'Compris' : 'À revoir'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key points */}
          <div className="card p-5">
            <h2 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
              <Brain size={14} className="text-primary" /> Points clés
            </h2>
            <div className="flex flex-col gap-2">
              {KEYPOINTS.map((kp, i) => (
                <div key={i} className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3 border-l-2 border-primary/30 leading-relaxed">
                  {kp}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar — Chat + Resources */}
        <div className="w-72 flex flex-col border-l border-gray-100">
          <div className="flex-1 overflow-hidden">
            <ChatSidebar mode="offline" sessionId="session_001" />
          </div>
          <div className="bg-white border-t border-gray-100 p-3">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">Ressources</p>
            <div className="flex flex-col gap-1.5">
              {RESOURCES.map(({ icon: Icon, name, type, color }) => (
                <div key={name} className="flex items-center gap-2.5 p-2 rounded-lg border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors">
                  <Icon size={14} className={color} />
                  <div>
                    <div className="text-xs font-medium text-gray-700">{name}</div>
                    <div className="text-[10px] text-gray-400">{type}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
