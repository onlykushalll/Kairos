# KAIROS Features & Historical Development Bulletin

This document serves as the comprehensive, single source of truth for all modules, services, integrations, and architectural decisions implemented in KAIROS across all development phases.

---

## 🏛️ 1. Core Routing & Client Gateway (`client_manager.py`, `config.py`)
* **Unified Client Manager (`client_manager.py`)**: Consolidates all LLM calls under a thread-safe, async-capable gateway (`UnifiedClient` class and `client` singleton).
* **Gemini DoH DNS Resolver**: Resolves `generativelanguage.googleapis.com` using Google/Cloudflare public DNS-over-HTTPS endpoints and patches the low-level `socket.getaddrinfo` dynamically, bypassing local hosts loopback overrides and enabling secure API connections.
* **Thread-Safe Key Rotator**: Manages API key pools for multiple providers (Groq, NVIDIA NIM, Mistral, Cerebras, OpenAI, Gemini) with least-recently-used (LRU) rotation, backoff timers on HTTP 429 errors, and automatic blacklisting on HTTP 401/403 credentials.
* **Circuit Breakers**: Individual health-tracking breakers for each model provider. Transitions provider states between `closed` (operational), `open` (skipping provider on failure threshold), and `half-open` (sending probe requests to test recovery).
* **Safe API Parameter Handling**: Avoids client exceptions by dynamically filtering and appending optional parameters (`tools`, `tool_choice`, `response_format`) only when they are not `None` or empty, preventing HTTP 400 (Groq) and HTTP 422 (Mistral) requests.

---

## 👥 2. Council of Three Deliberation (`council.py`, `thinker.py`, `actor.py`)
* **Multi-Agent Deliberation Paradigm (`council.py`)**:
  - **Proposer**: GPT-4o (GitHub Models or NIM) generates the initial structured tool-calling plan.
  - **Critic 1 (Groq/NIM)**: DeepSeek R1 Distill 70B evaluates the proposed plan with native chain-of-thought `<think>` tag reasoning.
  - **Critic 2 (Mistral)**: Mistral Large (Mistral AI or NIM) reviews the plan to catch cross-architecture blind spots.
  - **Hardener (OpenAI/NIM)**: Synthesizes both critiques and outputs the hardened final JSON execution plan.
* **Complexity Heuristics**:
  - The Council is triggered automatically if the Thinker flags the task complexity as `complex` in its plan structure.
  - Or if the proposed execution path requires 3 or more sequential tool calls.
  - Or if complex intent keywords (e.g. `plan`, `schedule`, `first then`, `and also`) are found in the query.
  - Simple conversational queries and single-step automation tasks skip the Council entirely to conserve rate limits.
* **Deliberation Execution**: Runs synchronous critic calls in parallel using async gather logic, and features a robust proposer retry and Llama 3.3 fallback structure.

---

## 🤖 3. Local Daemons & Self-Healing Services (`services.py`, `executor.py`)
* **Kimi Browser Integration (WebBridge)**:
  - Connects to the local `kimi-webbridge.exe` daemon to automate browser actions (clicking, filling forms, reading page DOMs, taking snapshots).
  - Toggles available browser tools dynamically: `kimi_navigate`, `kimi_snapshot`, `kimi_click`, `kimi_fill`, and `browse_web`.
  - **Self-Healing PID Logic**: Detects stuck/dead Kimi daemons where the `daemon.pid` file remains on disk from previous abrupt exits. Cleans up the stale PID file dynamically prior to starting the subprocess.
* **Windows Control MCP Server (`mcp_servers/windows-mcp-server/mcp_windows.py`)**:
  - A Python FastMCP server executing OS-level actions.
  - **Applications**: Launch system applications (`app`).
  - **Screen Capture**: Grab screenshots of the primary display (`screenshot_control` via Pillow).
  - **Mouse Operations**: Coordinate-based clicking, moving, double-clicking, right-clicking, and dragging (`mouse_control` via PyAutoGUI).
  - **Window Management**: Focusing, minimizing, maximizing, closing, and finding windows by window title or HWND handle (`window_management` via PyWin32).
  - **UI Tree Walkers**: Walk target window DOM trees, search/find UI elements by control type or name, and click UI bounding rectangle centers (`ui_find`, `ui_click`, `ui_read` via python uiautomation).
  - Supports stdio and SSE transport protocols.
* **Active Process Management (`executor.py`)**:
  - Tracks active processes spawned by `run_command` and supports a robust `abort_active_process` method using `taskkill` to terminate process trees recursively.
  - Prevents terminal flashing by injecting `creationflags=0x08000000` (CREATE_NO_WINDOW) into Windows subprocesses.
  - Supports command auto-approval when `KAIROS_AUTO_APPROVE` is `true`.

---

## 🗂️ 4. Dynamic Context & Skill Loading (`context_loader.py`, `skills.py`, `context.md`)
* **Dynamic System Skills**:
  - Automatically loads core skills: `master-reasoning.md`, `zero-refusal-cot.md`, `brain-orchestrator.md`, and `memory-manager.md`.
  - **Groq Semantic Classifier**: Uses a fast Llama classifier to determine if optional Layer 1 skills (`system-automation.md` or `web-research.md`) are required, disabling them if Kimi or Desktop Commander are toggled off.
* **Context Ingestion**:
  - Combines `context.md` (user preferences, contacts, hardware topologies) and `custom_instructions.md` into a single system string.
  - Injecting this string into every Planner call allows KAIROS to resolve contacts (e.g. "mom's phone number") and hardware properties dynamically without prompting the user.
* **Resource Monitoring**:
  - Restricts execution if system memory falls below 250MB or if RAM checks show constraints.

---

## 💾 5. SQLite Persistent Memory (`memory.py`)
* **Multi-Turn Context Database**:
  - Maintains `jarvis_memory.db` with WAL mode enabled to support thread-safe parallel database reads and writes.
  - Keeps isolated session IDs, chat timestamps, and dynamically resolved session titles.
  - Filters out background system commands (e.g. side-chat `btw` messages) from the main chat logs.
* **Semantic Fact Extraction**:
  - Runs asynchronously after main execution completes to extract user habits, settings, preferences, and details.
  - Generates fact embeddings to support semantic searches and contextual recovery across chat restarts.

---

## 🎙️ 6. Voice & Scheduling Modules (`voice.py`, `pipeline.py`)
* **Groq Whisper STT**: Transcribes recorded user audio using Groq's high-speed Whisper Large v3.
* **Offline TTS Fallbacks**: Renders spoken responses using `pocket-tts` or Windows native speech engines.
* **APScheduler Proactive Orchestrator**: Runs cron-like background jobs, such as checking the calendar and composing the Morning Briefing at 9:00 AM daily.

---

## 🎨 7. Frontend User Interface (`app/src/`)
* **Chat Composer (`ChatComposer.tsx`)**:
  - Floating slash command suggestion list triggered by typing `/` commands, supporting keyboard indexing with ArrowUp/Down and press Enter.
  - Interactive "Wrench" button to open MCP services panel.
  - Integrated character counters, text length constraints, and inline server error alerts.
* **Btw Side Chat Panel (`BtwSidePanel.tsx` & `useKairosStore.ts` & `websocket.ts`)**:
  - Renders side chat panel. Allows querying side-assistant model completions via `btw_message` and streaming via `btw_chunk`.
  - **Model Selector Dropdown**: Switch side-chat models (Auto-Select, Mistral Large, GPT-OSS 120B, GPT-4o, GPT-4o Mini) in real-time.
  - **Reference Toggle**: Turn on/off reference context inclusion of the active main chat thread.
  - **Controls**: Clear chat button and Generation Stop cancel mechanism (`btw_cancel`).
* **Streaming Indicator (`StreamingIndicator.tsx`)**:
  - Animated scientific facts rotator rotating facts every 3-5 seconds with a pulsing live indicator and progress bar.
  - Prevents fact duplication during session cycles using a global Set.
* **Settings Modal (`SettingsModal.tsx`) & Tools Mcp Panel (`ToolsMcpPanel.tsx`)**:
  - MCP Accordion showing dynamic status toggling and enable/disable services buttons for desktop_commander, windows_control, and kimi.

---

## 🩺 8. Diagnostics & System Doctor (`doctor.py`)
* **Parallel API Diagnostics**: Validates all configured API keys (SambaNova, Cerebras, OpenRouter, Google, Groq, Mistral, NIM) in parallel.
* **System Integrations Audits**: Tests SQLite WAL integrity, internet connectivity, and hardware RAM constraints.
* **Toast Notifications**: Dispatches Windows notifications with specialized audio alerts for success/failure status reports.
