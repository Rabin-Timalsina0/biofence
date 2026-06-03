import { useState, useRef, useEffect } from 'react'
import { useSimStore } from '../store/useSimStore'
import { streamChatResponse } from '../lib/groqClient'
import ReactMarkdown from 'react-markdown'

const WELCOME =
  'Hello Ranger. I have access to the live simulation feed. Ask me about animal movements, threat levels, or request a situation report.'

export default function ChatPanel() {
  const [messages, setMessages] = useState([{ role: 'assistant', content: WELCOME }])
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const bottomRef = useRef(null)

  const simClock = useSimStore((s) => s.simClock)
  const isNight = useSimStore((s) => s.isNight)
  const animalCount = useSimStore((s) => s.animalCount)
  const zoneStats = useSimStore((s) => s.zoneStats)
  const alerts = useSimStore((s) => s.alerts)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streaming])

  const buildContext = () => ({
    simClock,
    isNight,
    animalCount,
    zoneStats,
    recentAlerts: alerts.slice(0, 5),
  })

  const send = async () => {
    const text = input.trim()
    if (!text || streaming) return

    const userMsg = { role: 'user', content: text }
    const historyForApi = [
      ...messages
        .filter(
          (m) =>
            m.content &&
            !(m.role === 'assistant' && m.content === WELCOME),
        )
        .map((m) => ({ role: m.role, content: m.content })),
      userMsg,
    ]

    setMessages((prev) => [...prev, userMsg, { role: 'assistant', content: '' }])
    setInput('')
    setStreaming(true)

    try {
      let full = ''
      const stream = streamChatResponse(historyForApi, buildContext())
      for await (const chunk of stream) {
        full += chunk
        setMessages((prev) => {
          const next = [...prev]
          next[next.length - 1] = { role: 'assistant', content: full }
          return next
        })
      }
    } catch (err) {
      setMessages((prev) => {
        const next = [...prev]
        next[next.length - 1] = {
          role: 'assistant',
          content: `Error: ${err.message || 'Failed to reach Groq API.'}`,
        }
        return next
      })
    } finally {
      setStreaming(false)
    }
  }

  return (
    <div
      className="flex h-full flex-col rounded-lg border"
      style={{ background: '#ffffff', borderColor: '#d0d7de' }}
    >
      <div className="border-b px-4 py-3" style={{ borderColor: '#d0d7de' }}>
        <h2 className="flex items-center gap-2 text-sm font-semibold text-gray-900">
          <i className="ti ti-robot" style={{ color: '#0969da' }} />
          AI Threat Analyst
        </h2>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className="max-w-[90%] rounded-lg px-3 py-2 text-sm markdown-body"
              style={{
                background:
                  m.role === 'user' ? 'rgba(9, 105, 218, 0.2)' : 'rgba(0,0,0,0.05)',
                color: '#24292f',
                border:
                  m.role === 'user'
                    ? '1px solid rgba(88,166,255,0.3)'
                    : '1px solid #d0d7de',
              }}
            >
              <ReactMarkdown>
                {m.content || (streaming && i === messages.length - 1 ? '…' : '')}
              </ReactMarkdown>
            </div>
          </div>
        ))}
        {streaming && (
          <div className="text-xs" style={{ color: '#57606a' }}>
            <span className="inline-flex gap-1">
              <span className="animate-pulse">●</span>
              <span className="animate-pulse delay-75">●</span>
              <span className="animate-pulse delay-150">●</span>
            </span>
            {' '}
            Analyst typing…
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div
        className="flex gap-2 border-t p-3"
        style={{ borderColor: '#d0d7de' }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Ask about threats, species, zones…"
          disabled={streaming}
          className="flex-1 rounded-md px-3 py-2 text-sm outline-none"
          style={{
            background: '#f6f8fa',
            border: '1px solid #d0d7de',
            color: '#24292f',
          }}
        />
        <button
          type="button"
          onClick={send}
          disabled={streaming || !input.trim()}
          className="rounded-md px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          style={{ background: '#0969da' }}
        >
          Send
        </button>
      </div>
    </div>
  )
}
