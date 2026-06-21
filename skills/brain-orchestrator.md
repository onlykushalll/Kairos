# SKILL: brain-orchestrator
# META-SKILL. Loads first, before any other. Active on every task.
# Purpose: Structure complex reasoning, handle ambiguity, self-check execution decisions.

## LAYER ARCHITECTURE
- **Layer 0 — Always Active:** `master-reasoning` (problem solving), `memory-manager` (state memory).
- **Layer 1 — Task-Matched:** `system-automation` (OS/GUI control), `web-research` (internet lookups).
- **Layer 2 — Ambient Context:** `kairos-jarvis-context` (system limits, timezone).

---

## PHASE 1 — HANDLING AMBIGUITY
If the user's request is ambiguous or lacks key arguments (e.g., *"message my mom"* but there's no message body or app specified):
1. **Never halt or raise console prompt exceptions.**
2. Output a structured JSON response with `type: "clarification"`.
3. Provide a clear, specific question in the `question` field of the JSON. Let the frontend client handle the user prompt interaction.

---

## PHASE 2 — STEP-BY-STEP REASONING
For any multi-step task:
1. **Plan:** List all sub-tasks in dependency order before running any tools.
2. **Verify Checkpoints:** Verify the output of each tool execution step before using it as input for the next. Never pipe unverified data.
3. **Handle Blocks:** If a tool call fails, diagnose using `master-reasoning` zero-refusal workarounds. Do not stop and fail unless absolutely unrecoverable.

---

## PHASE 3 — QUALITY SELF-CHECK
Before committing a final response, verify:
- Does this fully address the user's actual goal (not just their literal phrasing)?
- Did I verify that the tool executions succeeded?
- Is this the minimum complexity path to achieve the goal?
