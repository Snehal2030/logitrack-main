import { useEffect, useState } from 'react'
import { Star, Phone, Mail } from 'lucide-react'
import { driverAPI } from '../services/api'
import StatusBadge from '../components/StatusBadge'

const AVATAR_GRADIENTS = [
  'from-blue-500 to-purple-500',
  'from-emerald-500 to-blue-500',
  'from-amber-500 to-red-500',
  'from-pink-500 to-purple-500',
  'from-cyan-500 to-blue-500',
  'from-violet-500 to-pink-500',
  'from-emerald-500 to-teal-500',
  'from-orange-500 to-amber-500'
]

function initials(name = '') {
  return name.split(' ').filter(Boolean).slice(0,2).map(s => s[0]).join('').toUpperCase()
}

export default function Drivers() {
  const [drivers, setDrivers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    driverAPI.getAll()
      .then(setDrivers)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-8 text-slate-400">Loading drivers…</div>
  if (error)   return <div className="p-8 text-red-400">Backend error: {error}</div>

  return (
    <div className="p-8 fade-in">
      <div className="glass rounded-2xl p-5">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-white">Driver Roster</h3>
          <p className="text-xs text-slate-400">{drivers.length} drivers in your fleet</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-800">
                <th className="py-3 px-3 font-medium">Driver</th>
                <th className="py-3 px-3 font-medium">License No.</th>
                <th className="py-3 px-3 font-medium">Contact</th>
                <th className="py-3 px-3 font-medium">Trips</th>
                <th className="py-3 px-3 font-medium">Rating</th>
                <th className="py-3 px-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {drivers.map((d, i) => (
                <tr key={d.id} className="border-b border-slate-800/60 hover:bg-slate-800/30">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]} flex items-center justify-center text-white text-xs font-semibold shadow-lg`}>
                        {initials(d.name)}
                      </div>
                      <span className="text-slate-200 font-medium">{d.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 font-mono text-xs text-slate-400">{d.licenseNo}</td>
                  <td className="py-3 px-3">
                    <div className="flex flex-col gap-0.5 text-xs">
                      <span className="flex items-center gap-1.5 text-slate-300"><Phone className="w-3 h-3 text-slate-500"/>{d.phone}</span>
                      <span className="flex items-center gap-1.5 text-slate-400"><Mail className="w-3 h-3 text-slate-500"/>{d.email}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-300 font-semibold">{d.tripsCompleted}</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400"/>
                      <span className="text-slate-200 font-semibold">{d.rating?.toFixed(1)}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3"><StatusBadge value={d.status}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
