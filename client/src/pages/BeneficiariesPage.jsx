import { useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import Card from '../components/Card'
import { Users } from 'lucide-react'

const SAVED = [
  { name: 'John', account: '****8923', ifsc: 'BANK100024' },
]

export default function BeneficiariesPage() {
  const [form, setForm] = useState({ name: '', account: '', ifsc: '' })
  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-navy-900">Beneficiaries</h1>
      <p className="text-slate-500 mt-1">Manage the people you send money to.</p>

      <div className="mt-8 grid md:grid-cols-2 gap-6 max-w-3xl">
        <Card title="Add Beneficiary" icon={Users}>
          <div className="space-y-4">
            <input name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="Beneficiary name" />
            <input name="account" value={form.account} onChange={handleChange} className="input-field" placeholder="10 digit A/C no." />
            <input name="ifsc" value={form.ifsc} onChange={handleChange} className="input-field" placeholder="e.g. BANK0001234" />
            <button className="btn-primary w-full">Save beneficiary</button>
          </div>
        </Card>

        <Card title="Saved Beneficiaries">
          <div className="divide-y divide-slate-100">
            {SAVED.map((b) => (
              <div key={b.name} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium text-navy-900">{b.name}</p>
                  <p className="text-xs text-slate-400">{b.ifsc}</p>
                </div>
                <span className="font-mono text-sm text-slate-500">A/C: {b.account}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
