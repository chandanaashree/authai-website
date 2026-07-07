import { Users, ShieldAlert, FileText, Activity } from 'lucide-react'
import Card from '../components/Card'
import StatusBadge from '../components/StatusBadge'

// Standalone admin layout (intentionally not wrapped in the customer
// DashboardLayout/Sidebar - admins get their own simple shell).

const USERS = [
  { name: 'Chandana R', username: 'chandana', status: 'active' },
  { name: 'John Mathew', username: 'johnm', status: 'active' },
  { name: 'Alex Peters', username: 'alexp', status: 'suspended' },
]

const FRAUD_ALERTS = [
  { user: 'alexp', detail: 'Mouse dynamics deviation during ₹45,000 transfer', severity: 'danger' },
  { user: 'johnm', detail: 'Login from new device, OTP required', severity: 'warning' },
]

const AUTH_LOGS = [
  { user: 'chandana', time: '2026-07-07 04:57', face: 96, keystroke: 89, mouse: 91, overall: 92 },
  { user: 'johnm', time: '2026-07-07 03:12', face: 88, keystroke: 65, mouse: 58, overall: 71 },
  { user: 'alexp', time: '2026-07-06 22:40', face: 40, keystroke: 35, mouse: 30, overall: 35 },
]

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-navy-950 text-white px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2 font-display font-bold text-lg">
          <ShieldAlert className="w-5 h-5 text-brand-500" /> AuthAI Admin
        </div>
        <span className="text-xs font-mono text-slate-400">Placeholder data - demo only</span>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-10 space-y-8">
        <div className="grid sm:grid-cols-3 gap-6">
          <Card title="Total Users" icon={Users}>
            <p className="font-mono text-3xl font-bold text-navy-900">1,284</p>
          </Card>
          <Card title="Active Fraud Alerts" icon={ShieldAlert}>
            <p className="font-mono text-3xl font-bold text-trust-red">{FRAUD_ALERTS.length}</p>
          </Card>
          <Card title="Transactions Today" icon={Activity}>
            <p className="font-mono text-3xl font-bold text-navy-900">342</p>
          </Card>
        </div>

        <Card title="User Management" icon={Users}>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400 border-b border-slate-100">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Username</th>
                <th className="pb-3 font-medium">Account Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {USERS.map((u) => (
                <tr key={u.username}>
                  <td className="py-3 text-navy-700">{u.name}</td>
                  <td className="py-3 font-mono text-navy-700">{u.username}</td>
                  <td className="py-3"><StatusBadge label={u.status} tone={u.status === 'active' ? 'verified' : 'danger'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="Fraud Alerts" icon={ShieldAlert}>
          <div className="divide-y divide-slate-100">
            {FRAUD_ALERTS.map((a, i) => (
              <div key={i} className="py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-navy-900">{a.user}</p>
                  <p className="text-xs text-slate-400">{a.detail}</p>
                </div>
                <StatusBadge label="review" tone={a.severity} />
              </div>
            ))}
          </div>
        </Card>

        <Card title="Authentication Logs" icon={FileText}>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400 border-b border-slate-100">
                <th className="pb-3 font-medium">User</th>
                <th className="pb-3 font-medium">Time</th>
                <th className="pb-3 font-medium">Face</th>
                <th className="pb-3 font-medium">Keystroke</th>
                <th className="pb-3 font-medium">Mouse</th>
                <th className="pb-3 font-medium">Overall</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-mono">
              {AUTH_LOGS.map((l, i) => (
                <tr key={i}>
                  <td className="py-3 text-navy-700">{l.user}</td>
                  <td className="py-3 text-slate-400 text-xs">{l.time}</td>
                  <td className="py-3">{l.face}%</td>
                  <td className="py-3">{l.keystroke}%</td>
                  <td className="py-3">{l.mouse}%</td>
                  <td className="py-3 font-semibold text-navy-900">{l.overall}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </main>
    </div>
  )
}
