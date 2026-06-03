import ChatPanel from '../components/ChatPanel'

export default function Analyst() {
  return (
    <div className="flex h-[calc(100vh-3.5rem)] gap-0">
      <div className="relative min-w-0 flex-[3] border-r" style={{ borderColor: '#d0d7de' }}>
        <iframe
          src="/wildwatch.html"
          title="WildWatch Simulation"
          className="h-full w-full border-0"
          style={{ background: 'transparent' }}
        />
      </div>
      <div className="min-w-0 flex-[2] p-4">
        <ChatPanel />
      </div>
    </div>
  )
}
