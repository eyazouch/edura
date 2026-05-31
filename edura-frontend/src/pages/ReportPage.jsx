import { Download, Send, Users, TrendingUp, MessageSquare, AlertTriangle } from 'lucide-react'
import Navbar from '../components/layout/Navbar'

const METRICS = [
  { label: 'Compréhension globale', value: '78%', sub: '+5% vs séance 3', color: 'text-green-500' },
  { label: 'Taux de focus moyen', value: '72%', sub: '', color: 'text-blue-500' },
  { label: 'Questions posées', value: '14', sub: '', color: 'text-purple-500' },
  { label: 'Zones de confusion', value: '3', sub: '', color: 'text-amber-500' },
]

const TIMELINE = [
  { time: '10:00–10:30', text: 'Introduction CNN — engagement élevé (92%)', color: 'bg-green-400' },
  { time: '10:30–11:00', text: 'Backpropagation — confusion détectée (38%)', color: 'bg-amber-400' },
  { time: '11:00–11:42', text: 'RNN et fonctions d\'activation — bonne reprise (80%)', color: 'bg-green-400' },
]

const CONFUSION = [
  { topic: 'Backpropagation', pct: 38, color: '#f87171' },
  { topic: 'Gradient descent', pct: 22, color: '#fbbf24' },
  { topic: 'Pooling layers', pct: 15, color: '#fbbf24' },
]

const STUDENTS = [
  { name: 'Eya A.', initials: 'EA', bg: 'bg-blue-100', text: 'text-blue-700', comp: 92, focus: 88, q: 4, status: 'green' },
  { name: 'Sara B.', initials: 'SB', bg: 'bg-pink-100', text: 'text-pink-700', comp: 85, focus: 80, q: 2, status: 'green' },
  { name: 'Karim M.', initials: 'KM', bg: 'bg-yellow-100', text: 'text-yellow-700', comp: 61, focus: 55, q: 5, status: 'yellow' },
  { name: 'Lina T.', initials: 'LT', bg: 'bg-green-100', text: 'text-green-700', comp: 45, focus: 42, q: 8, status: 'red' },
]

export default function ReportPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar role="prof" userName="PR" />
      <div className="p-6 flex flex-col gap-5 max-w-5xl mx-auto w-full">

        {/* Header */}
        <div className="card p-5 flex items-center justify-between">
          <div>
            <h1 className="text-base font-medium text-gray-900">Rapport — Machine Learning, Séance 4</h1>
            <div className="flex gap-4 mt-1.5 text-xs text-gray-400">
              <span>Aujourd'hui, 10h00 – 11h42</span>
              <span>6 étudiants</span>
              <span>1h 42min</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary"><Download size={14} /> Export PDF</button>
            <button className="btn-primary"><Send size={14} /> Envoyer aux étudiants</button>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-3">
          {METRICS.map(({ label, value, sub, color }) => (
            <div key={label} className="card p-4">
              <div className={`text-2xl font-medium ${color}`}>{value}</div>
              <div className="text-xs text-gray-400 mt-1">{label}</div>
              {sub && <div className="text-xs text-green-500 mt-1">{sub}</div>}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Timeline */}
          <div className="card p-5">
            <h2 className="text-sm font-medium text-gray-700 mb-4">Timeline d'engagement</h2>
            <div className="flex flex-col gap-4">
              {TIMELINE.map(({ time, text, color }, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-2.5 h-2.5 rounded-full ${color} mt-0.5`}></div>
                    {i < TIMELINE.length - 1 && <div className="w-px flex-1 bg-gray-100 mt-1"></div>}
                  </div>
                  <div className="pb-2">
                    <div className="text-[10px] text-gray-400 mb-1">{time}</div>
                    <div className="text-xs text-gray-600 leading-relaxed">{text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Confusion */}
          <div className="card p-5">
            <h2 className="text-sm font-medium text-gray-700 mb-4">Zones de confusion</h2>
            <div className="flex flex-col gap-3">
              {CONFUSION.map(({ topic, pct, color }) => (
                <div key={topic} className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600">{topic}</span>
                    <span className="text-xs font-medium" style={{ color }}>{pct}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Students table */}
        <div className="card p-5">
          <h2 className="text-sm font-medium text-gray-700 mb-4">Performance par étudiant</h2>
          <table className="w-full text-xs">
            <thead>
              <tr className="text-gray-400 border-b border-gray-100">
                <th className="text-left pb-2 font-medium">Étudiant</th>
                <th className="text-left pb-2 font-medium">Compréhension</th>
                <th className="text-left pb-2 font-medium">Focus</th>
                <th className="text-left pb-2 font-medium">Questions</th>
                <th className="text-left pb-2 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody>
              {STUDENTS.map(({ name, initials, bg, text, comp, focus, q, status }) => (
                <tr key={name} className="border-b border-gray-50 last:border-0">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full ${bg} flex items-center justify-center text-[9px] font-medium ${text}`}>{initials}</div>
                      <span className="text-gray-700">{name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-gray-600">{comp}%</td>
                  <td className="py-3 text-gray-600">{focus}%</td>
                  <td className="py-3 text-gray-600">{q}</td>
                  <td className="py-3">
                    <div className={`w-2 h-2 rounded-full ${status === 'green' ? 'bg-green-400' : status === 'yellow' ? 'bg-yellow-400' : 'bg-red-400'}`}></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
