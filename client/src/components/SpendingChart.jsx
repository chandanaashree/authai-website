import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Placeholder spending data - replace with real transaction aggregates
// once the transactions API returns real data.
const data = [
  { month: 'Jan', spend: 4200 },
  { month: 'Feb', spend: 3100 },
  { month: 'Mar', spend: 5300 },
  { month: 'Apr', spend: 2800 },
  { month: 'May', spend: 6100 },
  { month: 'Jun', spend: 4700 },
]

export default function SpendingChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B4FD8" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#1B4FD8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 13 }}
            formatter={(value) => [`₹${value.toLocaleString()}`, 'Spend']}
          />
          <Area type="monotone" dataKey="spend" stroke="#1B4FD8" strokeWidth={2} fill="url(#spendGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
