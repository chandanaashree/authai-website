import { useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import Card from '../components/Card'
import StatusBadge from '../components/StatusBadge'
import { Download } from 'lucide-react'

const TRANSACTIONS = [
  { date: '7/6/2026', type: 'Debit Card', status: 'completed', amount: 1240 },
  { date: '7/1/2026', type: 'Salary Credit', status: 'completed', amount: 62000 },
  { date: '6/29/2026', type: 'Bill Payment', status: 'completed', amount: 1850 },
  { date: '6/27/2026', type: 'Transfer', status: 'completed', amount: 2000 },
  { date: '6/20/2026', type: 'Transfer', status: 'flagged', amount: 15000 },
]

export default function TransactionsPage() {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-navy-900">Transaction History</h1>
          <p className="text-slate-500 mt-1">View and download your statements.</p>
        </div>
        <button className="btn-primary text-sm !py-2.5">
          <Download className="w-4 h-4" /> Download PDF
        </button>
      </div>

      <Card className="mt-6">
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1.5 block">Start Date</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="input-field text-sm" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1.5 block">End Date</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="input-field text-sm" />
          </div>
          <button onClick={() => { setStartDate(''); setEndDate('') }} className="btn-secondary text-sm !py-2.5">
            Clear filters
          </button>
        </div>
      </Card>

      <Card className="mt-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100">
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Type</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {TRANSACTIONS.map((t, i) => (
              <tr key={i}>
                <td className="py-3 text-navy-700">{t.date}</td>
                <td className="py-3 text-navy-700">{t.type}</td>
                <td className="py-3">
                  <StatusBadge label={t.status} tone={t.status === 'completed' ? 'verified' : 'warning'} />
                </td>
                <td className="py-3 text-right font-mono font-medium text-navy-900">₹{t.amount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </DashboardLayout>
  )
}
