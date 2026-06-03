import { useSimStore } from '../store/useSimStore'

export default function RangerList({ compact = false }) {
  const rangerStatus = useSimStore((s) => s.rangerStatus)
  const dispatchTimes = useSimStore((s) => s.rangerDispatchTimes)
  const dispatchRanger = useSimStore((s) => s.dispatchRanger)

  return (
    <div className={compact ? 'space-y-2' : 'grid grid-cols-1 gap-3 md:grid-cols-3'}>
      {rangerStatus.map((r) => (
        <div
          key={r.name}
          className="rounded-lg border p-4"
          style={{ background: '#ffffff', borderColor: '#d0d7de' }}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="font-semibold text-white">{r.name}</div>
              <span
                className={`mt-1 inline-block text-xs font-semibold ${
                  r.status === 'responding' ? 'animate-blink' : ''
                }`}
                style={{
                  color: r.status === 'available' ? '#238636' : '#d29922',
                }}
              >
                {r.status === 'available' ? 'Available' : 'Responding'}
              </span>
            </div>
            <span
              className="rounded-full px-2 py-0.5 text-xs"
              style={{
                background:
                  r.status === 'available'
                    ? 'rgba(35,134,54,0.2)'
                    : 'rgba(210,153,34,0.2)',
                color: r.status === 'available' ? '#238636' : '#d29922',
              }}
            >
              {r.status === 'available' ? '●' : '◉'}
            </span>
          </div>
          {!compact && (
            <>
              <p className="mt-2 text-xs" style={{ color: '#57606a' }}>
                Last dispatch: {dispatchTimes[r.name] ?? '—'}
              </p>
              <button
                type="button"
                disabled={r.status === 'responding'}
                onClick={() => dispatchRanger(r.name)}
                className="mt-3 w-full rounded-md px-3 py-1.5 text-sm font-medium text-white transition-opacity disabled:opacity-40"
                style={{ background: '#21262d', border: '1px solid #d0d7de' }}
              >
                Dispatch
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  )
}
