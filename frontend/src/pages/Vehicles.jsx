import { useEffect, useState } from 'react'
import { Truck, Fuel, MapPin, User } from 'lucide-react'
import { vehicleAPI } from '../services/api'
import StatusBadge from '../components/StatusBadge'

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    vehicleAPI.getAll()
      .then(setVehicles)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-8 text-slate-400">Loading vehicles…</div>
  if (error)   return <div className="p-8 text-red-400">Backend error: {error}</div>

  const fuelColor = (p) => p > 60 ? 'text-emerald-400' : p > 30 ? 'text-amber-400' : 'text-red-400'
  const fuelBarColor = (p) => p > 60 ? 'bg-emerald-500' : p > 30 ? 'bg-amber-500' : 'bg-red-500'

  return (
    <div className="p-8 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vehicles.map((v, i) => (
          <div key={v.id} className="glass rounded-2xl p-5 hover:border-blue-500/30 transition-all fade-in" style={{ animationDelay: `${i*40}ms` }}>
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 border border-blue-500/30 flex items-center justify-center">
                <Truck className="w-6 h-6 text-blue-400"/>
              </div>
              <StatusBadge value={v.status}/>
            </div>

            <h3 className="text-lg font-bold text-white font-mono tracking-tight">{v.vehicleNumber}</h3>
            <p className="text-xs text-slate-400 mb-4">{v.vehicleType} · {v.capacityTons}T capacity</p>

            <div className="space-y-3 pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-slate-500"/>
                <span className="text-slate-300">{v.driver?.name || 'Unassigned'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-slate-500"/>
                <span className="text-slate-300 truncate">{v.currentLocation || '—'}</span>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <Fuel className="w-3.5 h-3.5"/> Fuel Level
                  </span>
                  <span className={`font-semibold ${fuelColor(v.fuelPercentage)}`}>{v.fuelPercentage}%</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${fuelBarColor(v.fuelPercentage)} transition-all`} style={{ width: `${v.fuelPercentage}%` }}/>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
