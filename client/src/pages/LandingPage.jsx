import { useNavigate } from 'react-router-dom'
import { Scan, Keyboard, MousePointer2, ShieldCheck, Lock, Activity, Eye } from 'lucide-react'
import PublicLayout from '../layouts/PublicLayout'
import TrustScorePanel from '../components/TrustScorePanel'
import ScrollReveal from '../components/ScrollReveal'

const FEATURES = [
  {
    icon: Scan,
    title: 'Facial Recognition',
    desc: 'Verifies you at login using a live face embedding, compared against your enrolled profile - no raw images stored.',
  },
  {
    icon: Keyboard,
    title: 'Keystroke Dynamics',
    desc: 'Learns the rhythm of how you type - dwell and flight times between keys - as a second, passive identity signal.',
  },
  {
    icon: MousePointer2,
    title: 'Mouse Dynamics',
    desc: 'Tracks natural movement patterns while you use the dashboard, quietly confirming it is still really you.',
  },
]

const ZERO_TRUST_POINTS = [
  {
    icon: Eye,
    title: 'Never trust, always verify',
    desc: 'A successful login is the start of verification, not the end of it. Every sensitive action re-checks your identity.',
  },
  {
    icon: Activity,
    title: 'Continuous, not one-time',
    desc: 'Your Trust Score updates throughout the session as behavioral signals stream in, instead of expiring only at logout.',
  },
  {
    icon: Lock,
    title: 'Risk-based access',
    desc: 'Low-risk actions need less proof. High-value transfers automatically demand a fresh, stronger verification.',
  },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-950" />
        {/* Ambient animated blobs - the one motion flourish outside the trust panel */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl animate-blob-delay" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up">
            <span className="section-label text-brand-400">Zero-Trust Banking</span>
            <h1 className="mt-4 font-display font-extrabold text-4xl md:text-5xl text-white leading-tight">
              Banking secured by <span className="text-brand-400">behavior</span>, not just passwords.
            </h1>
            <p className="mt-6 text-slate-300 text-lg leading-relaxed max-w-xl">
              AuthAI continuously verifies who you are using face, typing rhythm, and mouse
              movement - fused into one live Trust Score that follows you through every
              session, not just at the login screen.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button onClick={() => navigate('/register')} className="btn-primary">
                Open an account
              </button>
              <button onClick={() => navigate('/login')} className="btn-secondary !border-white/20 !text-white hover:!bg-white/5">
                Log in
              </button>
            </div>
          </div>

          {/* Live product demo moment - the signature element, reused from the dashboard */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <div className="absolute -inset-4 bg-brand-500/10 rounded-3xl blur-2xl" />
            <div className="relative">
              <TrustScorePanel
                faceScore={0.96}
                keystrokeScore={0.89}
                mouseScore={0.91}
                overallScore={0.92}
                status="Verified"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <ScrollReveal>
          <span className="section-label">How it works</span>
          <h2 className="mt-3 font-display font-bold text-3xl text-navy-900">Three signals, one identity</h2>
        </ScrollReveal>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <ScrollReveal key={title} delay={i * 100}>
              <div className="glass-card glass-card-hover p-8 border-slate-100 h-full">
                <div className="w-12 h-12 rounded-xl bg-brand-600/10 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-brand-600" />
                </div>
                <h3 className="font-display font-semibold text-lg text-navy-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* About AuthAI */}
      <section id="about" className="bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <span className="section-label">About AuthAI</span>
            <h2 className="mt-3 font-display font-bold text-3xl text-navy-900">
              A capstone project rethinking what "logged in" means
            </h2>
            <p className="mt-6 text-slate-500 leading-relaxed">
              Most banking apps treat login as a single gate: pass it once, and you're trusted
              until you log out. AuthAI treats identity as something to keep proving, quietly,
              in the background - so a stolen password or an unlocked laptop isn't enough on
              its own to move money.
            </p>
            <p className="mt-4 text-slate-500 leading-relaxed">
              Built around three lightweight ML modules - face, keystroke, and mouse dynamics -
              feeding a single Trust Fusion Engine that decides, action by action, how much
              proof is enough.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <div className="glass-card p-8 bg-slate-50">
              <ShieldCheck className="w-10 h-10 text-brand-600 mb-4" />
              <p className="font-mono text-sm text-slate-600 leading-relaxed">
                {'{'} face_score: 0.96, keystroke_score: 0.89, mouse_score: 0.91, overall: 0.92, status: "Verified" {'}'}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Zero Trust */}
      <section id="zero-trust" className="max-w-7xl mx-auto px-6 py-24">
        <ScrollReveal>
          <span className="section-label">Why Zero Trust Banking?</span>
          <h2 className="mt-3 font-display font-bold text-3xl text-navy-900">
            Trust that decays, and has to be earned back
          </h2>
        </ScrollReveal>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {ZERO_TRUST_POINTS.map(({ icon: Icon, title, desc }, i) => (
            <ScrollReveal key={title} delay={i * 100}>
              <div className="p-6">
                <Icon className="w-6 h-6 text-brand-600 mb-4" />
                <h3 className="font-display font-semibold text-navy-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </PublicLayout>
  )
}
