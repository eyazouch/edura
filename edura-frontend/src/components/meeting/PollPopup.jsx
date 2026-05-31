import { useState } from 'react'
import { HelpCircle, X } from 'lucide-react'
import clsx from 'clsx'

const OPTIONS = [
  { label: 'Oui, clair !', value: 'yes', color: 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100' },
  { label: 'Pas trop', value: 'maybe', color: 'bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100' },
  { label: 'Perdu...', value: 'no', color: 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100' },
]

export default function PollPopup({ question = 'Tu suis toujours ?', onAnswer, onClose }) {
  const [selected, setSelected] = useState(null)

  const handleAnswer = (val) => {
    setSelected(val)
    setTimeout(() => { onAnswer?.(val); onClose?.() }, 600)
  }

  return (
    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-white rounded-2xl border border-gray-100 shadow-lg p-4 w-72 z-20">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <HelpCircle size={15} className="text-amber-500" />
          <span className="text-sm font-medium text-gray-800">{question}</span>
        </div>
        <button onClick={onClose} className="text-gray-300 hover:text-gray-500">
          <X size={14} />
        </button>
      </div>
      <div className="flex gap-2">
        {OPTIONS.map(opt => (
          <button
            key={opt.value}
            onClick={() => handleAnswer(opt.value)}
            className={clsx(
              'flex-1 py-2 rounded-lg border text-xs font-medium transition-all',
              opt.color,
              selected === opt.value && 'ring-2 ring-offset-1 ring-primary scale-95'
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
