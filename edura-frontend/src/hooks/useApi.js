import { useState, useCallback } from 'react'
import axios from 'axios'

export function useApi(url, options = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetch = useCallback(async (body) => {
    setLoading(true)
    setError(null)
    try {
      const res = await axios({ url, ...options, data: body })
      setData(res.data)
      return res.data
    } catch (e) {
      setError(e.response?.data?.detail || 'Erreur serveur')
      return null
    } finally {
      setLoading(false)
    }
  }, [url])

  return { data, loading, error, fetch }
}

export function usePolling(url, interval = 5000) {
  const [data, setData] = useState(null)
  const intervalRef = useState(null)

  const start = useCallback(() => {
    const id = setInterval(async () => {
      try {
        const res = await axios.get(url)
        setData(res.data)
      } catch {}
    }, interval)
    intervalRef[1](id)
    return () => clearInterval(id)
  }, [url, interval])

  return { data, start }
}
