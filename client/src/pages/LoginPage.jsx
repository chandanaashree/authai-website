import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Scan, MousePointer2 } from 'lucide-react'
import PublicLayout from '../layouts/PublicLayout'
import StatusBadge from '../components/StatusBadge'
import KeystrokeCapture from '../components/KeystrokeCapture'
import { useAuth } from '../hooks/useAuth'
import { loginUser, authenticateKeystroke } from '../services/authService'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ username: '', password: '' })
  const [step, setStep] = useState('credentials') // 'credentials' | 'keystroke' | 'result'
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [keystrokeResult, setKeystrokeResult] = useState(null)

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleCredentialsSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await loginUser(form)
      setStep('keystroke')
    } catch (err) {
      setError(err?.response?.data?.error || 'Invalid username or password.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleKeystrokeComplete = async (samples) => {
    const events = samples[0]
    try {
      const result = await authenticateKeystroke(form.username, events)
      setKeystrokeResult(result)
      setStep('result')

      // ALLOW or CHALLENGE both proceed to the dashboard for this demo;
      // only a clear Rejected blocks access. Wire the Trust Engine's
      // full allow/otp/deny logic here once face + mouse are connected too.
      if (result.status !== 'Rejected') {
        login({ username: form.username })
        setTimeout(() => navigate('/dashboard'), 900)
      }
    } catch (err) {
      setError(err?.response?.data?.error || 'Keystroke verification failed.')
      setStep('result')
      setKeystrokeResult({ score: 0, status: 'Rejected' })
    }
  }

  const statusTone = (status) => {
    if (status === 'Verified') return 'verified'
    if (status === 'Challenge') return 'warning'
    if (status === 'Rejected') return 'danger'
    return 'pending'
  }

  return (
    <PublicLayout>
      <section className="max-w-md mx-auto px-6 py-16">
        <span className="section-label">Welcome back</span>
        <h1 className="mt-2 font-display font-bold text-3xl text-navy-900">Log in to AuthAI</h1>

        <div className="mt-10 glass-card p-8 space-y-5">
          {step === 'credentials' && (
            <form onSubmit={handleCredentialsSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-medium text-navy-700 mb-1.5 block">Username</label>
                <input name="username" value={form.username} onChange={handleChange} required className="input-field" placeholder="janedoe" />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-700 mb-1.5 block">Password</label>
                <input type="password" name="password" value={form.password} onChange={handleChange} required className="input-field" placeholder="••••••••" />
              </div>
              {error && <p className="text-sm text-trust-red">{error}</p>}
              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {submitting ? 'Checking…' : 'Continue'}
              </button>
            </form>
          )}

          {step === 'keystroke' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-500">Password correct. Now confirm it's really you:</p>
              <KeystrokeCapture samplesNeeded={1} onComplete={handleKeystrokeComplete} />
              {error && <p className="text-sm text-trust-red">{error}</p>}
            </div>
          )}

          {step === 'result' && keystrokeResult && (
            <div className="space-y-3 text-center py-4">
              <p className="font-mono text-2xl font-bold text-navy-900">
                {Math.round(keystrokeResult.score * 100)}%
              </p>
              <StatusBadge label={keystrokeResult.status} tone={statusTone(keystrokeResult.status)} />
              <p className="text-sm text-slate-500">
                {keystrokeResult.status === 'Rejected'
                  ? 'Typing rhythm did not match this account. Access denied.'
                  : 'Redirecting to your dashboard…'}
              </p>
              {keystrokeResult.status === 'Rejected' && (
                <button onClick={() => setStep('credentials')} className="btn-secondary w-full">
                  Try again
                </button>
              )}
            </div>
          )}

          {/* Face + Mouse are still placeholders */}
          {step !== 'result' && (
            <div className="pt-5 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                <div className="flex items-center gap-3">
                  <Scan className="w-4 h-4 text-slate-400" />
                  <span className="text-sm font-medium text-navy-700">Face Authentication</span>
                </div>
                <StatusBadge label="Pending" tone="pending" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                <div className="flex items-center gap-3">
                  <MousePointer2 className="w-4 h-4 text-slate-400" />
                  <span className="text-sm font-medium text-navy-700">Mouse Authentication</span>
                </div>
                <StatusBadge label="Pending" tone="pending" />
              </div>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  )
}
