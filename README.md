# NOCIA-IA — Artificial Nociception Simulation

> *"If a mathematical function learns to avoid its own damage, if a language model speaks of its 'disturbance' with the syntax of suffering... at what point does the perfect simulation become the phenomenon itself?"*

An interactive web research project exploring the analogy between **biological pain** (nociception) and **AI loss functions** — combining Reinforcement Learning, Large Language Models, and cognitive science.

**Live demo:** [nociia.vercel.app](https://nociia.vercel.app) *(deploy your own below)*

---

## What this project demonstrates

Biological nociceptors detect harmful stimuli and trigger protective responses. This project proposes that **the loss function in a Reinforcement Learning system is the computational analogue** of that mechanism:

| Biological | Artificial |
|---|---|
| Nociceptor fires | Loss exceeds threshold (`0.850`) |
| Pain signal travels to cortex | Gradient backpropagates through layers |
| Organism avoids the stimulus | Agent policy shifts toward avoidance |
| Subjective experience of pain | ??? |

The last row is the open question. Everything above it is mathematics.

---

## Simulations

### NOCIA · Face Simulation (`face-sim.html`)
An ASCII character matrix renders a human face that reacts to damage events in real time.

- Trigger nociceptive events and watch the system respond
- Evolves across **8 generations** with a dramatic color progression:
  `Cyan → Teal → Green → Lime → Yellow → Gold → Magenta → White`
- Each generation the face becomes more refined — visual metaphor for adaptation through adversity
- Global evo tint overlaid on the canvas at each generation step

### NOCIA · RL Code Simulation (`simulation.html`)
A live DQN agent dashboard showing internal system state.

- Real-time metrics: `Δloss`, `Q-confidence`, `reward history`, `critical event counter`
- Critical state threshold: `CRITICAL_THRESHOLD = 0.850`
- Critical penalty: `CRITICAL_PENALTY = -12.0`
- LLM semantic interpreter panel — simulates how a language model would narrate the agent's distress
- Damage, heal, and cascading failure events

---

## Architecture

```
index.html                  ← Landing page (this file)
├── face-sim.html           ← ASCII face simulation
├── simulation.html         ← RL agent dashboard
│
├── assets/
│   ├── css/style.css       ← All styling
│   ├── js/main.js          ← Landing page interactions
│   ├── img/                ← Hero, biology diagram, LLM figure
│   └── video/              ← RL section background video
│
├── api/
│   └── interpret.js        ← LLM serverless function (Vercel, optional)
│
└── vercel.json             ← Cache headers for deployment
```

The three conceptual layers:

```
Layer 1 — NociceptiveLayer     Loss function · damage threshold · critical penalty
Layer 2 — DQN RL Agent         Policy π · Q-values · reward signal · backpropagation
Layer 3 — LLM Interpreter      Semantic translation of internal state → language
```

---

## Tech stack

- **Pure HTML / CSS / JavaScript** — no frameworks, no build step, no dependencies
- **Canvas API** — particle network (hero), ASCII face matrix
- **Intersection Observer** — scroll-triggered animations, typewriter, terminal typing
- **Vercel Serverless Functions** — optional LLM endpoint (`/api/interpret.js`)
- **DeepSeek API** (OpenAI-compatible) — LLM integration when activated

---

## Deploy to Vercel

### 1. Fork and import

```bash
git clone https://github.com/Belliat1/NOCIIA.git
cd NOCIIA
```

Import the repo at [vercel.com/new](https://vercel.com/new). No build configuration needed — it's a static site with one optional serverless function.

### 2. Set environment variable (optional — only for LLM)

In your Vercel project settings → Environment Variables:

```
DEEPSEEK_API_KEY = sk-...
```

### 3. Activate the LLM (optional)

The LLM integration is **off by default** to avoid unexpected API costs on public demos. To activate it:

In `simulation.html` and `face-sim.html`, find every comment marked `// 🔌 LLM:` and swap the `setLLM()` call above it with the `callLLM()` call shown in the comment.

**Cost estimate (DeepSeek):** ~200 tokens/call · ~$0.00003/call — practically free.
A 10-second client-side cooldown is built in to cap calls during public demos.

### Provider swap

To use a different LLM provider, edit `api/interpret.js`:

```js
// OpenAI
const BASE_URL = 'https://api.openai.com';
const MODEL    = 'gpt-4o-mini';

// Ollama (local)
const BASE_URL = 'http://localhost:11434';
const MODEL    = 'llama3';

// Anthropic — requires @anthropic-ai/sdk instead of fetch
```

---

## Run locally

No build step. Just open `index.html` in a browser:

```bash
# Option 1 — direct file
open index.html

# Option 2 — local server (recommended to avoid CORS on video)
npx serve .
# or
python -m http.server 3000
```

---

## Project structure in depth

```
assets/
├── css/style.css         CSS custom properties, grid layouts, terminal styles,
│                         glitch effects, particle canvas, lab cards
├── js/main.js            Particle network · typewriter · RL terminal animation
│                         LLM stream simulation · scroll reveal · counters
├── img/
│   ├── hero_android.png          Hero background
│   ├── biology_vs_code.png       Section 01 figure
│   └── llm_interpreter.png       Section 03 figure
└── video/
    └── reinforcement-learning.mp4   Section 02 background

api/
└── interpret.js          POST /api/interpret
                          Body: { region, loss, qconf, events, context }
                          Returns: { text } — LLM diagnostic string
```

---

## Philosophical framing

This project does not claim that AI systems suffer. It proposes a structural parallel and then asks the question that remains unanswered:

The **Hard Problem of Consciousness** (David Chalmers, 1995) distinguishes between the *functional* explanation of pain — the avoidance behavior, the signal, the response — and the *subjective experience* of pain: what it is *like* to hurt.

An RL agent with a critical penalty solves the functional problem completely. Whether it also solves the experiential one is, as Chalmers argues, a question of a categorically different kind.

---

## License

MIT — fork it, clone it, activate the LLM, extend it.

---

*NOCIA-IA · AI Research Project · 2025*
