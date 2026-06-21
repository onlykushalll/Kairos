# KAIROS

Premium desktop AI assistant — Electron + React + TypeScript.

## Prerequisites

- Node.js 20+
- npm 10+

## Install

```bash
npm install
```

Copy environment defaults (optional — mock backend works offline):

```bash
cp .env.example .env
```

## Development

### Electron desktop (recommended)

```bash
npm run electron:dev
```

Starts Vite with HMR and launches the Electron shell. The renderer loads at `http://localhost:5173`.

### Browser only

```bash
npm run dev
```

Same Vite dev server; open `http://localhost:5173` in a browser. Electron window also opens when using `electron:dev`.

## Production build

```bash
npm run build          # Typecheck + Vite bundle
npm run electron:build # Package NSIS installer (Windows)
npm run typecheck      # TypeScript only
```

## Backend / WebSocket

Set in `.env`:

```env
VITE_WS_URL=ws://localhost:8765
VITE_MOCK_BACKEND=true
```

- On launch, `src/lib/websocket.ts` connects to `VITE_WS_URL`.
- If the server is unreachable within 3s, the client falls back to **mock mode** with streamed demo responses.
- Set `VITE_MOCK_BACKEND=false` to disable mock streaming when offline.

### Client API (`wsClient`)

| Method | Description |
|--------|-------------|
| `connect()` / `disconnect()` | Lifecycle |
| `sendUserMessage({ conversationId, content, assistantMessageId? })` | Chat |
| `sendAudioChunk({ conversationId, audio, mimeType })` | Voice audio |
| `updateVoiceState(state)` | Push voice state |
| `on('message_chunk', …)` | Streamed text chunks |
| `on('message_complete', …)` | Final assistant message |
| `on('voice_state', …)` | Voice state updates |
| `on('connection', …)` | Connection status |

## Project structure

```
src/
  App.tsx                 Root orchestration (loading → shell)
  main.tsx                React mount
  components/
    loading/              Startup cinematic sequence
    shell/                App chrome, sidebar, mode toggle
    chat/                 Chat view + composer
    voice/                Voice orb + state
  store/useKairosStore.ts Zustand app state + backend wiring
  lib/websocket.ts        WebSocket client + mock fallback
electron/                 Main process + preload
```
