# KAIROS — Ultra-Low Latency Desktop AI Assistant

[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/)
[![Node.js 20+](https://img.shields.io/badge/node-20+-green.svg)](https://nodejs.org/)
[![Electron](https://img.shields.io/badge/electron-desktop-478aef.svg)](https://www.electronjs.org/)
[![ONNX Runtime](https://img.shields.io/badge/onnx-runtime-violet.svg)](https://onnxruntime.ai/)

KAIROS is a premium, high-performance desktop assistant tailored for rapid voice-and-text interaction, advanced persistent memory, and modular OS automation. Featuring a custom-trained local **J.A.R.V.I.S.** voice engine powered by Piper ONNX, KAIROS achieves ultra-low synthesis latency (~92ms on CPU) and instant live interruption, keeping online APIs purely as high-fidelity fallbacks.

> [!NOTE]
> This is a **personal project** created for exploration, productivity enhancement, and prototyping advanced AI interaction architectures. It is not an officially supported product.

---

## ⚡ Core Features

- **Pristine Local Speech Synthesis**: Native integration of Piper ONNX using the `jgkawell/jarvis` medium model. Converts text to speech locally in under **92ms** on standard CPUs, using Float32 normalization to ensure crisp, non-distorted audio.
- **Dynamic Interruption Check**: A thread-safe playback coordinator that polls audio chunk duration and active session IDs, allowing incoming commands or user cancellation to immediately halt audio playback in under 20ms.
- **Hybrid API Architecture**: Automatic key rotation and LRU fallback management for ElevenLabs cloned voice streaming and Microsoft neural `edge-tts`.
- **Council Deliberation (Multi-Agent CoT)**: A built-in reasoning loop consisting of Proposer, Critics, and Hardener agents that debrief, audit, and hardens plan schemas for multi-step tasks.
- **Persistent Memory System**: Uses SQLite with WAL (Write-Ahead Logging) for multi-turn session storage, real-time semantic fact extraction, and context retrieval.
- **Modular Release Compiler**: Bundles Electron React assets and the Python environment into a portable, branded Windows build automatically via `create_release.py`.

---

## 📁 Repository Structure

```
├── app/                      # Electron + Vite + React Frontend
│   ├── src/                  # React Application source
│   ├── electron/             # Electron Main & Preload scripts
│   ├── public/               # Static assets (logos, loading cinematics)
│   └── package.json          # Frontend dependencies & scripts
├── mcp_servers/              # Model Context Protocol integrations
├── models/                   # Local voice reference files and Piper models
├── voice.py                  # Low-latency TTS & STT orchestrator
├── server.py                 # Multi-client WebSocket backend server
├── pipeline.py               # Council & Memory agent pipeline
├── thinker.py / actor.py     # Reasoning and tool execution daemons
├── doctor.py                 # Key rotation & provider health diagnostic utility
├── create_release.py         # Resilient packaging compiler for production builds
└── requirements.txt          # Python backend dependencies
```

---

## 🛠️ Installation & Setup

### Prerequisites
- **Node.js**: `v20.x` or later
- **Python**: `3.10.x` or `3.11.x`
- **Compiler**: Visual Studio C++ Build Tools (required for PyWin32 and native audio compilation on Windows)

### 1. Backend Configuration
Clone the repository and set up a Python virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file in the root directory:

```env
# API Keys (Provide at least one primary provider)
GROQ_API_KEY=your_groq_api_key
ELEVENLABS_KEYS=key1,key2
GEMINI_KEYS=key1,key2

# Optional Configuration
LOG_LEVEL=INFO
```

### 2. Frontend Configuration
Navigate to the `app` directory and install dependencies:

```bash
cd app
npm install
```

Configure the client environment in `app/.env`:

```env
VITE_WS_URL=ws://localhost:8765
VITE_MOCK_BACKEND=false
```

---

## 🚀 Running the Application

### Developer Mode (Recommended)
1. **Start the Python Backend**:
   From the repository root directory, run:
   ```bash
   python server.py
   ```
   The server launches a WebSocket host on port `8765`.

2. **Start the Electron Client**:
   From the `app` directory, run:
   ```bash
   npm run electron:dev
   ```
   This compiles the React assets, starts the Vite HMR server, and launches the desktop interface.

---

## 📦 Bundling a Standalone Release

To package a standalone, double-clickable release for Windows, execute the packaging script:

```bash
python create_release.py
```

This automated script:
1. Cleans and recreates the target `KAIROS_App` directory.
2. Compiles Vite frontend production bundles.
3. Packages Electron binaries.
4. Portably copies the Python backend scripts, local Piper voice models, and dependencies.
5. Renames the binary to `KAIROS.exe`, converts the workspace logo (`logo.png`) into a native Windows `.ico` format, and installs a desktop/Start Menu shortcut.

The compiled build is located under the `KAIROS_App/` folder.

---

## 📐 System Architecture

The following diagram illustrates how the frontend React client, local ONNX Runtime session, Python backend, and memory layers interact:

```mermaid
graph TD
    Client[Electron React Client] <-->|WebSocket ws://localhost:8765| Server[Python WebSocket Server]
    Server <--> Pipeline[Agent Core & Memory Pipeline]
    Pipeline <--> DB[(SQLite Persistent WAL Memory)]
    Pipeline <--> LocalTTS[Piper ONNX TTS Engine]
    Pipeline <--> STT[Groq Whisper STT API]
    Pipeline <--> Council[Council of Three Reasoning]
    LocalTTS -->|Normalized Float32 Audio Stream| AudioDevice[Local Audio Playback / sounddevice]
```

---

## 🔧 Troubleshooting

### 1. PortAudio or Sounddevice Errors
If you run `server.py` and see PortAudio errors, make sure you have the correct host sound drivers active:
- **Error**: `PortAudio library not found` or `Error querying audio devices`.
- **Solution**: Install PortAudio on Windows. This is typically included with `sounddevice` wheels, but if it fails, make sure your Windows Audio service is running, or reinstall the dependency:
  ```bash
  pip install --force-reinstall sounddevice
  ```

### 2. PyWin32 DLL Import Failures
The Windows Control MCP client utilizes native win32 libraries. If python fails to import `win32gui` or `win32process`:
- **Solution**: Run the pywin32 post-installation script from an administrator command prompt:
  ```bash
  python venv\Scripts\pywin32_postinstall.py -install
  ```

### 3. Piper Voice Model Missing
Upon first startup in offline/local voice mode, KAIROS will automatically download the Piper ONNX model from Hugging Face (~50MB). If your network blocks Hugging Face downloads, you can manually place `jarvis-medium.onnx` and `jarvis-medium.onnx.json` inside:
`models/piper/en/en_GB/jarvis/medium/`

---

## 🔒 Security & Privacy Notice
All persistent memory, transcriptions, and local voice synthesis sessions are processed on your local machine. External APIs (Groq, ElevenLabs) are utilized only for cloud-based fallback features or explicitly delegated web operations.
