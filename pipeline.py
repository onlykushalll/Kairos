"""
pipeline.py — The conductor.

Fixes applied (ultrareview v5):
  AR1: max_steps now enforced — plan steps capped at config.max_steps
  AR2: All tool names validated BEFORE any step executes
  N3:  Explicit log when falling back from Actor to Thinker
"""

# ============================================================================
# Section 1 — Imports & Utility Interceptors
# ============================================================================

import json
import logging
from typing import Optional

from config import Config, load_config
from registry import get_all_tools
from thinker import Thinker
from actor import Actor
from executor import MCPExecutor
from council import Council, needs_council
import re
from context_loader import load_context
from memory import Memory
import httpx
import requests

logger = logging.getLogger(__name__)


class PipelineError(Exception):
    def __init__(self, code: str, detail: str = ""):
        self.code = code
        self.detail = detail
        super().__init__(f"{code}: {detail}" if detail else code)



def check_predictable_msg(user_input: str) -> Optional[str]:
    """
    Check if the user input is a common greeting, closing, or basic status query.
    If so, returns a static response immediately to avoid wasting API tokens.
    """
    cleaned = user_input.strip().lower()
    # Remove basic punctuation
    cleaned = re.sub(r'[?.!,]', '', cleaned).strip()

    # Greetings
    greetings = {r"^(hi|hello|hey|yo|howdy|hola|greetings|hi there|hello there)$"}
    if any(re.match(pattern, cleaned) for pattern in greetings):
        return "Hello! How can I help you today?"

    # Closings
    closings = {r"^(bye|goodbye|see ya|cya|exit|quit|talk to you later)$"}
    if any(re.match(pattern, cleaned) for pattern in closings):
        return "Goodbye! Have a great day!"

    # Identity / Basic queries
    identity = {
        r"^(who are you|what is your name|whats your name)$": 
            "I am KAIROS, your premium desktop task assistant. I am ready to help you browse the web, run automation tasks, or query systems. How can I help you?",
        r"^(what are you doing|what r u doin|whats up|sup)$":
            "I am currently ready to process any task or question you have. What would you like me to do?",
        r"^(how are you|how are you doing)$":
            "I'm running optimally and fully ready to help. How are you doing?"
    }
    for pattern, response in identity.items():
        if re.match(pattern, cleaned):
            return response

    return None


# ============================================================================
# Section 2 — Pipeline Orchestrator Initialization
# ============================================================================

import threading

class Pipeline:
    def __init__(self, config: Optional[Config] = None):
        self.config = config or load_config()
        self.thinker = Thinker(self.config)
        self.actor = Actor(self.config)
        self.executor = MCPExecutor()
        self.council = Council(self.config)
        self._history_lock = threading.RLock()
        self.history: list[dict] = []
        self.tools = get_all_tools()
        if self.executor.composio:
            try:
                # Retrieve active connected accounts to find active toolkits
                accounts = self.executor.composio.connected_accounts.list()
                active_toolkits = list({a.toolkit.slug for a in accounts.items if a.status in ("ACTIVE", "active") and a.toolkit and a.toolkit.slug})
                
                # Exclude whatsapp toolkit explicitly
                active_toolkits = [tk for tk in active_toolkits if "whatsapp" not in tk.lower()]
                
                if active_toolkits:
                    composio_tools = self.executor.composio.tools.get(user_id="default", toolkits=active_toolkits)
                    for tool in composio_tools:
                        tool_name = tool.get("function", {}).get("name", "")
                        # Exclude any tools containing whatsapp
                        if "whatsapp" not in tool_name.lower():
                            self.tools.append(tool)
                    logger.info(f"[Pipeline] Loaded {len(self.tools) - len(get_all_tools())} dynamic tools from Composio: {active_toolkits}")
                else:
                    logger.info("[Pipeline] No active Composio connectors found.")
            except Exception as e:
                logger.warning(f"[Pipeline] Failed to load Composio tools: {e}")

        from context_loader import load_custom_instructions
        self.context = load_context()
        custom = load_custom_instructions()
        if custom:
            self.context = f"{self.context}\n\n## CUSTOM INSTRUCTIONS\n{custom}"
        self.memory = Memory()
        if self.context:
            logger.info("[Pipeline] Personal context and custom instructions loaded")

        # Force availability check at startup
        actor_ok = self.actor.is_available(force_recheck=True)
        if not actor_ok:
            logger.warning(
                "[Pipeline] Actor (NVIDIA NIM) unavailable at startup. "
                "Will recheck every 60s. Thinker used as fallback until then."
            )

    def _estimate_tokens(self, text: str) -> int:
        return len(text) // 4

    def _sleep_cancellable(self, seconds: float, cancel_check=None):
        import time
        steps = int(seconds / 0.1)
        for _ in range(steps):
            if cancel_check and cancel_check():
                raise PipelineError("cancelled")
            time.sleep(0.1)
        remainder = seconds - (steps * 0.1)
        if remainder > 0:
            if cancel_check and cancel_check():
                raise PipelineError("cancelled")
            time.sleep(remainder)

# ============================================================================
# Section 3 — End-to-End Execution Flow
# ============================================================================

    def run(self, user_input: str, cancel_check=None, executor=None) -> str:
        """Process a user request end-to-end. Returns natural language response."""
        try:
            user_input = user_input.strip()
            if not user_input:
                return "I didn't catch that. Could you repeat?"

            session_id_snapshot = self.memory.session_id
            exec_to_use = executor or self.executor

            # Clear temporary embedding cache for this turn
            try:
                self.memory.clear_embedding_cache()
            except Exception:
                pass

            is_fast_mode = False
            if user_input.startswith("/fast"):
                is_fast_mode = True
                user_input = user_input[5:].strip()
                logger.info("[Pipeline] Fast mode requested. Planning via Groq...")

            # Intercept clear memory command
            if user_input.lower().startswith("/clear"):
                if not user_input.lower().startswith("/clear confirm"):
                    return "⚠️ **WARNING:** This will permanently delete all conversation history, sessions, tool logs, learned facts, and memory journals. To proceed, please type `/clear confirm`."
                
                logger.info("[Pipeline] Clear chats command received and confirmed.")
                self.clear_chats()
                self.clear_history()
                return "All conversation history, sessions, tool logs, learned facts, and memory journals have been cleared successfully."

            # Intercept morning briefing command
            if user_input.lower().strip() == "/briefing":
                logger.info("[Pipeline] Morning briefing requested manually.")
                return self.generate_morning_briefing()

            # Intercept greetings and predictable queries to avoid wasting LLM API quota
            predictable_response = check_predictable_msg(user_input)
            if predictable_response:
                logger.info(f"[User] {user_input} (Intercepted predictable greeting/query)")
                return predictable_response

            logger.info(f"\n{'='*60}")
            logger.info(f"[User] {user_input}")

            # Combine personal context + dynamic skills + learned memory facts
            import skills
            skill_ctx = skills.compile_active_skills(user_input, self.config)

            full_context = self.context
            if skill_ctx:
                full_context = f"{full_context}\n\n{skill_ctx}"
            memory_ctx = self.get_memory_context(user_input)
            if memory_ctx:
                full_context = f"{full_context}\n\n{memory_ctx}"

            # Filter tools dynamically based on Windows Control and MCPilot service status
            import services
            active_tools = []
            is_win_control_running = services.windows_control_status()
            is_mcpilot_running = services.mcpilot_status()
            is_kimi_running = services.kimi_status()
            for t in self.tools:
                name = t.get("function", {}).get("name", "")
                if name.startswith("windows_control_"):
                    if is_win_control_running:
                        active_tools.append(t)
                elif name.startswith("kimi_"):
                    if is_kimi_running:
                        active_tools.append(t)
                elif name in ("read_file", "write_file", "list_files", "run_command", "open_application", "open_url"):
                    if is_mcpilot_running:
                        active_tools.append(t)
                else:
                    active_tools.append(t)

            # Estimate token count and snapshot history under lock
            with self._history_lock:
                total_payload_text = user_input + json.dumps(active_tools) + json.dumps(self.history) + full_context
                estimated_tokens = self._estimate_tokens(total_payload_text)
                if estimated_tokens > 60000:
                    logger.warning(f"[Pipeline] Context too large ({estimated_tokens} tokens), trimming history to last 6 messages.")
                    self.history = self.history[-6:]
                history_snapshot = list(self.history)

            plan = self.thinker.plan(user_input, active_tools, history_snapshot, full_context, fast_mode=is_fast_mode)

            plan_type = plan.get("type", "conversation")
            logger.info(f"[Thinker] Type: {plan_type} | Intent: {plan.get('intent', '')}")

            # ── Conversational response ──────────────────────────────────────
            if plan_type == "conversation":
                response = plan.get("response", "I'm not sure how to help with that.")
                self._update_history(user_input, response)
                return response

            # ── Clarification needed ─────────────────────────────────────────
            if plan_type == "clarification":
                question = plan.get("question", "Could you clarify your request?")
                self._update_history(user_input, question)
                return question

            # ── Tool use ─────────────────────────────────────────────────────
            steps = plan.get("steps", [])
            if not steps:
                response = "I understood your request but couldn't find the right tools. Could you be more specific?"
                self._update_history(user_input, response)
                return response

            # ── Council deliberation for complex tasks ───────────────────
            if not is_fast_mode and needs_council(plan, user_input):
                plan = self.council.deliberate(plan, user_input, active_tools, full_context)
                steps = plan.get("steps", [])

            # Fix AR1: cap steps at max_steps before executing anything
            if len(steps) > self.config.max_steps:
                logger.warning(
                    f"[Pipeline] Plan has {len(steps)} steps, capping at {self.config.max_steps}"
                )
                steps = steps[:self.config.max_steps]

            # Fix AR2: validate ALL tool names before executing ANY step against dynamic tools
            valid_tool_names = {t.get("function", {}).get("name") for t in active_tools if t.get("type") == "function"}
            invalid_tools = [
                s.get("tool_name") for s in steps
                if s.get("tool_name", "") not in valid_tool_names
            ]
            if invalid_tools:
                response = (
                    f"I planned the steps but some required tools aren't available: "
                    f"{invalid_tools}. Please connect them or add them to the registry."
                )
                self._update_history(user_input, response)
                return response

            logger.info(f"[Thinker] Executing {len(steps)} step(s)")

            steps_results = []
            context_from_previous: Optional[str] = None

            for step in steps:
                if cancel_check and cancel_check():
                    raise PipelineError("cancelled")
                step_num  = step.get("step_number", "?")
                tool_name = step.get("tool_name", "")
                purpose   = step.get("purpose", "")
                params_hint = step.get("params_hint", {})

                logger.info(f"[Step {step_num}] {purpose} → {tool_name}")

                step_tools = [t for t in active_tools if t.get("function", {}).get("name") == tool_name]

                # Enrich message with previous step context if available
                message_for_actor = user_input
                if context_from_previous:
                    message_for_actor = (
                        f"{user_input}\n"
                        f"[Context from previous step: {context_from_previous}]"
                    )

                # ── Formatter selection (Primary Actor / Fallback Thinker) ──
                tool_call = None
                if self.actor.is_available():
                    tool_call = self.actor.call(message_for_actor, step_tools, params_hint)

                if tool_call is None:
                    logger.warning(
                        f"[Pipeline] Actor formatter failed or offline for '{tool_name}'. "
                        f"Falling back to Thinker formatter."
                    )
                    tool_call = self._format_tool_call_with_thinker(
                        message_for_actor, step_tools, params_hint, cancel_check
                    )

                if tool_call is None:
                    logger.error(f"[Step {step_num}] Both Actor and Thinker fallback failed")
                    steps_results.append({
                        "step": step_num,
                        "tool": tool_name,
                        "success": False,
                        "error": "Could not format tool call — both Actor and Thinker fallback failed"
                    })
                    continue

                # ── Executor runs the tool ───────────────────────────────
                result = exec_to_use.execute(tool_call)
                logger.info(f"[Executor] {result}")

                steps_results.append({"step": step_num, "tool": tool_name, **result})
                # Log tool execution to memory
                self.memory.log_tool(
                    tool_name=tool_name,
                    args=tool_call.get("function", {}).get("arguments", {}),
                    result=result.get("result", result.get("error", "")),
                    success=result.get("success", False),
                    session_id=session_id_snapshot
                )
                if result.get("success"):
                    context_from_previous = result.get("result", "")
                else:
                    logger.error(f"[Step {step_num}] Failed: {result.get('error')}")
                    err_msg = str(result.get("error", ""))
                    if "404" in err_msg or "not found" in err_msg.lower():
                        raise PipelineError("tool_failed", tool_name)
                    break

            # ── Thinker synthesizes final response ───────────────────────
            logger.info("[Thinker] Synthesizing response...")
            with self._history_lock:
                history_snapshot = list(self.history)
            response = self.thinker.synthesize(user_input, steps_results, history_snapshot, fast_mode=is_fast_mode)

            self._update_history(user_input, response)
            return response
        except PipelineError:
            raise
        except (httpx.ConnectError, requests.ConnectionError) as e:
            logger.error(f"[Pipeline] Connection error: {e}")
            raise PipelineError("no_internet")
        except Exception as e:
            err_str = str(e).lower()
            if "429" in err_str or "rate limit" in err_str:
                raise PipelineError("rate_limited")
            logger.error(f"[Pipeline] Unexpected error in run: {e}", exc_info=True)
            raise PipelineError("having_trouble", str(e))

    def _format_tool_call_with_thinker(
        self,
        user_message: str,
        tools: list[dict],
        params_hint: dict,
        cancel_check = None,
    ) -> Optional[dict]:
        """
        Use Thinker models via client_manager for tool calling.
        """
        if not tools:
            logger.error("[Pipeline] No tools provided for Thinker tool formatter.")
            return None

        from client_manager import client
        
        messages = [
            {
                "role": "system",
                "content": "You are a function calling assistant. Call the appropriate function based on the user request."
            },
            {"role": "user", "content": user_message}
        ]
        if params_hint:
            messages[0]["content"] += f"\nParameter hints: {json.dumps(params_hint)}"

        logger.info("[Pipeline] Formatting tool call using client_manager with role 'thinker'")
        try:
            response = client.chat.completions.create(
                role="thinker",
                messages=messages,
                tools=tools,
                tool_choice="auto",
                temperature=0.1,
            )
            choice = response.choices[0]
            tool_calls = getattr(choice.message, "tool_calls", None)
            if tool_calls:
                tc = tool_calls[0]
                logger.info("[Pipeline] Success formatting tool call using client_manager role 'thinker'")
                return {
                    "function": {
                        "name": tc.function.name,
                        "arguments": json.loads(tc.function.arguments, strict=False)
                    }
                }
        except Exception as e:
            logger.warning(f"[Pipeline] client_manager tool formatter failed: {e}")
        return None

# ============================================================================
# Section 4 — Persistent Memory Storage & State Trimming
# ============================================================================

    def _update_history(self, user_message: str, assistant_response: str):
        """Maintain bounded in-session history AND persist to SQLite."""
        with self._history_lock:
            self.history.append({"role": "user",      "content": user_message})
            self.history.append({"role": "assistant", "content": assistant_response})
            limit = self.config.history_limit
            if len(self.history) > limit:
                self.history = self.history[-limit:]
        # Persist to memory
        self.memory.save_turn(user_message, assistant_response)
        self.memory.extract_facts(user_message, assistant_response)

    def clear_history(self):
        """Reset conversation memory."""
        with self._history_lock:
            self.history = []
        logger.info("[Pipeline] History cleared.")

    def clear_chats(self):
        """Clear all conversation history, tool logs, learned facts, and sessions from the SQLite database and delete journal files."""
        import os
        with self.memory._conn() as conn:
            conn.execute("DELETE FROM conversations")
            conn.execute("DELETE FROM tool_executions")
            conn.execute("DELETE FROM learned_facts")
            conn.execute("DELETE FROM sessions")
            conn.commit()
        logger.info("[Pipeline] SQLite database cleared (conversations, tool_executions, learned_facts, sessions).")
        
        # Start a new session so future logs are valid
        self.memory._start_session()
        
        # Delete memory files if they exist in the root directory
        base_dir = os.path.dirname(os.path.abspath(__file__))
        for filename in ["user_memory.md", "struggles.md"]:
            file_path = os.path.join(base_dir, filename)
            if os.path.exists(file_path):
                try:
                    os.remove(file_path)
                    logger.info(f"[Pipeline] Deleted memory journal: {file_path}")
                except Exception as e:
                    logger.error(f"[Pipeline] Failed to delete {filename}: {e}")

    def get_memory_context(self, query: Optional[str] = None) -> str:
        """Get memory-based context to inject into Thinker."""
        parts = []
        facts = self.memory.recall_all_formatted(query=query)
        if facts:
            parts.append(facts)
        past_sessions = self.memory.get_session_summary_history(limit=3)
        if past_sessions:
            parts.append(past_sessions)
        return "\n\n".join(parts)


    def new_conversation(self) -> int:
        """Start a fresh conversation. Clears in-memory history, new DB session."""
        with self._history_lock:
            self.history = []
        return self.memory.new_session()

    def switch_conversation(self, session_id: int) -> list[dict]:
        """
        Switch to an existing conversation. Reloads its history into
        pipeline.history so the AI has context of that conversation.
        """
        db_messages = self.memory.switch_session(session_id)
        # Convert DB format to in-memory history format, capped at history_limit
        with self._history_lock:
            self.history = [
                {"role": m["role"], "content": m["content"]}
                for m in db_messages
            ][-self.config.history_limit:]
        return db_messages

    def list_conversations(self) -> list[dict]:
        """List all past conversations for sidebar."""
        return self.memory.list_sessions()

    def reload_context(self):
        """Reload context.md + custom_instructions.md after settings edit."""
        from context_loader import load_custom_instructions
        self.context = load_context()
        custom = load_custom_instructions()
        if custom:
            self.context = f"{self.context}\n\n## CUSTOM INSTRUCTIONS\n{custom}"
        logger.info("[Pipeline] Context reloaded from settings")

# ============================================================================
# Section 5 — Proactive Briefings & Chron Schedulers
# ============================================================================

    def generate_morning_briefing(self) -> str:
        """
        Generate a professional, motivating, and detailed Morning Briefing for the user.
        Uses Kimi K2.6 or Llama 3.3 to summarize system health, user facts, and general motivations.
        Saves the briefing as morning_briefing.md in the user's home Documents folder.
        """
        logger.info("[Pipeline] Generating Morning Briefing...")
        
        # 1. Fetch user facts
        facts = self.memory.recall_all_formatted() or "No personal preferences recorded yet."
        
        # 2. Fetch system context
        from context_loader import load_context
        sys_context = load_context()
        
        # 3. Assemble prompt
        prompt = (
            "You are KAIROS, the premium AI personal assistant. Generate a highly polished, professional, and motivating Morning Briefing for the user.\n"
            "Format the briefing in clean Markdown, using a structured hierarchy (h1, h2, h3), bullet points, and clean typography.\n"
            "Include the following sections:\n"
            "1. ☀️ Good Morning / Greeting: A motivating, sophisticated start to the day.\n"
            "2. 📋 Core User Focus & Preferences: Summarize what you know about the user's preferences, keys, and operational parameters based on facts.\n"
            "3. 💻 System & Environment Health: Summarize host specs, available storage, and RAM sufficiency. Flag any warnings (e.g. low memory) clearly.\n"
            "4. 💡 Daily Motivation / Science Fact: A motivating thought or science fact to inspire their work today.\n\n"
            f"User Personal Memory/Preferences:\n{facts}\n\n"
            f"Current System Specifications:\n{sys_context}\n\n"
            "Briefing:"
        )
        
        # 4. Query configured models for Role 9: Gemini 2.5 Flash -> Cerebras GPT-OSS 120B via client_manager
        messages = [
            {"role": "system", "content": "You are the KAIROS Assistant. Generate the daily morning briefing in Markdown format."},
            {"role": "user", "content": prompt}
        ]
        
        briefing_text = None
        from client_manager import client
        try:
            logger.info("[Pipeline] Querying morning briefing model via client_manager role 'morning_briefing'")
            resp = client.chat.completions.create(
                role="morning_briefing",
                messages=messages,
                temperature=0.7,
                max_tokens=1500,
            )
            briefing_text = resp.choices[0].message.content.strip()
        except Exception as e:
            logger.error(f"[Pipeline] Failed morning briefing generation via client_manager: {e}")
            briefing_text = (
                "# KAIROS Morning Briefing (Fallback Mode)\n\n"
                "## ☀️ Good Morning!\n"
                "I am running optimally and ready to assist you today. (The AI generation service is temporarily offline, but local automation is fully active.)\n\n"
                f"### 📋 Active User Preferences & Memory\n{facts}\n\n"
                f"### 💻 System Health Specs\n{sys_context}\n"
            )
            
        # 5. Save briefing to morning_briefing.md in the user's Documents folder
        import os
        documents_dir = os.path.expanduser("~/Documents")
        if not os.path.exists(documents_dir):
            documents_dir = os.path.dirname(os.path.abspath(__file__))
            
        briefing_path = os.path.join(documents_dir, "morning_briefing.md")
        try:
            with open(briefing_path, "w", encoding="utf-8") as f:
                f.write(briefing_text)
            logger.info(f"[Pipeline] Morning briefing saved to: {briefing_path}")
            
            # Send a Windows balloon tip tray notification that does not persist in the Notification Center
            try:
                import base64
                import subprocess
                title_str = "☀️ Morning Briefing Ready!"
                msg_str = "Your daily KAIROS morning briefing has been generated and saved to Documents."
                title_b64 = base64.b64encode(title_str.encode('utf-8')).decode('utf-8')
                msg_b64 = base64.b64encode(msg_str.encode('utf-8')).decode('utf-8')
                
                ps_code = (
                    "[void][System.Reflection.Assembly]::LoadWithPartialName('System.Windows.Forms'); "
                    "$notify = New-Object System.Windows.Forms.NotifyIcon; "
                    "$notify.Icon = [System.Drawing.SystemIcons]::Information; "
                    f"$notify.BalloonTipTitle = [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String('{title_b64}')); "
                    f"$notify.BalloonTipText = [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String('{msg_b64}')); "
                    "$notify.Visible = $true; "
                    "$notify.ShowBalloonTip(7000); "
                    "Start-Sleep -Milliseconds 8000; "
                    "$notify.Dispose();"
                )
                subprocess.Popen(
                    ["powershell", "-NoProfile", "-Command", ps_code],
                    creationflags=0x08000000  # CREATE_NO_WINDOW
                )
                logger.info("[Pipeline] Balloon tip alert triggered successfully.")
            except Exception as toast_err:
                logger.warning(f"[Pipeline] Balloon tip alert failed: {toast_err}")
                
        except Exception as write_err:
            logger.error(f"[Pipeline] Failed to write morning briefing file: {write_err}")
            
        return briefing_text

    def start_proactive(self):
        """Start proactive tasks or routines (Daily Morning Briefing at 09:00 AM)."""
        try:
            from apscheduler.schedulers.background import BackgroundScheduler
            from apscheduler.triggers.cron import CronTrigger
            
            self.scheduler = BackgroundScheduler()
            
            # Add Morning Briefing job daily at 09:00 AM
            self.scheduler.add_job(
                func=self.generate_morning_briefing,
                trigger=CronTrigger(hour=9, minute=0),
                id="morning_briefing_job",
                name="Daily Morning Briefing at 09:00 AM",
                replace_existing=True
            )
            
            self.scheduler.start()
            logger.info("[Pipeline] Proactive background scheduler started successfully. Daily morning briefing scheduled at 09:00 AM.")
        except Exception as e:
            self.scheduler = None
            logger.error(f"[Pipeline] Failed to start proactive BackgroundScheduler: {e}")

    def stop_proactive(self):
        """Stop the proactive background scheduler cleanly."""
        if hasattr(self, "scheduler") and self.scheduler:
            try:
                self.scheduler.shutdown(wait=False)
                logger.info("[Pipeline] Proactive background scheduler stopped cleanly.")
            except Exception as e:
                logger.error(f"[Pipeline] Failed to stop proactive BackgroundScheduler: {e}")
