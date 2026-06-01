import { Settings as SettingsIcon } from 'lucide-react'

export default function Settings() {
  return (
    <div className="p-8 fade-in">
      <div className="glass rounded-2xl p-12 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 border border-blue-500/30 flex items-center justify-center mx-auto mb-4">
          <SettingsIcon className="w-8 h-8 text-blue-400"/>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Settings</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Configure your fleet preferences, notification rules, API integrations, and team access. This panel is a placeholder for the project demo.
        </p>
      </div>
    </div>
  )
}
