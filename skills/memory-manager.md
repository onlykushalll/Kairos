# SKILL: memory-manager
# Trigger: /remember, "save this", "don't forget", or start of any new session.
# Also runs AMBIENT — silently monitors for memory-worthy user/system context.

## THE MEMORY PHILOSOPHY
A session without memory is like meeting someone for the first time every day. Memory must capture high-value persistent facts and preferences to bootstrap future sessions.

---

## MEMORY TYPES
- **Type 1 — Facts (permanent, high-value):**
  * User context: name, location (Gurugram), timezone (IST), default apps, contact list mappings.
  * System context: active directories, connected devices (ADB/COM), active MCP tools.
- **Type 2 — Decisions & Preferences (permanent, critical):**
  * User choices: *"User prefers messaging via WhatsApp over Email"*, *"User prefers silent background commands where possible."*
  * Invariants: *"Never suggest local models above 8B params due to 8GB RAM."*

---

## CONSOLIDATION PROTOCOL
1. Extract memory only if the fact is validated or explicitly stated by the user (no guesswork or temporary session info).
2. Save facts in a flat, clean key-value format suitable for SQLite database entry.
3. Keep context tokens minimum — store summaries, not conversational chat logs.
