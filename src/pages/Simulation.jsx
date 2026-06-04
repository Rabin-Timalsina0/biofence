import { useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSimStore } from '../store/useSimStore'
import { postToSim } from '../hooks/useSimBridge'
import SimControls from '../components/SimControls'

export default function Simulation() {
  const iframeRef = useRef(null)
  const navigate = useNavigate()
  const selectedAnimal = useSimStore((s) => s.selectedAnimal)
  const isPlaying = useSimStore((s) => s.isPlaying)
  const simSpeed = useSimStore((s) => s.simSpeed)

  const onIframeLoad = useCallback(() => {
    postToSim(iframeRef, 'SET_PLAYING', isPlaying)
    postToSim(iframeRef, 'SET_SPEED', simSpeed)
    postToSim(iframeRef, 'SET_LIVE_MODE', import.meta.env.VITE_LIVE_DEMO === 'true')
  }, [isPlaying, simSpeed])

  return (
    <div className="relative flex h-full w-full flex-col">
      <button 
        onClick={() => navigate('/dashboard')}
        className="absolute top-4 left-4 z-20 rounded-md px-3 py-2 text-sm font-semibold text-gray-800 bg-white shadow-lg border border-gray-200 hover:bg-gray-50"
      >
        &larr; Back to Dashboard
      </button>
      <iframe
        ref={iframeRef}
        src={`/bio-fence.html${import.meta.env.VITE_LIVE_DEMO === 'true' ? '?live=true' : ''}`}
        title="Bio-Fence Simulation"
        className="h-full w-full border-0"
        style={{ background: 'transparent' }}
        onLoad={onIframeLoad}
      />

      {selectedAnimal && (
        <div
          className="absolute right-4 top-4 z-10 w-56 rounded-lg border p-4 shadow-xl"
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#d0d7de',
            backdropFilter: 'blur(6px)',
          }}
        >
          <div className="mb-2 text-base font-bold text-gray-900">
            {selectedAnimal.species}
          </div>
          <span
            className="mb-3 inline-block rounded px-2 py-0.5 text-xs font-semibold"
            style={{
              color: selectedAnimal.color,
              border: `1px solid ${selectedAnimal.color}`,
            }}
          >
            IUCN {selectedAnimal.iucn}
          </span>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span style={{ color: '#57606a' }}>State</span>
              <span className="text-gray-900 capitalize">{selectedAnimal.state}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: '#57606a' }}>GPS</span>
              <span className="font-mono text-xs text-gray-900">{selectedAnimal.gps}</span>
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4 z-10">
        <SimControls iframeRef={iframeRef} />
      </div>
    </div>
  )
}
