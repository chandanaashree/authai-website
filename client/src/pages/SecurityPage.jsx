import DashboardLayout from '../layouts/DashboardLayout'
import Card from '../components/Card'
import { ShieldCheck, Activity, Lock, Fingerprint } from 'lucide-react'

const TOPICS = [
  {
    icon: ShieldCheck,
    title: 'Zero Trust Security',
    body: 'AuthAI never assumes a session is safe just because a login succeeded. Every sensitive action - viewing statements, transferring funds, changing profile details - is checked against your current Trust Score, not just your login state.',
  },
  {
    icon: Activity,
    title: 'Continuous Authentication',
    body: 'While you use the dashboard, keystroke and mouse behavior are quietly analyzed in the background. If your Trust Score drops mid-session, AuthAI can request step-up verification or lock the session automatically, without waiting for you to log out and back in.',
  },
  {
    icon: Fingerprint,
    title: 'Behavioral Biometrics',
    body: 'Unlike a password, your typing rhythm and mouse movement are difficult to copy or hand over. AuthAI combines three independent signals - face, keystroke, and mouse - so a single compromised factor is not enough to fully impersonate you.',
  },
  {
    icon: Lock,
    title: 'Privacy Protection',
    body: 'Raw biometric data (photos, precise coordinate logs) is never stored long-term. Only mathematical templates - embeddings and statistical feature vectors - are kept, and only for the purpose of comparing future attempts against your enrolled profile.',
  },
]

export default function SecurityPage() {
  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-navy-900">Security</h1>
      <p className="text-slate-500 mt-1">How AuthAI protects your account.</p>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        {TOPICS.map(({ icon: Icon, title, body }) => (
          <Card key={title}>
            <div className="w-10 h-10 rounded-xl bg-brand-600/10 flex items-center justify-center mb-4">
              <Icon className="w-5 h-5 text-brand-600" />
            </div>
            <h3 className="font-display font-semibold text-navy-900 mb-2">{title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{body}</p>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
