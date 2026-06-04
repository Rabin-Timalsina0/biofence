const API_KEY = import.meta.env.VITE_GROQ_API_KEY
const IS_LIVE_DEMO = import.meta.env.VITE_LIVE_DEMO === 'true'

const SYSTEM_PROMPT = `
You are the Bio-Fence AI Threat Analyst.
You are monitoring a real-time feed of wildlife in Chitwan National Park.
Respond concisely. Format output in Markdown. Be authoritative but helpful.
`

const MOCK_RESPONSES = [
  "Based on current movement patterns, the **Rhino** in Zone B is drifting toward the buffer fence. Monitoring recommended.",
  "Thermal sensors in the Southern Corridor indicate a possible **Poacher** presence. Dispatching nearest ranger 'K. Thapa' for verification.",
  "Analysis complete: The recent 'Incursion' alert for the **Bengal Tiger** is a false positive caused by sensor interference from heavy rain.",
  "Alert: High activity of **Elephants** near the village boundary. Deploying acoustic deterrents automatically.",
  "The current simulation state shows all priority species are within safe boundaries. No immediate threats detected."
]

const TIGER_ALERT_RESPONSE = "I've detected the **Bengal Tiger** approaching the residential buffer zone at high speed. Automatically flagging this as a Level 5 threat and notifying Ranger Ops."

export async function* streamChatResponse(history, context) {
  if (IS_LIVE_DEMO || !API_KEY) {
    console.log('Live Demo Mode: Providing mock AI response')

    let responseText = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]

    // Consistency check: If there is a recent Tiger alert, prioritize the tiger response
    const tigerAlert = context.recentAlerts?.find(a => a.species === 'Bengal Tiger')
    if (tigerAlert) {
      responseText = TIGER_ALERT_RESPONSE
    }

    const words = responseText.split(' ')
    for (const word of words) {
      yield word + ' '
      await new Promise(r => setTimeout(r, 100))
    }
    return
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
