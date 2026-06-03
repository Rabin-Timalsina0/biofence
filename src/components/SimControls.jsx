import { useSimStore } from '../store/useSimStore'
import { postToSim } from '../hooks/useSimBridge'

export default function SimControls({ iframeRef }) {
  const isPlaying = useSimStore((s) => s.isPlaying)
  const simSpeed = useSimStore((s) => s.simSpeed)
  const setIsPlaying = useSimStore((s) => s.setIsPlaying)
  const setSimSpeed = useSimStore((s) => s.setSimSpeed)

  const togglePlay = () => {
    const next = !isPlaying
    setIsPlaying(next)
    postToSim(iframeRef, 'SET_PLAYING', next)
  }

  const onSpeed = (v) => {
    const speed = parseFloat(v)
    setSimSpeed(speed)
    postToSim(iframeRef, 'SET_SPEED', speed)
  }

  return (
    <div
      className="flex flex-wrap items-center gap-4 rounded-lg border px-4 py-3 shadow-lg"
      style={{
        background: 'rgba(22, 27, 34, 0.95)',
        borderColor: '#d0d7de',
        backdropFilter: 'blur(8px)',
      }}
    >
      <button
        type="button"
        onClick={togglePlay}
        className="rounded-md px-4 py-2 text-sm font-medium text-white"
        style={{ background: '#0969da' }}
      >
        <i className={`ti ti-${isPlaying ? 'player-pause' : 'player-play'} mr-1`} />
        {isPlaying ? 'Pause' : 'Play'}
      </button>

      <div className="flex items-center gap-2">
        <span className="text-xs" style={{ color: '#57606a' }}>
          Speed
        </span>
        <input
          type="range"
          min="0.5"
          max="5"
          step="0.5"
          value={simSpeed}
          onChange={(e) => onSpeed(e.target.value)}
          className="w-28 accent-blue-500"
        />
        <span className="min-w-[3rem] font-mono text-sm text-white">
          {simSpeed.toFixed(1)}x
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => postToSim(iframeRef, 'ADD_ANIMAL')}
          className="rounded-md px-3 py-2 text-sm"
          style={{ background: '#21262d', border: '1px solid #d0d7de', color: '#24292f' }}
        >
          <i className="ti ti-plus" />
        </button>
        <button
          type="button"
          onClick={() => postToSim(iframeRef, 'REMOVE_ANIMAL')}
          className="rounded-md px-3 py-2 text-sm"
          style={{ background: '#21262d', border: '1px solid #d0d7de', color: '#24292f' }}
        >
          <i className="ti ti-minus" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => postToSim(iframeRef, 'RECALC')}
        className="rounded-md px-4 py-2 text-sm font-medium text-white"
        style={{ background: '#21262d', border: '1px solid #d0d7de' }}
      >
        <i className="ti ti-refresh mr-1" />
        Recalculate Zones
      </button>
    </div>
  )
}
