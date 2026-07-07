import { useState, useRef } from 'react'
import { Keyboard, Check, RotateCcw } from 'lucide-react'

const PHRASE = '.tie5Roanl'

/**
 * Captures REAL keydown/keyup timing for the fixed phrase, matching the
 * 31-feature format server/ml/keystroke_features.py expects. Used for
 * both enrollment (samplesNeeded > 1) and login (samplesNeeded = 1).
 *
 * Each finished, valid attempt (typed exactly right, then Enter pressed)
 * produces one "sample": a list of {code, type, time} events, where
 * `time` is milliseconds from performance.now() - the same units the
 * backend's build_features_from_events() divides by 1000 to get seconds.
 *
 * Any backspace/correction mid-attempt aborts that attempt (the timing
 * would no longer reflect one clean typing rhythm) and the user retries
 * the same sample slot.
 */
export default function KeystrokeCapture({ samplesNeeded = 1, onComplete }) {
  const [value, setValue] = useState('')
  const [completed, setCompleted] = useState(0)
  const [error, setError] = useState('')
  const eventsRef = useRef([])
  const samplesRef = useRef([])

  const resetAttempt = (message = '') => {
    eventsRef.current = []
    setValue('')
    setError(message)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
      resetAttempt('Please retype without corrections - restarting this sample.')
      return
    }
    eventsRef.current.push({ code: e.code, type: 'down', time: performance.now() })
  }

  const handleKeyUp = (e) => {
    eventsRef.current.push({ code: e.code, type: 'up', time: performance.now() })

    if (e.code === 'Enter' || e.code === 'NumpadEnter') {
      const finalValue = e.target.value
      if (finalValue !== PHRASE) {
        resetAttempt(`Typed "${finalValue}" - must match "${PHRASE}" exactly. Try again.`)
        return
      }

      const sample = eventsRef.current.slice()
      samplesRef.current.push(sample)
      const newCompleted = samplesRef.current.length
      setCompleted(newCompleted)
      eventsRef.current = []
      setValue('')
      setError('')

      if (newCompleted >= samplesNeeded) {
        onComplete(samplesRef.current)
      }
    }
  }

  const done = completed >= samplesNeeded

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-medium text-navy-700">
        <Keyboard className="w-4 h-4 text-brand-600" />
        {samplesNeeded > 1
          ? `Typing sample ${Math.min(completed + 1, samplesNeeded)} of ${samplesNeeded}`
          : 'Type the phrase to verify it\'s you'}
      </div>

      {!done ? (
        <>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            placeholder={PHRASE}
            autoComplete="off"
            spellCheck={false}
            className="input-field font-mono"
          />
          <p className="text-xs text-slate-400">
            Type <span className="font-mono font-semibold text-navy-700">{PHRASE}</span> exactly (capital R), then press Enter.
          </p>
          {error && <p className="text-xs text-trust-red">{error}</p>}
          {samplesNeeded > 1 && (
            <div className="flex gap-1">
              {Array.from({ length: samplesNeeded }).map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full ${i < completed ? 'bg-trust-green' : 'bg-slate-200'}`}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="flex items-center gap-2 text-sm text-trust-green font-medium">
          <Check className="w-4 h-4" /> Capture complete
        </div>
      )}
    </div>
  )
}
