import { ShieldCheck, Scan, Keyboard, MousePointer2 } from 'lucide-react'
import StatusBadge from './StatusBadge'

/**
 * THE SIGNATURE ELEMENT of the app - this is where the three biometric
 * modules and the fused Trust Score will eventually render live.
 *
 * Props are OPTIONAL and default to placeholder/dummy values, matching
 * the brief exactly ("Face Score: ---", "Trust Score: ---"). Once the
 * real endpoints (/face-authenticate, /keystroke-authenticate,
 * /mouse-authenticate, /trust-score/:id) are wired up in authService.js,
 * pass real numbers here and the rings + colors update automatically -
 * no redesign needed.
 *
 *   <TrustScorePanel
 *     faceScore={0.96} keystrokeScore={0.89} mouseScore={0.91}
 *     overallScore={0.92} status="Verified"
 *   />
 */
function scoreToTone(score) {
  if (score === null || score === undefined) return 'pending'
  if (score >= 0.8) return 'verified'
  if (score >= 0.5) return 'warning'
  return 'danger'
}

function ScoreRing({ score, label, Icon }) {
  const pct = score === null || score === undefined ? 0 : Math.round(score * 100)
  const tone = scoreToTone(score)
  const ringColor = { pending: '#94a3b8', verified: '#16A34A', warning: '#F59E0B', danger: '#DC2626' }[tone]
  const circumference = 2 * Math.PI * 28

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`relative w-20 h-20 rounded-full ${tone === 'verified' ? 'animate-pulse-glow' : ''}`}>
        <svg viewBox="0 0 64 64" className="w-20 h-20 -rotate-90">
          <circle cx="32" cy="32" r="28" fill="none" stroke="#E2E8F0" strokeWidth="6" />
          <circle
            cx="32" cy="32" r="28" fill="none"
            stroke={ringColor} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (pct / 100) * circumference}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Icon className="w-4 h-4 text-navy-700 mb-0.5" />
          <span className="font-mono text-xs font-semibold text-navy-900">
            {score === null || score === undefined ? '---' : `${pct}%`}
          </span>
        </div>
      </div>
      <span className="text-xs font-medium text-slate-500">{label}</span>
    </div>
  )
}

export default function TrustScorePanel({
  faceScore = null,
  keystrokeScore = null,
  mouseScore = null,
  overallScore = null,
  status = 'Not Available',
}) {
  const overallTone = scoreToTone(overallScore)

  return (
    <div className="glass-card p-6 animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-brand-600" />
          <h3 className="font-display font-semibold text-navy-900">Authentication Status</h3>
        </div>
        <StatusBadge
          label={status}
          tone={overallTone === 'pending' ? 'pending' : overallTone}
        />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <ScoreRing score={faceScore} label="Face" Icon={Scan} />
        <ScoreRing score={keystrokeScore} label="Keystroke" Icon={Keyboard} />
        <ScoreRing score={mouseScore} label="Mouse" Icon={MousePointer2} />
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">Overall Trust Score</span>
        <span className="font-mono text-lg font-bold text-navy-900">
          {overallScore === null ? '---' : `${Math.round(overallScore * 100)}%`}
        </span>
      </div>
    </div>
  )
}
