import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useSimStore } from '../store/useSimStore'
import { useSimBridge } from '../hooks/useSimBridge'

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: 'ti-layout-dashboard' },
  { to: '/simulation', label: 'Simulation', icon: 'ti-map' },
  { to: '/analyst', label: 'AI Analyst', icon: 'ti-robot' },
  { to: '/ranger-ops', label: 'Ranger Ops', icon: 'ti-users' },
]

export default function Layout() {
  useSimBridge()
  const simClock = useSimStore((s) => s.simClock)
  const isNight = useSimStore((s) => s.isNight)
  const location = useLocation()
  const isSim = location.pathname === '/simulation'

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f6f8fa' }}>
      {!isSim && (
        <aside
          className="flex w-56 shrink-0 flex-col border-r"
          style={{ background: '#ffffff', borderColor: '#d0d7de' }}
        >
        <div className="border-b px-4 py-5" style={{ borderColor: '#d0d7de' }}>
          <div className="flex items-center gap-2 text-gray-900">
            <i className="ti ti-paw text-xl" style={{ color: '#0969da' }} />
            <span className="text-sm font-bold tracking-wide">Bio-Fence</span>
          </div>
          <p className="mt-1 text-xs" style={{ color: '#57606a' }}>
            Chitwan NP
          </p>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {NAV.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-gray-900' : ''
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? 'rgba(9, 105, 218, 0.15)' : 'transparent',
                color: isActive ? '#0969da' : '#57606a',
                borderLeft: isActive ? '3px solid #0969da' : '3px solid transparent',
              })}
            >
              <i className={`ti ${icon} text-lg`} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t p-3 text-xs" style={{ borderColor: '#d0d7de', color: '#57606a' }}>
          Live telemetry bridge
        </div>
      </aside>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {!isSim && (
          <header
            className="flex h-14 shrink-0 items-center justify-between border-b px-6"
            style={{ background: '#ffffff', borderColor: '#d0d7de' }}
          >
          <h1 className="text-base font-semibold text-gray-900">
            Bio-Fence — Chitwan
            {import.meta.env.VITE_LIVE_DEMO === 'true' && (
              <span className="ml-3 rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-600 border border-red-200 uppercase tracking-wider">
                Live Demo Mode
              </span>
            )}
          </h1>
          <div
            className="flex items-center gap-2 rounded-md px-3 py-1.5 font-mono text-sm text-white"
            style={{ background: '#f6f8fa', border: '1px solid #d0d7de' }}
          >
            <span>{isNight ? '🌙' : '☀️'}</span>
            <span>{simClock}</span>
            <span className="text-xs font-sans" style={{ color: '#57606a' }}>
              sim time
            </span>
          </div>
        </header>
        )}
        <main className={`min-h-0 flex-1 overflow-auto ${isSim ? 'relative h-full w-full' : ''}`}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
