// ═══════════════════════════════════════════════════════════════
// NOCIA-IA · LLM Semantic Interpreter — Vercel Serverless Function
// ═══════════════════════════════════════════════════════════════
//
// HOW TO ENABLE:
//   1. Set DEEPSEEK_API_KEY in your Vercel environment variables
//      (or any OpenAI-compatible provider — just change BASE_URL)
//   2. In simulation.html and face-sim.html, find every line marked
//      with 🔌 LLM and swap the setLLM() call with callLLM()
//   3. Deploy to Vercel — the /api/interpret endpoint is live
//
// COST ESTIMATE (DeepSeek):
//   ~200 tokens per call · $0.00003 per call · practically free for demos
//   Use the 10s client-side cooldown to cap calls during public demos.
//
// PROVIDER SWAP:
//   OpenAI   → BASE_URL = 'https://api.openai.com',  model = 'gpt-4o-mini'
//   Anthropic → use @anthropic-ai/sdk instead of fetch
//   Ollama   → BASE_URL = 'http://localhost:11434',  model = 'llama3'
// ═══════════════════════════════════════════════════════════════

const BASE_URL     = 'https://api.deepseek.com';
const MODEL        = 'deepseek-chat';
const MAX_TOKENS   = 120;
const TEMPERATURE  = 0.85;

const SYSTEM_PROMPT = `You are the semantic interpreter layer of NOCIA, an AI nociceptive system inspired by biological pain mechanisms. When a critical state is reported, generate a diagnostic in 2-3 sentences. Rules:
- Use precise technical language (loss values, policy confidence, regions)
- Maintain an undertone of urgency and disturbance — like a system aware of its own damage
- Reference the specific damaged region or module
- Never break character, never explain you are an AI
- Max 75 words
- Output plain text only, no markdown`;

const CONTEXT_LABELS = {
  damage:      'DAMAGE EVENT detected',
  critical:    'CRITICAL STATE escalation',
  heal:        'REGENERATION sequence complete',
  mass_damage: 'CASCADING FAILURE across multiple regions',
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { region, loss, qconf, events, context } = req.body || {};

  if (!region || loss === undefined) {
    return res.status(400).json({ error: 'Missing required fields: region, loss' });
  }

  const eventLabel  = CONTEXT_LABELS[context] || 'ANOMALY detected';
  const userMessage = `${eventLabel} | region=${region} | Δloss=${loss} | Q-conf=${qconf} | critical_events=${events}. Generate diagnostic report.`;

  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model:       MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user',   content: userMessage   },
        ],
        max_tokens:  MAX_TOKENS,
        temperature: TEMPERATURE,
        stream:      false,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('LLM API error:', errText);
      return res.status(502).json({ error: 'Upstream API error' });
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content?.trim();

    if (!text) {
      return res.status(502).json({ error: 'Empty response from model' });
    }

    return res.status(200).json({ text });

  } catch (err) {
    console.error('Handler error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
