import { useSimStore } from '../store/useSimStore'
import RangerList from '../components/RangerList'

export default function RangerOps() {
  const patrolLog = useSimStore((s) => s.patrolLog)

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h2 className="mb-1 text-lg font-semibold text-gray-900">Field Rangers</h2>
        <p className="mb-4 text-sm" style={{ color: '#57606a' }}>
          Auto-dispatch on simulation alerts · manual override available
        </p>
        <RangerList />
      </div>

      <div
        className="rounded-lg border overflow-hidden"
        style={{ background: '#ffffff', borderColor: '#d0d7de' }}
      >
        <div className="border-b px-4 py-3" style={{ borderColor: '#d0d7de' }}>
          <h2 className="text-sm font-semibold text-gray-900">Patrol Log</h2>
          <p className="text-xs" style={{ color: '#57606a' }}>
            Last 10 alert assignments
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr style={{ color: '#57606a', borderBottom: '1px solid #d0d7de' }}>
                <th className="px-4 py-2 font-medium">Time</th>
                <th className="px-4 py-2 font-medium">Species</th>
                <th className="px-4 py-2 font-medium">Alert Type</th>
                <th className="px-4 py-2 font-medium">Ranger Assigned</th>
              </tr>
            </thead>
            <tbody>
              {patrolLog.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center" style={{ color: '#57606a' }}>
                    No patrol assignments yet
                  </td>
                </tr>
              ) : (
                patrolLog.map((row) => (
                  <tr
                    key={row.id ?? `${row.time}-${row.species}`}
                    className="border-t"
                    style={{ borderColor: '#d0d7de' }}
                  >
                    <td className="px-4 py-2.5 text-gray-900">{row.time}</td>
                    <td className="px-4 py-2.5 text-gray-900">{row.species}</td>
                    <td className="px-4 py-2.5" style={{ color: '#24292f' }}>
                      {row.alertType}
                    </td>
                    <td className="px-4 py-2.5 font-medium" style={{ color: '#0969da' }}>
                      {row.ranger}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
