const API_KEY = import.meta.env.VITE_GROQ_API_KEY

const SYSTEM_PROMPT = `
You are the WildWatch AI Threat Analyst.
You are monitoring a real-time feed of wildlife in Chitwan National Park.
Respond concisely. Format output in Markdown. Be authoritative but helpful.
`

export async function* streamChatResponse(history, context) {
  if (!API_KEY) {
    throw new Error('VITE_GROQ_API_KEY is missing from .env')
  }

  const systemMsg = {
    role: 'system',
    content: `${SYSTEM_PROMPT}\n\nCURRENT SIMULATION CONTEXT:\n${JSON.stringify(context, null, 2)}`
  }

  const messages = [systemMsg, ...history]

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages,
      stream: true,
      temperature: 0.2
    })
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err.error?.message || 'Failed to fetch from Groq API')
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    
    const chunk = decoder.decode(value, { stream: true })
    const lines = chunk.split('\n').filter(line => line.trim() !== '')
    
    for (const line of lines) {
      if (line.includes('[DONE]')) return
      if (line.startsWith('data: ')) {
        try {
          const data = JSON.parse(line.slice(6))
          if (data.choices && data.choices[0].delta && data.choices[0].delta.content) {
            yield data.choices[0].delta.content
          }
        } catch (e) {
          // ignore parse errors
        }
      }
    }
  }
}
