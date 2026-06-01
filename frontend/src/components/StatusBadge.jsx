const COLORS = {
  'In Transit':       'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'Idle':             'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'Maintenance':      'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'Active':           'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'On Leave':         'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'Inactive':         'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'Scheduled':        'bg-purple-500/15 text-purple-300 border-purple-500/30',
  'Out for Delivery': 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'Delivered':        'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Cancelled':        'bg-red-500/15 text-red-300 border-red-500/30',
  'Low':              'bg-slate-500/15 text-slate-300 border-slate-500/30',
  'Medium':           'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'High':             'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'Critical':         'bg-red-500/15 text-red-300 border-red-500/30'
}

export default function StatusBadge({ value }) {
  const cls = COLORS[value] || 'bg-slate-500/15 text-slate-300 border-slate-500/30'
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {value}
    </span>
  )
}
