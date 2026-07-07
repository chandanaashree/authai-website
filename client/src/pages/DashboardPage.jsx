import { Wallet, PiggyBank, Send, Bell, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import Card from '../components/Card'
import TrustScorePanel from '../components/TrustScorePanel'
import SpendingChart from '../components/SpendingChart'

const RECENT_TRANSACTIONS = [
  { id: 1, name: 'Amazon', date: 'Jul 6, 2026', amount: -1240, type: 'debit' },
  { id: 2, name: 'Salary Credit', date: 'Jul 1, 2026', amount: 62000, type: 'credit' },
  { id: 3, name: 'Electricity Bill', date: 'Jun 29, 2026', amount: -1850, type: 'debit' },
  { id: 4, name: 'Transfer to John', date: 'Jun 27, 2026', amount: -2000, type: 'debit' },
]

const NOTIFICATIONS = [
  'Your KYC verification is pending upload.',
  'A new device logged into your account.',
  'Quarterly statement is ready to download.',
]

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-navy-900">Welcome back</h1>
      <p className="text-slate-500 mt-1">Here's your account overview.</p>

      <div className="mt-8 grid lg:grid-cols-3 gap-6">
        {/* Left + center column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <Card title="Current Balance" icon={Wallet}>
              <p className="font-mono text-3xl font-bold text-navy-900">₹1,24,860.00</p>
              <p className="text-xs text-slate-400 mt-2">A/C 3624873707 · IFSC BANK0001234</p>
            </Card>
            <Card title="Savings Account" icon={PiggyBank}>
              <p className="font-mono text-3xl font-bold text-navy-900">₹3,45,200.00</p>
              <p className="text-xs text-trust-green mt-2 flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" /> +2.4% this month
              </p>
            </Card>
          </div>

          <Card title="Spending Analytics">
            <SpendingChart />
          </Card>

          <Card title="Recent Transactions">
            <div className="divide-y divide-slate-100">
              {RECENT_TRANSACTIONS.map((t) => (
                <div key={t.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${t.type === 'credit' ? 'bg-trust-green/10' : 'bg-slate-100'}`}>
                      {t.type === 'credit'
                        ? <ArrowDownRight className="w-4 h-4 text-trust-green" />
                        : <ArrowUpRight className="w-4 h-4 text-slate-500" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-navy-900">{t.name}</p>
                      <p className="text-xs text-slate-400">{t.date}</p>
                    </div>
                  </div>
                  <span className={`font-mono text-sm font-semibold ${t.amount > 0 ? 'text-trust-green' : 'text-navy-900'}`}>
                    {t.amount > 0 ? '+' : ''}₹{Math.abs(t.amount).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <TrustScorePanel /> {/* placeholders until AI modules connect */}

          <Card title="Quick Transfer" icon={Send}>
            <label className="text-xs font-medium text-slate-500 mb-1.5 block">Select beneficiary</label>
            <select className="input-field mb-3 text-sm">
              <option>Choose payee…</option>
            </select>
            <label className="text-xs font-medium text-slate-500 mb-1.5 block">Amount (₹)</label>
            <input className="input-field mb-4 text-sm" placeholder="0.00" />
            <button className="btn-primary w-full text-sm !py-2.5">Send transfer</button>
          </Card>

          <Card title="Notifications" icon={Bell}>
            <ul className="space-y-3">
              {NOTIFICATIONS.map((n, i) => (
                <li key={i} className="text-sm text-slate-600 pb-3 border-b border-slate-50 last:border-0 last:pb-0">{n}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
