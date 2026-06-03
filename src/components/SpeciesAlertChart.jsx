import { useMemo } from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { useSimStore } from '../store/useSimStore'

const COLORS = {
  tiger: '#da3633',
  rhino: '#238636',
  elephant: '#d29922',
  other: '#0969da'
}

export default function SpeciesAlertChart() {
  const alerts = useSimStore((s) => s.alerts)

  const data = useMemo(() => {
    const counts = {}
    alerts.forEach((alert) => {
      const species = alert.species.toLowerCase()
      counts[species] = (counts[species] || 0) + 1
    })
    return Object.entries(counts).map(([name, value]) => ({ name, value }))
  }, [alerts])

  return (
    <div
      className="flex h-full flex-col rounded-lg border"
      style={{ background: '#ffffff', borderColor: '#d0d7de' }}
    >
      <div className="border-b px-4 py-3" style={{ borderColor: '#d0d7de' }}>
        <h2 className="text-sm font-semibold text-gray-900">Alerts by Species</h2>
        <p className="text-xs" style={{ color: '#57606a' }}>
          Distribution of all logged alerts today
        </p>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="min-h-[220px] flex-1">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name] || COLORS.other} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#ffffff',
                    border: '1px solid #d0d7de',
                    borderRadius: 6,
                    color: '#24292f',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12, color: '#57606a' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm" style={{ color: '#57606a' }}>
              No alerts logged yet
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
