import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import Vehicles from './pages/Vehicles'
import Drivers from './pages/Drivers'
import Shipments from './pages/Shipments'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'

const META = {
  dashboard: { title: 'Dashboard',  subtitle: 'Real-time fleet overview and key performance indicators' },
  vehicles:  { title: 'Vehicles',   subtitle: 'Monitor and manage your transport fleet' },
  drivers:   { title: 'Drivers',    subtitle: 'Driver roster, ratings, and assignments' },
  shipments: { title: 'Shipments',  subtitle: 'Track shipment lifecycle from scheduled to delivered' },
  analytics: { title: 'Analytics',  subtitle: 'Performance insights and revenue analytics' },
  settings:  { title: 'Settings',   subtitle: 'System configuration' }
}

export default function App() {
  const [page, setPage] = useState('dashboard')

  return (
    <div className="flex min-h-screen bg-navy">
      <Sidebar active={page} onSelect={setPage}/>
      <main className="flex-1 min-w-0">
        <Topbar title={META[page].title} subtitle={META[page].subtitle}/>
        {page === 'dashboard' && <Dashboard/>}
        {page === 'vehicles'  && <Vehicles/>}
        {page === 'drivers'   && <Drivers/>}
        {page === 'shipments' && <Shipments/>}
        {page === 'analytics' && <Analytics/>}
        {page === 'settings'  && <Settings/>}
      </main>
    </div>
  )
}
