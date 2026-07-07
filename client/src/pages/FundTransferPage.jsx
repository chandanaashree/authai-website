import { useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import Card from '../components/Card'
import { Send } from 'lucide-react'

export default function FundTransferPage() {
  const [amount, setAmount] = useState('')
  const isHighValue = Number(amount) >= 10000

  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-navy-900">Fund Transfer</h1>
      <p className="text-slate-500 mt-1">Send money to a saved beneficiary.</p>

      <div className="mt-8 max-w-xl">
        <Card title="Quick Transfer" icon={Send}>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-navy-700 mb-1.5 block">Beneficiary</label>
              <select className="input-field"><option>Choose payee…</option></select>
            </div>
            <div>
              <label className="text-sm font-medium text-navy-700 mb-1.5 block">Amount (₹)</label>
              <input value={amount} onChange={(e) => setAmount(e.target.value)} className="input-field" placeholder="0.00" />
            </div>
            <div>
              <label className="text-sm font-medium text-navy-700 mb-1.5 block">Remarks (optional)</label>
              <input className="input-field" placeholder="e.g. Rent, July" />
            </div>

            {isHighValue && (
              <p className="text-xs text-trust-amber bg-trust-amber/10 rounded-lg px-3 py-2">
                Transfers above ₹10,000 will require step-up verification (fresh face check + OTP)
                once the Trust Engine is connected.
              </p>
            )}

            <button className="btn-primary w-full">Confirm transfer</button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
