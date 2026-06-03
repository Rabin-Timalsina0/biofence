import { useSimStore } from '../store/useSimStore'

export default function AlertFeed() {
  const alerts = useSimStore((s) => s.alerts)

  return (
    <div
      className="flex h-full flex-col rounded-lg border"
      style={{ background: '#ffffff', borderColor: '#d0d7de' }}
    >
      <div className="border-b px-4 py-3" style={{ borderColor: '#d0d7de' }}>
        <h2 className="text-sm font-semibold text-white">Alert Feed</h2>
        <p className="text-xs" style={{ color: '#57606a' }}>
          Live from simulation
        </p>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {alerts.length === 0 ? (
          <p className="py-8 text-center text-sm" style={{ color: '#57606a' }}>
            No alerts yet. Run the simulation.
          </p>
        ) : (
          alerts.map((a) => (
            <div
              key={a.id}
              className="rounded-md px-3 py-2.5"
              style={{
                background: 'rgba(255,255,255,0.03)',
                borderLeft: `3px solid ${a.color || '#da3633'}`,
              }}
            >
              <div className="mb-1 flex items-center gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ background: a.color || '#da3633' }}
                />
                <span className="text-xs" style={{ color: '#57606a' }}>
                  {a.time}
                </span>
              </div>
              <div className="text-sm font-semibold text-white">{a.species}</div>
              <div className="text-xs" style={{ color: '#24292f' }}>
                {a.type}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
