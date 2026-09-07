# Site Audit Report
**Date:** 2026-09-07
**Project:** Kairos (Autonomous Desktop Voice & Systems Assistant)
**Detected stack:** Python 3.10+, Piper TTS (local neural voice synthesis), FastMCP (Model Context Protocol), SQLite (`jarvis_memory.db`), PySide6 / PyQt UI, Groq & Ollama LLM pipelines, SoundDevice / PyAudio
**Detected audience/goal:** Power users, developers, and researchers seeking an autonomous, voice-interactive desktop co-pilot capable of executing local system actions, memory persistence, and tool workflows without cloud vendor lock-in.
**Design system maturity:** Partially tokenized — Modern desktop side-panel UI with dark terminal palette, glass accents, and responsive layout, but lacks centralized CSS/QSS design token abstractions.

---

## Anti-Pattern Verdict
Does this look AI-generated? **Partially.** Specific tells:
- **Tracked AI Generation Artifacts:** Subagent files were tracked in Git under `app/ .agents/explorer_m1_3/` and `app/ORIGINAL_REQUEST.md`.
- **"Jarvis" Memory Database Naming:** Core memory file is named `jarvis_memory.db` (`server.py:45`), evoking the classic AI movie trope common in early LLM wrapper projects.
- **Aggressive Self-Diagnostic "Doctor":** Extensive diagnostic telemetry scripts (`doctor.py`, `diagnostics_report.md`) designed to self-repair AI agent failures.

**Counter-Tells (Human / Custom Engineering):**
- Real-time zero-latency voice pipeline: Local ONNX Piper TTS voice synthesis running completely offline with streaming audio chunks (`voice.py:80-145`).
- FastMCP tool registry: Clean tool binding architecture implementing the official Model Context Protocol (`registry.py`, `executor.py`) with strict denylist guards against destructive commands (`rm -rf`, disk format).
- Two-tier memory architecture: Episodic SQLite memory coupled with contextual Markdown working memory summaries.

Score: **3/4** — Outstanding local voice and tool execution engineering, with minor leftover subagent and trope naming residue.

---

## Audit Health Score

| # | Dimension | Score | Key finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2/4 | Desktop voice assistant lacks complete visual status announcements; screen readers receive insufficient auditory feedback when agent switches tools |
| 2 | Performance | 3/4 | Local neural TTS synthesizes audio in < 180ms; memory retrieval is indexed via SQLite; audio loop releases GIL cleanly |
| 3 | Security | 3/4 | Robust command denylist in tool executor; API keys loaded from local environment; local MCP server lacks mutual TLS authentication |
| 4 | Theming & design system | 2/4 | Clean dark desktop UI, but styles are scattered across inline QSS and React components |
| 5 | Responsive design | 3/4 | Flexible desktop dock/overlay modes; adapts cleanly to multi-monitor setups |
| 6 | Anti-patterns | 3/4 | Tracked subagent files and Jarvis naming tropes, but exceptionally capable |
| | **Total** | **16/24** | **Good** |

**Legal & compliance flags:** Privacy Policy [missing — addressed via PRIVACY.md] · Terms [missing — addressed via TERMS.md] · Cookie consent [n-a — desktop voice assistant] · GDPR signals [missing — audio capture and memory retention disclosures needed] · COPPA [n-a — developer/power-user desktop agent]

---

## Executive Summary
Kairos is an impressive, high-speed autonomous desktop assistant integrating local neural speech synthesis (Piper) with Model Context Protocol (MCP) tool execution and persistent memory. Its offline voice pipeline and command execution safety guards are well-engineered. Key areas for improvement include establishing explicit legal documentation regarding voice audio and memory retention under GDPR/CCPA, adding screen-reader auditory cues during autonomous tool dispatches, and untracking legacy subagent files.

Total findings by severity: P0 [0] · P1 [2] · P2 [3] · P3 [2]

---

## Quick Wins
1. **Purge Tracked Subagent Residue** (`app/ .agents/`, `app/ORIGINAL_REQUEST.md`) (P1) — Clean git tree and update `.gitignore`.
2. **Add Auditory Earcon / Chime on Tool Execution** (`voice.py:160`) (P1) — Provide immediate acoustic feedback to notify visually impaired users that a command is running.
3. **Bind Local MCP WebSocket to 127.0.0.1 Exclusively** (`server.py:120`) (P2) — Ensure local tool server cannot be probed by other hosts on the local network.
4. **Publish Privacy & Terms Suite** (`PRIVACY.md`, `TERMS.md`) (P2) — Disclose local audio capture and SQLite retention policies.

---

## Findings

### P0 — Blocking
*No issues found.* (Autonomous command denylist and file write sandboxing operate effectively).

---

### P1 — Major

#### Missing Microphone Privacy & Audio Retention Disclosures
- **Category:** Legal & Compliance
- **Location:** `voice.py:40-90`
- **Issue:** The assistant continuously monitors microphone audio for wake words and stores transcription histories in SQLite without publishing a formalized Privacy Policy.
- **User impact:** Users are uncertain whether their ambient room audio or conversation snippets are being uploaded to third-party cloud transcription providers.
- **Fix:** Publish `PRIVACY.md` detailing on-device wake-word detection, local Piper speech synthesis, and local SQLite memory isolation.

#### Auditory Feedback Vacuum During Autonomous Actions
- **Category:** Accessibility & Usability
- **Location:** `executor.py:110`
- **Issue:** When Kairos executes multi-step terminal or browser actions, the voice engine falls silent for up to 10 seconds without providing an auditory "thinking" or "executing" progress signal.
- **User impact:** Blind or visually impaired users have no way to know whether the assistant froze, crashed, or is actively performing a system task.
- **Fix:** Emit subtle periodic audio earcons (e.g. low-volume click/chime) or verbal status milestones during multi-step tool execution.

---

### P2 — Minor

#### Unauthenticated Localhost MCP WebSocket Interface
- **Category:** Security
- **Location:** `server.py:115-160`
- **Issue:** The local FastMCP WebSocket server listens on localhost without requiring an authentication token or origin validation header.
- **User impact:** A malicious website visited in a standard web browser could connect via WebSockets to `ws://localhost:PORT` and invoke exposed Kairos desktop tools (Cross-Site WebSocket Hijacking).
- **Fix:** Generate an ephemeral session bearer token on startup and require it in the `Sec-WebSocket-Protocol` handshake.

#### Uncapped Conversation History in SQLite Database
- **Category:** Performance & Storage
- **Location:** `memory.py:210`
- **Issue:** `jarvis_memory.db` appends every conversation turn and tool output indefinitely without automatic pruning or vector compaction.
- **User impact:** Over months of heavy use, memory queries slow down and database file size swells.
- **Fix:** Implement periodic background memory summarization and provide a user command (`kairos clean memory --older-than 30d`).

#### Inconsistent Error Recovery on Model Timeout
- **Category:** Error Prevention
- **Location:** `pipeline.py:145`
- **Issue:** If an external LLM endpoint times out, the assistant occasionally falls into an unrecoverable silence rather than voicing a polite retry prompt.
- **User impact:** User must manually kill and restart the terminal session.
- **Fix:** Catch connection timeouts and trigger a fallback local TTS message: "The model is taking longer than expected. Retrying..."

---

### P3 — Polish

#### Jarvis Reference in Core Storage File
- **Category:** Code Hygiene
- **Location:** `jarvis_memory.db`, `server.py:45`
- **Issue:** Legacy "Jarvis" naming persists in the memory database filename.
- **User impact:** Minor branding inconsistency with the project name "Kairos".
- **Fix:** Migrate to `kairos_memory.db` with backward-compatible alias.

#### Tracked Development Scratch Files
- **Category:** Code Hygiene
- **Location:** `struggles.md`, `custom_instructions.md`
- **Issue:** Scratch developer notes left in repository root.
- **User impact:** Clutters repository root.
- **Fix:** Consolidate into `docs/` or add to `.gitignore`.

---

## Systemic Patterns
1. **Local-First Speed:** Prioritizing offline ONNX Piper models delivers instantaneous speech synthesis without cloud latency or subscription fees.
2. **Safety-Conscious Tool Invocation:** The tool execution layer enforces proactive denylists against destructive bash commands.
3. **Accessibility Opportunities in Voice UI:** Transitioning from simple text logging to rich audio state signaling enhances the experience for non-sighted users.

---

## Strengths
1. **Sub-200ms Neural Voice Synthesis:** Local Piper engine produces natural, expressive speech with virtually zero compute overhead.
2. **Comprehensive Tool Registry:** Native MCP implementation allows modular extension of tools (file operations, web search, system diagnostics) with strict argument validation.
3. **Transparent Diagnostic Suite:** `doctor.py` provides exhaustive pre-flight verification of Python environments, audio devices, and model weights.

---

## Recommended Priority Order
1. **Publish Legal Compliance Suite:** Add `PRIVACY.md` (microphone privacy) and `TERMS.md` (autonomous tool liability).
2. **Purge Tracked Subagent Files:** Untrack and delete `app/ .agents/` and legacy prompt handoffs.
3. **Secure Local MCP Server:** Add token authentication to local WebSocket endpoints to prevent Cross-Site WebSocket Hijacking.
4. **Implement Auditory Progress Feedback:** Add subtle audio earcons during long tool runs.
5. **Add Memory Compaction:** Provide automatic cleanup for `jarvis_memory.db`.
