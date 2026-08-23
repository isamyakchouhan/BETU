# BETU — Personal AI Voice Companion

> **Your Voice. Your Companion.**
> *Speak. Command. Connect.*

BETU is a premium, futuristic AI voice-companion platform. A living AI presence
inside a beautiful digital environment — with a real-time 3D core that listens,
thinks, speaks and remembers.

---

## ✨ Feature highlights

- **3D AI Core** — a live energy sphere built with React Three Fiber: thousands
  of orbiting particles, energy rings, sound-wave pulses and a volumetric glow.
  It continuously animates and reacts to BETU's state (idle, listening,
  thinking, speaking, interrupted, error, offline).
- **Live voice conversation in the browser** — Web Speech API speech-to-text +
  text-to-speech, microphone amplitude analysis, barge-in interruption (talk
  while BETU speaks and it stops to listen) and an opt-in **wake word** tool
  ("Hey BETU") detected locally on-device. Typed fallback always available.
- **Custom command builder** — name, trigger phrase, action, BETU response,
  confirmation toggle. Sensitive actions always ask first.
- **Memory Center** — view, edit, delete, clear-all, or export everything.
  Memories are only ever stored when the user asks.
- **Premium voice system** — Atlas (male) and Aira (female) profiles with style,
  speed, expressiveness and language (English / Hindi / Hinglish) controls.
- **Personality system** — 9 personalities plus a freeform "custom behaviour"
  field that BETU keeps consistently.
- **Multi-step onboarding** — name your AI → personality → voice → ready.
- **Dashboard, integrations, privacy centre and full-screen Talk mode** with
  floating transcript and dynamic waveform.
- **Demo Mode** — fully functional local engine, clearly labelled. No simulated
  actions are ever presented as real.

---

## 🧱 Tech stack

| Layer      | Technology |
|------------|------------|
| Frontend   | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS |
| Motion     | Framer Motion |
| 3D         | Three.js, React Three Fiber, @react-three/drei, Postprocessing (Bloom) |
| State      | Zustand + localStorage persistence |
| Backend    | Next.js API Routes (Node runtime) |
| Database   | PostgreSQL + Prisma (schema + models included) |
| Voice (browser) | Web Speech API (STT + TTS) — swappable provider module |
| AI (server, optional) | OpenAI-compatible chat completions via `/api/chat` |

---

## 🚀 Quick start

```bash
# 1. install
npm install

# 2. generate the Prisma client (schema already included)
npx prisma generate

# 3. run dev
npm run dev        # → http://localhost:3000
```

Production:

```bash
npm run build
npm start
```
### Database (optional — the app runs fully without it)

```bash
cp .env.example .env       # set DATABASE_URL
npx prisma db push         # create the tables
npx prisma studio          # explore the schema
```

> When no database is configured, BETU persists profile, commands, memory and
> stats in the browser (localStorage) — all user-exportable.

---

## 📁 Project map

```
app/
  page.tsx                 landing page (11 sections)
  onboarding/              "Create your BETU" wizard
  discuss/                 full-screen talk (from landing)
  dashboard/               app shell + Home / Talk / Commands / Memory /
                           Voice / Personality / Integrations / Settings
  api/chat/route.ts        server-side LLM adapter (keys never in client)
  globals.css              design system + glass utilities
components/
  core/AiCore.tsx          R3F AI Core — all states
  core/signal.ts           tiny mutable bus driving the 3D (no re-render spam)
  voice/useVoice.ts        STT / TTS / mic amplitude / barge-in / wake word
  voice/useConversation.ts full turn loop (intent → actions → speech)
  landing/                 hero, live demo, all marketing sections, footer
  app/                     app shell + talk view
  ui/                      Button, Badge, Toggle, Slider, MicButton, Waveform…
lib/
  store.ts                 persisted state (identity, personality, voice,
                           commands, memories, stats)
  engine.ts, engineData.ts on-device conversational engine + content
  voices.ts                voice profiles + SpeechSynthesis selection
  types.ts                 shared types
prisma/schema.prisma       PostgreSQL schema
```

---

## 🔒 Security & privacy

- API keys live **only** in server-side API routes.
- OAuth-first integrations; nothing sensitive is embedded in the frontend.
- Voice commands can never bypass confirmation for consequential actions.
- Custom-voice creation requires explicit ownership/permission consent plus
  full delete controls (recording / voice / model).
- Memory is user-controlled — view, edit, delete, clear, export.
- Wake word is opt-in; no silent always-on listening.

---

## ♿ Accessibility & performance

- Keyboard navigation, aria labels, semantic HTML, high-contrast dark theme.
- Honest audio-status indicators + typed fallback for every voice action.
- `prefers-reduced-motion` support (CSS + MotionConfig + core anims).
- The 3D canvas is lazy-loaded with capped DPR and tuned particle counts on
  mobile.

---

© BETU — "Your Voice. Your Companion."