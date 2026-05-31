import { useState, useEffect } from 'react'
import { Mic, MicOff, Video, VideoOff, ScreenShare, Hand, PhoneOff } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import ChatSidebar from '../components/chat/ChatSidebar'
import PollPopup from '../components/meeting/PollPopup'
import clsx from 'clsx'

const SESSION_ID = 'session_001'

export default function MeetingPage() {
  const [micOn, setMicOn] = useState(true)
  const [camOn, setCamOn] = useState(true)
  const [showPoll, setShowPoll] = useState(false)
  const [duration, setDuration] = useState(0)

  // Afficher un poll toutes les 15 min (ici toutes les 10s pour le test)
  useEffect(() => {
    const timer = setInterval(() => {
      setDuration(d => d + 1)
    }, 1000)
    const pollTimer = setInterval(() => setShowPoll(true), 10000)
    return () => { clearInterval(timer); clearInterval(pollTimer) }
  }, [])

  const formatDuration = (s) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0')
    const sec = (s % 60).toString().padStart(2, '0')
    return `${m}:${sec}`
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Navbar isLive duration={formatDuration(duration)} participants={6} role="student" userName="Eya" />

      <div className="flex flex-1 overflow-hidden">
        {/* Zone Jitsi */}
        <div className="flex-1 flex flex-col p-4 gap-3">
          {/* Jitsi Frame */}
          <div className="flex-1 bg-gray-900 rounded-2xl overflow-hidden relative min-h-0">
            <iframe
              src={`https://meet.jit.si/edura-${SESSION_ID}#config.prejoinPageEnabled=false&config.startWithAudioMuted=true`}
              allow="camera; microphone; fullscreen; display-capture"
              className="w-full h-full border-0"
              title="Edura Meeting"
            />
            {showPoll && (
              <PollPopup
                question="Tu suis toujours ?"
                onAnswer={(val) => console.log('Poll answer:', val)}
                onClose={() => setShowPoll(false)}
              />
            )}
          </div>

          {/* Controls */}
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
            <button className="w-11 h-11 rounded-full border bg-white border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center">
              <Hand size={16} />
            </button>
            <button className="w-11 h-11 rounded-full bg-red-500 border border-red-500 text-white hover:bg-red-600 flex items-center justify-center">
              <PhoneOff size={16} />
            </button>
          </div>
        </div>

        {/* Sidebar Chat */}
        <div className="w-72 flex-shrink-0">
          <ChatSidebar mode="live" sessionId={SESSION_ID} />
        </div>
      </div>
    </div>
  )
}
