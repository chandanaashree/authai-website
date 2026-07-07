import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Scan, MousePointer2, ArrowRight } from 'lucide-react'
import PublicLayout from '../layouts/PublicLayout'
import KeystrokeCapture from '../components/KeystrokeCapture'
import { registerUser, enrollKeystroke } from '../services/authService'

const initialForm = {
  fullName: '', email: '', mobile: '', username: '', password: '', confirmPassword: '',
}

const ENROLL_SAMPLES = 6

export default function RegisterPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState('details') // 'details' | 'keystroke' | 'done'
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [enrolling, setEnrolling] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleDetailsSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    try {
      await registerUser(form)
      setStep('keystroke')
    } catch (err) {
      setError(err?.response?.data?.error || 'Registration failed - that username or email may already be taken.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleKeystrokeComplete = async (samples) => {
    setEnrolling(true)
    setError('')
    try {
      // username doubles as the keystroke model's user_id - simple and
      // available immediately, no round-trip needed for the numeric id.
      await enrollKeystroke(form.username, samples)
      setStep('done')
    } catch (err) {
      setError(err?.response?.data?.error || 'Keystroke enrollment failed - please try again.')
    } finally {
      setEnrolling(false)
    }
  }

  return (
    <PublicLayout>
      <section className="max-w-3xl mx-auto px-6 py-16">
        <span className="section-label">Open an account</span>
        <h1 className="mt-2 font-display font-bold text-3xl text-navy-900">Create your AuthAI account</h1>
        <p className="mt-2 text-slate-500">
          {step === 'details' && 'Standard details first - biometric enrollment follows.'}
          {step === 'keystroke' && "Now let's learn your typing rhythm - this is a real, working biometric model."}
          {step === 'done' && "You're all set."}
        </p>

        {step === 'details' && (
          <form onSubmit={handleDetailsSubmit} className="mt-10 glass-card p-8 space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-medium text-navy-700 mb-1.5 block">Full name</label>
                <input name="fullName" value={form.fullName} onChange={handleChange} required className="input-field" placeholder="Jane Doe" />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-700 mb-1.5 block">Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required className="input-field" placeholder="jane@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-700 mb-1.5 block">Mobile number</label>
                <input name="mobile" value={form.mobile} onChange={handleChange} required className="input-field" placeholder="+91 90000 00000" />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-700 mb-1.5 block">Username</label>
                <input name="username" value={form.username} onChange={handleChange} required className="input-field" placeholder="janedoe" />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-700 mb-1.5 block">Password</label>
                <input type="password" name="password" value={form.password} onChange={handleChange} required className="input-field" placeholder="••••••••" />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-700 mb-1.5 block">Confirm password</label>
                <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required className="input-field" placeholder="••••••••" />
              </div>
            </div>

            {error && <p className="text-sm text-trust-red">{error}</p>}

            {/* Still-reserved placeholders for the other two modalities */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <h3 className="font-display font-semibold text-navy-900 text-sm">Other biometric enrollment</h3>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0">
                  <Scan className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-navy-800">Face Enrollment</p>
                  <p className="text-xs text-slate-400">Face enrollment will be integrated.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0">
                  <MousePointer2 className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-navy-800">Mouse Behavior Enrollment</p>
                  <p className="text-xs text-slate-400">Mouse behavior enrollment will be integrated.</p>
                </div>
              </div>
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full mt-2">
              {submitting ? 'Creating account…' : 'Continue to keystroke enrollment'}
              {!submitting && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
        )}

        {step === 'keystroke' && (
          <div className="mt-10 glass-card p-8 space-y-5">
            <p className="text-sm text-slate-500">
              Type the phrase below <strong className="text-navy-800">{ENROLL_SAMPLES} times</strong>, at your
              normal pace. This trains a real SVM model on your hold times and inter-key timing -
              the same pipeline used at login.
            </p>
            <KeystrokeCapture samplesNeeded={ENROLL_SAMPLES} onComplete={handleKeystrokeComplete} />
            {enrolling && <p className="text-sm text-brand-600">Training your keystroke model…</p>}
            {error && <p className="text-sm text-trust-red">{error}</p>}
          </div>
        )}

        {step === 'done' && (
          <div className="mt-10 glass-card p-8 text-center space-y-4">
            <p className="text-navy-800 font-medium">Account created and keystroke model trained.</p>
            <button onClick={() => navigate('/login')} className="btn-primary">
              Go to login
            </button>
          </div>
        )}
      </section>
    </PublicLayout>
  )
}
