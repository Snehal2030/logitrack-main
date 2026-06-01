import { useEffect, useState } from 'react'
import { Package, MapPin, Weight, Clock } from 'lucide-react'
import { shipmentAPI } from '../services/api'
import StatusBadge from '../components/StatusBadge'

const COLUMNS = [
  { key: 'Scheduled',        label: 'Scheduled',        accent: 'border-purple-500/40' },
  { key: 'In Transit',       label: 'In Transit',       accent: 'border-blue-500/40'   },
  { key: 'Out for Delivery', label: 'Out for Delivery', accent: 'border-amber-500/40'  },
  { key: 'Delivered',        label: 'Delivered',        accent: 'border-emerald-500/40'}
]

export default function Shipments() {
  const [shipments, setShipments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    shipmentAPI.getAll()
      .then(setShipments)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const moveCard = async (id, newStatus) => {
    try {
      const updated = await shipmentAPI.updateStatus(id, newStatus)
      setShipments(prev => prev.map(s => s.id === id ? updated : s))
    } catch (e) {
      alert('Failed to update status: ' + e.message)
    }
  }

  if (loading) return <div className="p-8 text-slate-400">Loading shipments…</div>
  if (error)   return <div className="p-8 text-red-400">Backend error: {error}</div>

  return (
    <div className="p-8 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {COLUMNS.map(col => {
          const items = shipments.filter(s => s.status === col.key)
          return (
            <div key={col.key} className={`glass rounded-2xl p-4 border-t-2 ${col.accent}`}>
              <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="text-sm font-semibold text-white">{col.label}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">{items.length}</span>
              </div>
              <div className="space-y-3 min-h-[200px]">
                {items.map(s => (
                  <div key={s.id} className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-3 hover:border-blue-500/40 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[11px] text-blue-300">{s.shipmentCode}</span>
                      <StatusBadge value={s.priority}/>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-300 mb-1">
                      <Package className="w-3 h-3 text-slate-500"/>{s.cargoType}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-300 mb-1">
                      <MapPin className="w-3 h-3 text-slate-500"/>{s.origin} → {s.destination}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 pt-2 border-t border-slate-700/40">
                      <span className="flex items-center gap-1"><Weight className="w-3 h-3"/>{Number(s.weightKg).toLocaleString('en-IN')} kg</span>
                      {s.eta && <span className="flex items-center gap-1"><Clock className="w-3 h-3"/>{new Date(s.eta).toLocaleDateString('en-IN',{day:'2-digit', month:'short'})}</span>}
                    </div>
                    {/* Move dropdown — works as quick action */}
                    <div className="mt-2">
                      <select
                        value={s.status}
                        onChange={e => moveCard(s.id, e.target.value)}
                        className="w-full text-[11px] bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-300 focus:outline-none focus:border-blue-500/50"
                      >
                        {COLUMNS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                ))}
                {items.length === 0 && (
                  <div className="text-xs text-slate-500 text-center py-8">No shipments</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
