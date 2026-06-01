import { Truck, LayoutDashboard, Car, Users, Package, BarChart3, Settings, LogOut } from 'lucide-react'

const NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'vehicles',  label: 'Vehicles',  icon: Car },
  { key: 'drivers',   label: 'Drivers',   icon: Users },
  { key: 'shipments', label: 'Shipments', icon: Package },
  { key: 'analytics', label: 'Analytics', icon: BarChart3 },
  { key: 'settings',  label: 'Settings',  icon: Settings }
]

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 bg-slate-900/60 border-r border-slate-800 flex flex-col">
      <div className="px-6 py-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
          <Truck className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white tracking-tight">LogiTrack</h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-wider">Fleet Command</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {NAV.map(item => {
          const Icon = item.icon
          const isActive = active === item.key
          return (
            <button
              key={item.key}
              onClick={() => onSelect(item.key)}
              className={`w-full group flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500/20 to-blue-500/5 text-white border border-blue-500/30 shadow-lg shadow-blue-500/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : ''}`} />
              <span>{item.label}</span>
              {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400 pulse-dot" />}
            </button>
          )
        })}
      </nav>

      <div className="px-3 py-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-800/50 cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center text-white text-sm font-semibold">
            AK
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Atharva Keval</p>
            <p className="text-xs text-slate-400 truncate">Fleet Manager</p>
          </div>
          <LogOut className="w-4 h-4 text-slate-500 hover:text-slate-300" />
        </div>
      </div>
    </aside>
  )
}
