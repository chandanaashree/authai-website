import DashboardLayout from '../layouts/DashboardLayout'
import Card from '../components/Card'
import { CreditCard } from 'lucide-react'

export default function AccountDetailsPage() {
  const rows = [
    ['Account Number', '3624873707'],
    ['IFSC Code', 'BANK0001234'],
    ['Account Type', 'Savings'],
    ['Branch', 'MG Road, Bengaluru'],
    ['Account Status', 'Active'],
  ]
  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-navy-900">Account Details</h1>
      <p className="text-slate-500 mt-1">Your account information at a glance.</p>

      <div className="mt-8 max-w-xl">
        <Card title="Account Summary" icon={CreditCard}>
          <dl className="divide-y divide-slate-100">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-center justify-between py-3">
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="text-sm font-mono font-medium text-navy-900">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </DashboardLayout>
  )
}
