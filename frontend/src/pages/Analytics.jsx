import { useEffect, useState } from 'react'
import { BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { shipmentAPI, vehicleAPI, dashboardAPI, driverAPI } from '../services/api'

const PIE_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899']

export default function Analytics() {
  const [byRegion, setByRegion] = useState([])
  const [vehicleDist, setVehicleDist] = useState([])
  const [revenue, setRevenue] = useState([])
  const [topDrivers, setTopDrivers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([
      shipmentAPI.byRegion(),
      vehicleAPI.getStatusDistribution(),
      dashboardAPI.getPerformance(),
      driverAPI.getAll()
    ]).then(([region, dist, perf, drivers]) => {
      setByRegion(region.map(r => ({ region: r[0], count: Number(r[1]) })))
      setVehicleDist(dist.map(r => ({ name: r[0], value: Number(r[1]) })))
      setRevenue(perf.map(p => ({
        date: new Date(p.recordDate).toLocaleDateString('en-IN', { day:'2-digit', month:'short' }),
        revenue: Number(p.revenueInr)
      })))
      setTopDrivers([...drivers].sort((a,b)=>b.tripsCompleted-a.tripsCompleted).slice(0,5).map(d=>({name:d.name, trips:d.tripsCompleted})))
    })
    .catch(e => setError(e.message))
    .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-8 text-slate-400">Loading analytics…</div>
  if (error)   return <div className="p-8 text-red-400">Backend error: {error}</div>

  const tooltipStyle = { background: '#1E293B', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }

  return (
    <div className="p-8 fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Bar: Deliveries by region */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-1">Deliveries by Region</h3>
          <p className="text-xs text-slate-400 mb-4">Total shipments per destination city</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={byRegion}>
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6"/>
                  <stop offset="100%" stopColor="#1E40AF"/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false}/>
              <XAxis dataKey="region" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false}/>
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#E2E8F0' }}/>
              <Bar dataKey="count" fill="url(#barGrad)" radius={[8,8,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie: Vehicle status distribution */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-1">Vehicle Status Distribution</h3>
          <p className="text-xs text-slate-400 mb-4">Operational breakdown of the fleet</p>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={vehicleDist} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3}>
                {vehicleDist.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="#0F172A" strokeWidth={2}/>)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#E2E8F0' }}/>
              <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }}/>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Area: Revenue trend */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-1">Revenue Trend</h3>
          <p className="text-xs text-slate-400 mb-4">Daily logistics revenue in ₹ INR</p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenue}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={0.6}/>
                  <stop offset="100%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false}/>
              <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false}/>
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v=>`₹${(v/1000).toFixed(0)}k`}/>
              <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#E2E8F0' }} formatter={v=>[`₹${Number(v).toLocaleString('en-IN')}`,'Revenue']}/>
              <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} fill="url(#revGrad)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Horizontal bar: Top drivers */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-1">Top Drivers by Trips</h3>
          <p className="text-xs text-slate-400 mb-4">Most productive drivers in your fleet</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={topDrivers} layout="vertical">
              <defs>
                <linearGradient id="hbarGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#8B5CF6"/>
                  <stop offset="100%" stopColor="#EC4899"/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false}/>
              <XAxis type="number" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false}/>
              <YAxis type="category" dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} width={110}/>
              <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#E2E8F0' }}/>
              <Bar dataKey="trips" fill="url(#hbarGrad)" radius={[0,8,8,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
