import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown, Truck, CheckCircle2, Clock, Users, MapPin } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { dashboardAPI, shipmentAPI } from '../services/api'
import StatusBadge from '../components/StatusBadge'

const KPI_DEFAULTS = [
  { key: 'activeVehicles',       label: 'Active Vehicles',   icon: Truck,        accent: 'from-blue-500/20 to-blue-500/0',       iconBg: 'bg-blue-500/15 text-blue-400',       trend: '+8.2%', up: true },
  { key: 'onTimeDeliveryPercent',label: 'On-Time Delivery',  icon: CheckCircle2, accent: 'from-emerald-500/20 to-emerald-500/0', iconBg: 'bg-emerald-500/15 text-emerald-400', trend: '+2.4%', up: true, suffix: '%' },
  { key: 'pendingShipments',     label: 'Pending Shipments', icon: Clock,        accent: 'from-amber-500/20 to-amber-500/0',     iconBg: 'bg-amber-500/15 text-amber-400',     trend: '-3.1%', up: false },
  { key: 'totalDrivers',         label: 'Total Drivers',     icon: Users,        accent: 'from-purple-500/20 to-purple-500/0',   iconBg: 'bg-purple-500/15 text-purple-400',   trend: '+1.8%', up: true }
]

// Mock truck positions for the "live map"
const TRUCK_POSITIONS = [
  { id: 1, x: 22, y: 35, label: 'MH-12-AB-1234' },
  { id: 2, x: 48, y: 22, label: 'MH-14-CD-5678' },
  { id: 3, x: 70, y: 48, label: 'MH-15-GH-3456' },
  { id: 4, x: 35, y: 65, label: 'DL-08-IJ-7890' },
  { id: 5, x: 82, y: 30, label: 'MH-12-OP-0123' },
  { id: 6, x: 58, y: 72, label: 'UP-32-QR-4567' }
]

export default function Dashboard() {
  const [stats, setStats] = useState({ activeVehicles: 0, onTimeDeliveryPercent: 0, pendingShipments: 0, totalDrivers: 0 })
  const [performance, setPerformance] = useState([])
  const [shipments, setShipments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([dashboardAPI.getStats(), dashboardAPI.getPerformance(), shipmentAPI.getAll()])
      .then(([s, p, sh]) => {
        setStats(s)
        setPerformance(p.map(x => ({
          date: new Date(x.recordDate).toLocaleDateString('en-IN', { weekday: 'short' }),
          onTime: x.onTimeDeliveries,
          delayed: x.delayedDeliveries
        })))
        setShipments(sh.slice(0, 8))
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-8 text-slate-400">Loading dashboard…</div>
  if (error)   return <div className="p-8 text-red-400">Could not reach backend at http://localhost:8080 — {error}</div>

  return (
    <div className="p-8 space-y-6 fade-in">
      {/* KPI cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_DEFAULTS.map((k, i) => {
          const Icon = k.icon
          const TrendIcon = k.up ? TrendingUp : TrendingDown
          const value = stats[k.key]
          return (
            <div key={k.key} className={`glass relative overflow-hidden rounded-2xl p-5 fade-in`} style={{ animationDelay: `${i * 80}ms` }}>
              <div className={`absolute inset-0 bg-gradient-to-br ${k.accent} pointer-events-none`} />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${k.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`inline-flex items-center gap-1 text-xs font-medium ${k.up ? 'text-emerald-400' : 'text-red-400'}`}>
                    <TrendIcon className="w-3 h-3" />
                    {k.trend}
                  </span>
                </div>
                <p className="text-3xl font-bold text-white tracking-tight">
                  {value}{k.suffix || ''}
                </p>
                <p className="text-xs text-slate-400 mt-1">{k.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Map + chart row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Live fleet map */}
        <div className="glass lg:col-span-2 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-white">Live Fleet Map</h3>
              <p className="text-xs text-slate-400">Real-time vehicle positions across India</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
              Live
            </span>
          </div>
          <div className="relative h-80 rounded-xl bg-gradient-to-br from-slate-900 via-slate-800/60 to-slate-900 border border-slate-700/50 overflow-hidden">
            {/* Decorative grid */}
            <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3B82F6" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
            {/* Decorative connecting lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="22" y1="35" x2="48" y2="22" stroke="#3B82F6" strokeWidth="0.15" strokeDasharray="0.5 0.5" opacity="0.5"/>
              <line x1="48" y1="22" x2="70" y2="48" stroke="#3B82F6" strokeWidth="0.15" strokeDasharray="0.5 0.5" opacity="0.5"/>
              <line x1="35" y1="65" x2="58" y2="72" stroke="#10B981" strokeWidth="0.15" strokeDasharray="0.5 0.5" opacity="0.5"/>
            </svg>
            {TRUCK_POSITIONS.map(t => (
              <div key={t.id} className="absolute group" style={{ left: `${t.x}%`, top: `${t.y}%`, transform: 'translate(-50%,-50%)' }}>
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-blue-500 blur-md opacity-50 pulse-dot" />
                  <div className="relative w-3 h-3 rounded-full bg-blue-400 ring-2 ring-blue-500/40" />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 mt-2 px-2 py-0.5 bg-slate-900/90 border border-slate-700 rounded text-[10px] text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  {t.label}
                </div>
              </div>
            ))}
            {/* Map labels */}
            <div className="absolute top-3 left-3 text-[10px] uppercase tracking-widest text-slate-500">North</div>
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[10px] text-slate-400">
              <MapPin className="w-3 h-3" />
              6 vehicles on route
            </div>
          </div>
        </div>

        {/* Performance chart */}
        <div className="glass rounded-2xl p-5">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-white">Delivery Performance</h3>
            <p className="text-xs text-slate-400">Last 7 days · on-time vs delayed</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performance}>
              <defs>
                <linearGradient id="onTimeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={0.5}/>
                  <stop offset="100%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="delayedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.4}/>
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false}/>
              <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false}/>
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }} labelStyle={{ color: '#E2E8F0' }}/>
              <Area type="monotone" dataKey="onTime" stroke="#10B981" strokeWidth={2} fill="url(#onTimeGrad)" name="On Time"/>
              <Area type="monotone" dataKey="delayed" stroke="#F59E0B" strokeWidth={2} fill="url(#delayedGrad)" name="Delayed"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent shipments table */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-white">Recent Shipments</h3>
            <p className="text-xs text-slate-400">Latest dispatches across your fleet</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-800">
                <th className="py-3 px-2 font-medium">Shipment ID</th>
                <th className="py-3 px-2 font-medium">Origin</th>
                <th className="py-3 px-2 font-medium">Destination</th>
                <th className="py-3 px-2 font-medium">Driver</th>
                <th className="py-3 px-2 font-medium">Status</th>
                <th className="py-3 px-2 font-medium">ETA</th>
              </tr>
            </thead>
            <tbody>
              {shipments.map(s => (
                <tr key={s.id} className="border-b border-slate-800/60 hover:bg-slate-800/30">
                  <td className="py-3 px-2 font-mono text-xs text-blue-300">{s.shipmentCode}</td>
                  <td className="py-3 px-2 text-slate-300">{s.origin}</td>
                  <td className="py-3 px-2 text-slate-300">{s.destination}</td>
                  <td className="py-3 px-2 text-slate-300">{s.driver?.name || '—'}</td>
                  <td className="py-3 px-2"><StatusBadge value={s.status}/></td>
                  <td className="py-3 px-2 text-slate-400 text-xs">
                    {s.eta ? new Date(s.eta).toLocaleString('en-IN', { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit'}) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
