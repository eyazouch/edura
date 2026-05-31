import { useState, useEffect } from 'react'
import { Users, TrendingUp, Clock, AlertTriangle, Lightbulb, BookOpen, Mic, MicOff, Video, VideoOff, ScreenShare, PhoneOff } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import clsx from 'clsx'

const SESSION_ID = 'session_001'

const EMOTIONS = [
  { label: 'Focus', pct: 72, color: '#4ade80' },
  { label: 'Confus', pct: 18, color: '#fbbf24' },
  { label: 'Perdu', pct: 10, color: '#f87171' },
]

const STUDENTS = [
  { name: 'Eya A.', initials: 'EA', bg: 'bg-blue-100', text: 'text-blue-700', status: 'green' },
  { name: 'Sara B.', initials: 'SB', bg: 'bg-pink-100', text: 'text-pink-700', status: 'green' },
  { name: 'Karim M.', initials: 'KM', bg: 'bg-yellow-100', text: 'text-yellow-700', status: 'yellow' },
  { name: 'Lina T.', initials: 'LT', bg: 'bg-green-100', text: 'text-green-700', status: 'red' },
]

export default function DashboardPage() {
  const [micOn, setMicOn] = useState(true)
  const [camOn, setCamOn] = useState(true)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setDuration(d => d + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatDuration = (s) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0')
    const sec = (s % 60).toString().padStart(2, '0')
    return `${m}:${sec}`
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Navbar isLive duration={formatDuration(duration)} participants={6} role="prof" userName="PR" />

      <div className="flex flex-1 overflow-hidden">

        {/* LEFT — Jitsi + controls */}
        <div className="flex flex-col w-[55%] p-4 gap-3 flex-shrink-0">

          {/* Jitsi — prof est host */}
          <div className="flex-1 bg-gray-900 rounded-2xl overflow-hidden relative min-h-0">
            <iframe
              src={`https://meet.jit.si/edura-${SESSION_ID}#config.prejoinPageEnabled=false&config.startWithAudioMuted=false&userInfo.displayName=Professeur`}
              allow="camera; microphone; fullscreen; display-capture"
              className="w-full h-full border-0"
              title="Edura Meeting — Prof"
            />
            {/* Badge host */}
            <div className="absolute top-3 left-3 bg-primary text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              Vous êtes l'hôte
            </div>
          </div>

          {/* Controls prof */}
          <div className="flex items-center justify-center gap-3">
            <button onClick={() => setMicOn(v => !v)} className={clsx(
              'w-11 h-11 rounded-full border flex items-center justify-center transition-all',
              micOn ? 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50' : 'bg-red-50 border-red-200 text-red-500'
            )}>
              {micOn ? <Mic size={16} /> : <MicOff size={16} />}
            </button>
            <button onClick={() => setCamOn(v => !v)} className={clsx(
              'w-11 h-11 rounded-full border flex items-center justify-center transition-all',
              camOn ? 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50' : 'bg-red-50 border-red-200 text-red-500'
            )}>
              {camOn ? <Video size={16} /> : <VideoOff size={16} />}
            </button>
            <button className="w-11 h-11 rounded-full border bg-white border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center">
              <ScreenShare size={16} />
            </button>
            <button className="w-11 h-11 rounded-full bg-red-500 text-white hover:bg-red-600 flex items-center justify-center">
              <PhoneOff size={16} />
            </button>
          </div>
        </div>

        {/* RIGHT — Stats + sidebar */}
        <div className="flex-1 flex overflow-hidden">

          {/* Stats panel */}
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Étudiants', value: '6', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
                { label: 'Compréhension', value: '78%', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50' },
                { label: 'Durée', value: formatDuration(duration), icon: Clock, color: 'text-purple-500', bg: 'bg-purple-50' },
                { label: 'Confusions', value: '3', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50' },
              ].map(({ label, value, icon: Icon, color, bg }) => (
                <div key={label} className="card p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-gray-400">{label}</span>
                    <div className={`w-6 h-6 rounded-lg ${bg} flex items-center justify-center`}>
                      <Icon size={11} className={color} />
                    </div>
                  </div>
                  <div className="text-xl font-medium text-gray-900">{value}</div>
                </div>
              ))}
            </div>

            {/* Emotions */}
            <div className="card p-3">
              <h3 className="text-xs font-medium text-gray-600 mb-3">Signaux émotionnels</h3>
              <div className="flex flex-col gap-2">
                {EMOTIONS.map(({ label, pct, color }) => (
                  <div key={label} className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-400 w-10">{label}</span>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }}></div>
                    </div>
                    <span className="text-[10px] font-medium text-gray-600 w-7 text-right">{pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Poll */}
            <div className="card p-3">
              <h3 className="text-xs font-medium text-gray-600 mb-3">Dernier poll</h3>
              <div className="flex flex-col gap-1.5">
                {[{l:'Oui',v:67,c:'#4ade80'},{l:'Pas trop',v:17,c:'#fbbf24'},{l:'Perdu',v:17,c:'#f87171'}].map(({l,v,c}) => (
                  <div key={l} className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-400 w-12 flex-shrink-0">{l}</span>
                    <div className="flex-1 h-4 bg-gray-100 rounded overflow-hidden">
                      <div className="h-full flex items-center px-1.5 rounded" style={{ width: `${v}%`, background: c }}>
                        <span className="text-white text-[9px] font-medium">{v}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hint */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Lightbulb size={12} className="text-amber-500" />
                <span className="text-xs font-medium text-amber-800">Suggestion IA</span>
              </div>
              <p className="text-xs text-amber-700 leading-relaxed">
                1 étudiant perdu sur la backpropagation. Ralentir sur ce point.
              </p>
            </div>

            {/* Transcript */}
            <div className="card p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <BookOpen size={12} className="text-primary" />
                <h3 className="text-xs font-medium text-gray-600">Transcription live</h3>
              </div>
              <div className="flex flex-col gap-1.5">
                {[
                  { time: '42:10', text: '...la backpropagation calcule le gradient de façon récursive.' },
                  { time: '41:52', text: 'Le CNN utilise des filtres convolutifs pour détecter les patterns.' },
                ].map(({ time, text }) => (
                  <div key={time} className="text-[10px] text-gray-500 bg-gray-50 rounded p-2 border-l-2 border-gray-200 leading-relaxed">
                    <span className="text-gray-300 block mb-0.5">{time}</span>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Students list */}
          <div className="w-44 bg-white border-l border-gray-100 p-3 flex flex-col gap-2 overflow-y-auto flex-shrink-0">
            <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">Étudiants</p>
            {STUDENTS.map(({ name, initials, bg, text, status }) => (
              <div key={name} className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full ${bg} flex items-center justify-center text-[9px] font-medium ${text} flex-shrink-0`}>{initials}</div>
                <span className="text-xs text-gray-600 flex-1 truncate">{name}</span>
                <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${status === 'green' ? 'bg-green-400' : status === 'yellow' ? 'bg-yellow-400' : 'bg-red-400'}`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}