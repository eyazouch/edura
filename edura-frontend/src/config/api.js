const ENV = import.meta.env

export const API_URLS = {
  AUTH:     ENV.VITE_AUTH     || 'http://localhost:8006',
  GROUP_B:  ENV.VITE_GROUP_B  || 'http://localhost:8002',
  GROUP_CG: ENV.VITE_GROUP_CG || 'http://localhost:8000',
  GROUP_D:  ENV.VITE_GROUP_D  || 'http://localhost:8003',
  GROUP_E:  ENV.VITE_GROUP_E  || 'http://localhost:8004',
  GROUP_F:  ENV.VITE_GROUP_F  || 'http://localhost:8005',
}

export const WS_URLS = {
  GROUP_CG: ENV.VITE_WS_CG || 'ws://localhost:8000',
  GROUP_B:  ENV.VITE_WS_B  || 'ws://localhost:8002',
}

export const ENDPOINTS = {
  // Auth
  LOGIN:        `${API_URLS.AUTH}/auth/login`,
  ME:           `${API_URLS.AUTH}/auth/me`,

  // Group B
  NOTES_LIVE:   (sid) => `${API_URLS.GROUP_B}/notes/live/${sid}`,
  EMOTIONS:     (sid) => `${API_URLS.GROUP_B}/emotions/${sid}`,
  TRANSCRIPT:   (sid) => `${API_URLS.GROUP_B}/transcript/${sid}`,

  // Group C+G (nous)
  CHAT_WS:      (mode, sid) => `${WS_URLS.GROUP_CG}/ws/${mode}/${sid}`,
  INGEST_FILE:  `${API_URLS.GROUP_CG}/ingest/file`,
  INGEST_LIVE:  `${API_URLS.GROUP_CG}/ingest/live`,
  CHAT_HISTORY: (sid) => `${API_URLS.GROUP_CG}/admin/history/${sid}`,

  // Group D
  POLLS_CREATE: `${API_URLS.GROUP_D}/polls`,
  POLLS_RESULTS:(sid) => `${API_URLS.GROUP_D}/polls/results/${sid}`,
  DASHBOARD:    (sid) => `${API_URLS.GROUP_D}/dashboard/live/${sid}`,

  // Group E
  WHITEBOARD:   `${API_URLS.GROUP_E}/whiteboard/upload`,

  // Group F
  SUMMARY:      (sid) => `${API_URLS.GROUP_F}/summary/${sid}`,
  REPORT:       (sid) => `${API_URLS.GROUP_F}/report/${sid}`,
}