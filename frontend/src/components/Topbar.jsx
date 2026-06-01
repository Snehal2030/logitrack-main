import { Search, Bell, Sun, Moon } from 'lucide-react'
import { useState } from 'react'

export default function Topbar({ title, subtitle }) {
  const [dark, setDark] = useState(true)
  return (
    <header className="h-16 px-8 flex items-center justify-between border-b border-slate-800 bg-slate-900/40 backdrop-blur-md sticky top-0 z-10">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight">{title}</h2>
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search shipments, drivers, vehicles..."
            className="w-80 pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-xl text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30"
          />
        </div>

        <button className="relative w-10 h-10 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 flex items-center justify-center">
          <Bell className="w-4 h-4 text-slate-300" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-slate-900" />
        </button>

        <button
          onClick={() => setDark(!dark)}
          className="w-10 h-10 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 flex items-center justify-center"
        >
          {dark ? <Moon className="w-4 h-4 text-slate-300" /> : <Sun className="w-4 h-4 text-slate-300" />}
        </button>

        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center text-white text-sm font-semibold cursor-pointer">
          AK
        </div>
      </div>
    </header>
  )
}
