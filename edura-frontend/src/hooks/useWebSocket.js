import { useEffect, useRef, useState, useCallback } from 'react'
import { ENDPOINTS } from '../config/api'

export function useWebSocket(mode, sessionId) {
  const [messages, setMessages] = useState([])
  const [status, setStatus] = useState('disconnected')
  const [isStreaming, setIsStreaming] = useState(false)
  const socketRef = useRef(null)
  const streamingMsgRef = useRef('')

  const connect = useCallback(() => {
    if (!sessionId) return
    setStatus('connecting')
    const ws = new WebSocket(ENDPOINTS.CHAT_WS(mode, sessionId))
    socketRef.current = ws

    ws.onopen = () => setStatus('connected')
    ws.onclose = () => setStatus('disconnected')
    ws.onerror = () => setStatus('error')

    ws.onmessage = (e) => {
      const data = JSON.parse(e.data)
      if (data.type === 'start') {
        setIsStreaming(true)
        streamingMsgRef.current = ''
        setMessages(prev => [...prev, { role: 'assistant', content: '', streaming: true }])
      } else if (data.type === 'chunk') {
        streamingMsgRef.current += data.content
        setMessages(prev => prev.map((m, i) =>
          i === prev.length - 1 && m.streaming
            ? { ...m, content: streamingMsgRef.current }
            : m
        ))
      } else if (data.type === 'end') {
        setIsStreaming(false)
        setMessages(prev => prev.map((m, i) =>
          i === prev.length - 1 && m.streaming
            ? { ...m, streaming: false }
            : m
        ))
      }
    }
  }, [mode, sessionId])

  useEffect(() => {
    connect()
    return () => socketRef.current?.close()
  }, [connect])

  const sendMessage = useCallback((text) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      setMessages(prev => [...prev, { role: 'user', content: text }])
      socketRef.current.send(text)
    }
  }, [])

  return { messages, status, isStreaming, sendMessage, connect }
}
