import { useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import Card from '../components/Card'
import { User } from 'lucide-react'

export default function ProfilePage() {
  const [form, setForm] = useState({
    fullName: 'Chandana', phone: '', address: '', email: 'rchandana@gmail.com',
  })
  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-navy-900">My Profile</h1>
      <p className="text-slate-500 mt-1">Manage your personal information.</p>

      <div className="mt-8 max-w-2xl">
        <Card title="Personal Information" icon={User}>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-navy-700 mb-1.5 block">Full name</label>
              <input name="fullName" value={form.fullName} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium text-navy-700 mb-1.5 block">Phone number</label>
              <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="+91 90000 00000" />
            </div>
            <div>
              <label className="text-sm font-medium text-navy-700 mb-1.5 block">Mailing address</label>
              <input name="address" value={form.address} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium text-navy-700 mb-1.5 block">Email (read-only)</label>
              <input value={form.email} disabled className="input-field bg-slate-100 text-slate-400" />
            </div>
            <button className="btn-primary mt-2">Save changes</button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
