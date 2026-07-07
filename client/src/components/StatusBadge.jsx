// Small pill used for statuses across the app: "Pending", "Verified",
// "Completed", "Not Available", etc. Color derives from `tone`.
const TONES = {
  pending: { bg: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400' },
  verified: { bg: 'bg-trust-green/10 text-trust-green', dot: 'bg-trust-green' },
  warning: { bg: 'bg-trust-amber/10 text-trust-amber', dot: 'bg-trust-amber' },
  danger: { bg: 'bg-trust-red/10 text-trust-red', dot: 'bg-trust-red' },
  info: { bg: 'bg-brand-500/10 text-brand-600', dot: 'bg-brand-500' },
}

export default function StatusBadge({ label, tone = 'pending' }) {
  const { bg, dot } = TONES[tone]
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold font-mono ${bg}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  )
}
