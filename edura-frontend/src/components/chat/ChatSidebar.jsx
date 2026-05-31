import { useState, useRef, useEffect } from 'react'
import { Send, Brain, FileText, BarChart2, MessageCircle } from 'lucide-react'
import { useWebSocket } from '../../hooks/useWebSocket'
import clsx from 'clsx'

function ChatMessage({ msg }) {
  return (
    <div className={clsx('flex flex-col gap-1', msg.role === 'user' ? 'items-end' : 'items-start')}>
      <span className="text-[10px] text-gray-400 uppercase tracking-wide">
        {msg.role === 'user' ? 'Vous' : 'Assistant IA'}
      </span>
      <div className={clsx(
        'px-3 py-2 rounded-xl text-xs leading-relaxed max-w-[90%]',
        msg.role === 'user'
          ? 'bg-primary text-white rounded-br-sm'
          : 'bg-gray-50 text-gray-800 rounded-bl-sm border border-gray-100'
      )}>
        {msg.content}
        {msg.streaming && <span className="inline-block w-1 h-3 bg-gray-400 ml-1 animate-pulse rounded-sm"></span>}
      </div>
    </div>
  )
}

const TABS = [
  { id: 'chat', icon: MessageCircle, label: 'Chat' },
  { id: 'notes', icon: FileText, label: 'Notes' },
  { id: 'ai', icon: Brain, label: 'IA' },
  { id: 'stats', icon: BarChart2, label: 'Stats' },
]

export default function ChatSidebar({ mode = 'live', sessionId = 'default' }) {
  const [tab, setTab] = useState('chat')
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)
  const { messages, status, isStreaming, sendMessage } = useWebSocket(mode, sessionId)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!input.trim() || isStreaming) return
    sendMessage(input.trim())
    setInput('')
  }

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-100">
      <div className="flex border-b border-gray-100">
        {TABS.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={clsx('sidebar-tab', tab === id && 'active')}
          >
            <Icon size={14} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-gray-50">
        <div className={clsx(
          'w-1.5 h-1.5 rounded-full',
          status === 'connected' ? 'bg-green-400' :
          status === 'connecting' ? 'bg-yellow-400 animate-pulse' : 'bg-red-400'
        )}></div>
        <span className="text-[10px] text-gray-400">
          {status === 'connected' ? 'Connecté' : status === 'connecting' ? 'Connexion...' : 'Déconnecté'}
        </span>
      </div>

      {tab === 'chat' && (
        <>
          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-gray-300 gap-2">
                <Brain size={28} />
                <p className="text-xs text-center">Pose une question sur le cours</p>
              </div>
            )}
            {messages.map((msg, i) => <ChatMessage key={i} msg={msg} />)}
            <div ref={messagesEndRef} />
          </div>
          <div className="border-t border-gray-100 p-2.5 flex gap-2 items-center">
            <input
              className="flex-1 text-xs border border-gray-200 rounded-full px-3 py-2 outline-none focus:border-primary"
              placeholder="Poser une question..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button
              onClick={handleSend}
              disabled={isStreaming || !input.trim()}
              className="w-7 h-7 rounded-full bg-primary flex items-center justify-center disabled:opacity-40 flex-shrink-0"
            >
              <Send size={11} className="text-white" />
            </button>
          </div>
        </>
      )}

      {tab !== 'chat' && (
        <div className="flex-1 flex items-center justify-center text-gray-300 text-xs">
          Bientôt disponible
        </div>
      )}
    </div>
  )
}
