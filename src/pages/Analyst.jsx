import { useRef, useCallback } from 'react'
import ChatPanel from '../components/ChatPanel'
import { postToSim } from '../hooks/useSimBridge'
import { useSimStore } from '../store/useSimStore'

export default function Analyst() {
  const iframeRef = useRef(null)
  const isPlaying = useSimStore((s) => s.isPlaying)
  const simSpeed = useSimStore((s) => s.simSpeed)

  const onIframeLoad = useCallback(() => {
    postToSim(iframeRef, 'SET_PLAYING', isPlaying)
    postToSim(iframeRef, 'SET_SPEED', simSpeed)
    postToSim(iframeRef, 'SET_LIVE_MODE', import.meta.env.VITE_LIVE_DEMO === 'true')
  }, [isPlaying, simSpeed])

  return (
    <div className="flex h-[calc(100vh-3.5rem)] gap-0">
      <div className="relative min-w-0 flex-[3] border-r" style={{ borderColor: '#d0d7de' }}>
        <iframe
          ref={iframeRef}
          src={`/bio-fence.html${import.meta.env.VITE_LIVE_DEMO === 'true' ? '?live=true' : ''}`}
          title="Bio-Fence Simulation"
          className="h-full w-full border-0"
          style={{ background: 'transparent' }}
          onLoad={onIframeLoad}
        />
      </div>
      <div className="min-w-0 flex-[2] p-4">
        <ChatPanel />
      </div>
    </div>
  )
}
