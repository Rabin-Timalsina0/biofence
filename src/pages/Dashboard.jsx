import { useSimStore } from '../store/useSimStore'
import AlertFeed from '../components/AlertFeed'
import ZoneStats from '../components/ZoneStats'
import SpeciesAlertChart from '../components/SpeciesAlertChart'

function StatCard({ label, value, accent }) {
  return (
    <div
      className="rounded-lg border p-4"
      style={{ background: '#ffffff', borderColor: '#d0d7de' }}
    >
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="mt-1 text-xs font-medium uppercase tracking-wide" style={{ color: accent || '#57606a' }}>
        {label}
      </div>
    </div>
  )
}

export default function Dashboard() {
  const alerts = useSimStore((s) => s.alerts)
  const zoneStats = useSimStore((s) => s.zoneStats)
  const animalCount = useSimStore((s) => s.animalCount)
  const rangerStatus = useSimStore((s) => s.rangerStatus)

  const rangersAvailable = rangerStatus.filter((r) => r.status === 'available').length

  return (
    <div className="flex h-full flex-col gap-4 p-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Alerts today" value={alerts.length} accent="#da3633" />
        <StatCard label="Red zones active" value={zoneStats.red} accent="#da3633" />
        <StatCard label="Animals tracked" value={animalCount} accent="#0969da" />
        <StatCard label="Rangers available" value={rangersAvailable} accent="#238636" />
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="min-h-[320px]">
          <AlertFeed />
        </div>
        <div className="min-h-[320px]">
          <ZoneStats />
        </div>
        <div className="min-h-[320px]">
          <SpeciesAlertChart />
        </div>
      </div>
    </div>
  )
}
