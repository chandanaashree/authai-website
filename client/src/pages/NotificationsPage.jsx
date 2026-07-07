import DashboardLayout from '../layouts/DashboardLayout'
import Card from '../components/Card'
import StatusBadge from '../components/StatusBadge'
import { Bell } from 'lucide-react'

const NOTIFS = [
  { text: 'Your KYC verification is pending upload.', tone: 'warning' },
  { text: 'A new device logged into your account.', tone: 'info' },
  { text: 'Quarterly statement is ready to download.', tone: 'verified' },
  { text: 'Unusual mouse activity detected during last session (demo).', tone: 'danger' },
]

export default function NotificationsPage() {
  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-navy-900">Notifications</h1>
      <p className="text-slate-500 mt-1">Account and security alerts.</p>

      <div className="mt-8 max-w-2xl">
        <Card title="All Notifications" icon={Bell}>
          <div className="divide-y divide-slate-100">
            {NOTIFS.map((n, i) => (
              <div key={i} className="py-4 flex items-center justify-between gap-4">
                <p className="text-sm text-navy-700">{n.text}</p>
                <StatusBadge label={n.tone === 'danger' ? 'alert' : n.tone} tone={n.tone} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
