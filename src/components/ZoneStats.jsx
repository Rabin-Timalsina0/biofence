import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { useSimStore } from '../store/useSimStore'

export default function ZoneStats() {
  const zoneHistory = useSimStore((s) => s.zoneHistory)
  const zoneStats = useSimStore((s) => s.zoneStats)

  const chartData =
    zoneHistory.length > 0
      ? zoneHistory.map((z, i) => ({
          name: `#${i + 1}`,
          red: z.red,
          orange: z.orange,
          green: z.green,
        }))
      : [
          {
            name: 'now',
            red: zoneStats.red,
            orange: zoneStats.orange,
            green: zoneStats.green,
          },
        ]

  return (
    <div
      className="flex h-full flex-col rounded-lg border"
      style={{ background: '#ffffff', borderColor: '#d0d7de' }}
    >
      <div className="border-b px-4 py-3" style={{ borderColor: '#d0d7de' }}>
        <h2 className="text-sm font-semibold text-gray-900">Zone Recalculation History</h2>
        <p className="text-xs" style={{ color: '#57606a' }}>
          Last {Math.min(zoneHistory.length, 10) || 1} snapshots (2s interval)
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded p-2" style={{ background: 'rgba(218,54,51,0.15)' }}>
            <div className="font-bold text-lg" style={{ color: '#da3633' }}>
              {zoneStats.red}
            </div>
            <div style={{ color: '#57606a' }}>Red</div>
          </div>
          <div className="rounded p-2" style={{ background: 'rgba(210,153,34,0.15)' }}>
            <div className="font-bold text-lg" style={{ color: '#d29922' }}>
              {zoneStats.orange}
            </div>
            <div style={{ color: '#57606a' }}>Orange</div>
          </div>
          <div className="rounded p-2" style={{ background: 'rgba(35,134,54,0.15)' }}>
            <div className="font-bold text-lg" style={{ color: '#238636' }}>
              {zoneStats.green}
            </div>
            <div style={{ color: '#57606a' }}>Green</div>
          </div>
        </div>
        <div className="min-h-[220px] flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d0d7de" />
              <XAxis dataKey="name" tick={{ fill: '#57606a', fontSize: 11 }} />
              <YAxis tick={{ fill: '#57606a', fontSize: 11 }} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: '#ffffff',
                  border: '1px solid #d0d7de',
                  borderRadius: 6,
                  color: '#24292f',
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12, color: '#57606a' }} />
              <Bar dataKey="red" fill="#da3633" name="Red" />
              <Bar dataKey="orange" fill="#d29922" name="Orange" />
              <Bar dataKey="green" fill="#238636" name="Green" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
