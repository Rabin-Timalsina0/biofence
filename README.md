# WildWatch — Chitwan National Park

Wildlife monitoring dashboard for Chitwan National Park, Nepal. React ops UI + canvas simulation via `postMessage`.

## Setup

```bash
npm install
cp .env.example .env   # or edit .env
# Set VITE_ANTHROPIC_API_KEY in .env for AI Analyst
npm run dev
```

Open http://localhost:5173 — default route is `/dashboard`.

## Routes

| Path | Page |
|------|------|
| `/dashboard` | Stats, alert feed, zone chart |
| `/simulation` | Full-screen map + controls |
| `/analyst` | Map + Claude chat |
| `/ranger-ops` | Ranger dispatch & patrol log |

## Simulation bridge

`public/wildwatch.html` runs in an iframe. Parent and iframe communicate only through `postMessage` (see `src/hooks/useSimBridge.js`).

## Tech

Vite, React 18, React Router v6, Tailwind, Zustand, Recharts, Anthropic SDK.
