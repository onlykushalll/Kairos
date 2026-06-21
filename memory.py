"""
memory.py — Persistent SQLite memory for Jarvis.

Four stores:
  conversations   : every user/assistant turn, timestamped
  tool_executions : every tool called, args, result, success/fail
  learned_facts   : extracted facts (contacts, preferences, outcomes)
  sessions        : session start/end with auto-summary

Injected into every Thinker call as additional context.
Zero extra dependencies — SQLite is built into Python.
"""

import sqlite3
import json
import threading
import logging
import os
import shutil
from datetime import datetime
from typing import Optional

logger = logging.getLogger(__name__)


def _cosine_similarity(v1: Optional[list[float]], v2: Optional[list[float]]) -> float:
    import math
    if not v1 or not v2 or len(v1) != len(v2):
        return 0.0
    dot = sum(a * b for a, b in zip(v1, v2))
    norm1 = math.sqrt(sum(a * a for a in v1))
    norm2 = math.sqrt(sum(a * a for a in v2))
    if norm1 == 0 or norm2 == 0:
        return 0.0
    return dot / (norm1 * norm2)


# Resolve standard APPDATA path on Windows, or fallback to standard config on Linux/MacOS
if os.name == "nt":
    DB_DIR = os.path.expandvars(r"%APPDATA%\KAIROS")
else:
    DB_DIR = os.path.expanduser("~/.config/kairos")

os.makedirs(DB_DIR, exist_ok=True)
DB_PATH = os.path.join(DB_DIR, "jarvis_memory.db")

# Automatic migration from old path
OLD_DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "jarvis_memory.db")
if os.path.exists(OLD_DB_PATH) and not os.path.exists(DB_PATH):
    try:
        shutil.copy2(OLD_DB_PATH, DB_PATH)
        logger.info(f"[Memory] Migrated database from {OLD_DB_PATH} to {DB_PATH}")
    except Exception as e:
        logger.error(f"[Memory] Failed to migrate database from {OLD_DB_PATH}: {e}")

class Memory:
    def __init__(self, db_path: str = DB_PATH):
        self.db_path = db_path
        self.session_id: Optional[int] = None
        self._local = threading.local()
        self._init_db()
        self._start_session()
        logger.info(f"[Memory] Loaded from {db_path} | Session #{self.session_id}")

    # ─── DB Init ─────────────────────────────────────────────────────────────

    def _init_db(self):
        """Create all tables if they don't exist."""
        with self._conn() as conn:
            conn.executescript("""
                CREATE TABLE IF NOT EXISTS conversations (
                    id          INTEGER PRIMARY KEY AUTOINCREMENT,
                    session_id  INTEGER NOT NULL,
                    timestamp   TEXT NOT NULL,
                    role        TEXT NOT NULL,
                    content     TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS tool_executions (
                    id          INTEGER PRIMARY KEY AUTOINCREMENT,
                    session_id  INTEGER NOT NULL,
                    timestamp   TEXT NOT NULL,
                    tool_name   TEXT NOT NULL,
                    args_json   TEXT,
                    result      TEXT,
                    success     INTEGER NOT NULL
                );

                CREATE TABLE IF NOT EXISTS learned_facts (
                    id          INTEGER PRIMARY KEY AUTOINCREMENT,
                    timestamp   TEXT NOT NULL,
                    category    TEXT NOT NULL,
                    key         TEXT NOT NULL,
                    value       TEXT NOT NULL,
                    UNIQUE(category, key) ON CONFLICT REPLACE
                );

                CREATE TABLE IF NOT EXISTS sessions (
                    id          INTEGER PRIMARY KEY AUTOINCREMENT,
                    started_at  TEXT NOT NULL,
                    ended_at    TEXT,
                    summary     TEXT,
                    title       TEXT
                );
            """)
            try:
                conn.execute("ALTER TABLE sessions ADD COLUMN title TEXT;")
            except sqlite3.OperationalError:
                pass
            try:
                conn.execute("ALTER TABLE learned_facts ADD COLUMN vector_json TEXT;")
            except sqlite3.OperationalError:
                pass


    def _conn(self) -> sqlite3.Connection:
        if not hasattr(self._local, "conn"):
            conn = sqlite3.connect(self.db_path, check_same_thread=False)
            conn.execute("PRAGMA journal_mode=WAL;")
            conn.execute("PRAGMA busy_timeout=5000;")
            self._local.conn = conn
        return self._local.conn

    # ─── Session Management ──────────────────────────────────────────────────

    def _start_session(self):
        """Create a new session record and store its ID."""
        with self._conn() as conn:
            cursor = conn.execute(
                "INSERT INTO sessions (started_at) VALUES (?)",
                (self._now(),)
            )
            self.session_id = cursor.lastrowid

    def end_session(self, summary: Optional[str] = None):
        """Mark session as ended. Called on exit."""
        if not summary:
            summary = self._auto_summarize()
        with self._conn() as conn:
            conn.execute(
                "UPDATE sessions SET ended_at=?, summary=? WHERE id=?",
                (self._now(), summary, self.session_id)
            )
        if hasattr(self._local, "conn"):
            self._local.conn.close()
            delattr(self._local, "conn")
        logger.info(f"[Memory] Session #{self.session_id} ended.")

    def _auto_summarize(self) -> str:
        """Generate a simple summary of the current session."""
        turns = self.get_recent_conversation(session_id=self.session_id)
        if not turns:
            return "Empty session."
        tools_used = self.get_session_tools(self.session_id)
        summary = f"{len(turns)} turns. "
        if tools_used:
            summary += f"Tools used: {', '.join(set(tools_used))}."
        return summary

    def list_sessions(self, limit: int = 50) -> list[dict]:
        """
        List past sessions with a title derived from their first user message or generated title.
        Used to populate the sidebar conversation list.
        Exclude empty sessions unless it is the current active session.
        """
        with self._conn() as conn:
            sessions = conn.execute(
                """SELECT id, started_at, ended_at, summary, title FROM sessions
                   ORDER BY id DESC LIMIT ?""",
                (limit,)
            ).fetchall()

        result = []
        with self._conn() as conn:
            for sid, started_at, ended_at, summary, title in sessions:
                # Check if this session has any messages
                msg_count = conn.execute(
                    "SELECT COUNT(*) FROM conversations WHERE session_id=?",
                    (sid,)
                ).fetchone()[0]
                
                # Exclude empty sessions unless it is the currently active one
                if msg_count == 0 and sid != self.session_id:
                    continue
                
                if not title:
                    first_msg = conn.execute(
                        """SELECT content FROM conversations
                           WHERE session_id=? AND role='user'
                           ORDER BY id ASC LIMIT 1""",
                        (sid,)
                    ).fetchone()
                    title = (first_msg[0][:50] + "...") if first_msg and len(first_msg[0]) > 50 else (first_msg[0] if first_msg else "New conversation")
                
                result.append({
                    "id": sid,
                    "title": title or "New conversation",
                    "started_at": started_at,
                    "ended_at": ended_at,
                    "is_current": sid == self.session_id
                })
        return result

    def get_session_messages(self, session_id: int) -> list[dict]:
        """Get all messages for a specific session, oldest first."""
        with self._conn() as conn:
            rows = conn.execute(
                """SELECT id, role, content, timestamp FROM conversations
                   WHERE session_id=? AND content NOT LIKE '/btw%' ORDER BY id ASC""",
                (session_id,)
            ).fetchall()
        return [{"id": r[0], "role": r[1], "content": r[2], "timestamp": r[3]} for r in rows]

    def switch_session(self, session_id: int) -> list[dict]:
        """
        Switch active session to an existing session_id.
        Returns that session's message history (for reloading into pipeline.history).
        Does NOT create a new session row — reuses the existing one.
        """
        with self._conn() as conn:
            exists = conn.execute("SELECT id FROM sessions WHERE id=?", (session_id,)).fetchone()
        if not exists:
            raise ValueError(f"Session {session_id} does not exist")
        self.session_id = session_id
        logger.info(f"[Memory] Switched to session #{session_id}")
        return self.get_session_messages(session_id)

    def new_session(self) -> int:
        """
        End current session and start a fresh one.
        Used for 'New chat' button.
        """
        self.end_session()
        self._start_session()
        logger.info(f"[Memory] New session #{self.session_id}")
        return self.session_id

    # ─── Conversation Storage ────────────────────────────────────────────────

    def save_turn(self, user_message: str, assistant_response: str):
        """Save one complete conversation turn."""
        with self._conn() as conn:
            conn.execute(
                "INSERT INTO conversations (session_id, timestamp, role, content) VALUES (?,?,?,?)",
                (self.session_id, self._now(), "user", user_message)
            )
            conn.execute(
                "INSERT INTO conversations (session_id, timestamp, role, content) VALUES (?,?,?,?)",
                (self.session_id, self._now(), "assistant", assistant_response)
            )

    def get_recent_conversation(
        self,
        limit: int = 10,
        session_id: Optional[int] = None
    ) -> list[dict]:
        """Get recent conversation turns as list of {role, content} dicts."""
        sid = session_id or self.session_id
        with self._conn() as conn:
            rows = conn.execute(
                """SELECT role, content FROM conversations
                   WHERE session_id = ? AND content NOT LIKE '/btw%'
                   ORDER BY id DESC LIMIT ?""",
                (sid, limit * 2)
            ).fetchall()
        rows.reverse()
        return [{"role": r[0], "content": r[1]} for r in rows]

    def get_cross_session_history(self, limit: int = 6) -> list[dict]:
        """Get recent turns across ALL sessions for long-term context."""
        with self._conn() as conn:
            rows = conn.execute(
                """SELECT role, content FROM conversations
                   WHERE content NOT LIKE '/btw%'
                   ORDER BY id DESC LIMIT ?""",
                (limit * 2,)
            ).fetchall()
        rows.reverse()
        return [{"role": r[0], "content": r[1]} for r in rows]

    # ─── Tool Execution Logging ──────────────────────────────────────────────

    def log_tool(self, tool_name: str, args: dict, result: str, success: bool, session_id: Optional[int] = None):
        """Log every tool execution."""
        sid = session_id if session_id is not None else self.session_id
        with self._conn() as conn:
            conn.execute(
                """INSERT INTO tool_executions
                   (session_id, timestamp, tool_name, args_json, result, success)
                   VALUES (?,?,?,?,?,?)""",
                (sid, self._now(), tool_name,
                 json.dumps(args), str(result)[:500], int(success))
            )

    def get_session_tools(self, session_id: Optional[int] = None) -> list[str]:
        """Get list of tool names used in a session."""
        sid = session_id or self.session_id
        with self._conn() as conn:
            rows = conn.execute(
                "SELECT tool_name FROM tool_executions WHERE session_id=?",
                (sid,)
            ).fetchall()
        return [r[0] for r in rows]

    def get_tool_history(self, tool_name: str, limit: int = 5) -> list[dict]:
        """Get recent executions of a specific tool."""
        with self._conn() as conn:
            rows = conn.execute(
                """SELECT timestamp, args_json, result, success
                   FROM tool_executions WHERE tool_name=?
                   ORDER BY id DESC LIMIT ?""",
                (tool_name, limit)
            ).fetchall()
        return [
            {
                "timestamp": r[0],
                "args": json.loads(r[1] or "{}"),
                "result": r[2],
                "success": bool(r[3])
            }
            for r in rows
        ]

    # ─── Learned Facts ───────────────────────────────────────────────────────

    def _generate_embedding(self, text: str, input_type: str = "passage") -> Optional[list[float]]:
        """Query NVIDIA NIM to generate an embedding vector for the text."""
        if not hasattr(self._local, "embedding_cache"):
            self._local.embedding_cache = {}
        
        cache_key = (text, input_type)
        if cache_key in self._local.embedding_cache:
            logger.info(f"[Memory] Embedding cache hit for '{text[:30]}...'")
            return self._local.embedding_cache[cache_key]

        from config import load_config
        try:
            cfg = load_config()
            if not cfg.nvidia_api_key:
                return None
            
            url = f"{cfg.nvidia_endpoint}/embeddings"
            headers = {
                "Authorization": f"Bearer {cfg.nvidia_api_key}",
                "Content-Type": "application/json"
            }
            payload = {
                "model": "nvidia/embed-qa-4",
                "input": [text],
                "input_type": input_type
            }
            import httpx
            with httpx.Client(timeout=10.0) as client:
                resp = client.post(url, json=payload, headers=headers)
                if resp.status_code == 200:
                    data = resp.json()
                    embeddings = data.get("data", [])
                    if embeddings:
                        embedding = embeddings[0].get("embedding")
                        if embedding:
                            self._local.embedding_cache[cache_key] = embedding
                        return embedding
        except Exception as e:
            logger.warning(f"[Memory] Failed to generate embedding: {e}")
        return None

    def clear_embedding_cache(self):
        """Clear the thread-local query embedding cache."""
        if hasattr(self._local, "embedding_cache"):
            self._local.embedding_cache.clear()
            logger.info("[Memory] Embedding cache cleared.")

    def remember(self, category: str, key: str, value: str):
        """
        Store a learned fact. Overwrites existing same category+key.
        """
        fact_text = f"{category} {key}: {value}"
        vector = self._generate_embedding(fact_text, input_type="passage")
        vector_str = json.dumps(vector) if vector else None

        with self._conn() as conn:
            conn.execute(
                """INSERT OR REPLACE INTO learned_facts
                   (timestamp, category, key, value, vector_json) VALUES (?,?,?,?,?)""",
                (self._now(), category, key, value, vector_str)
            )
        logger.debug(f"[Memory] Learned: [{category}] {key} = {value}")

    def recall(self, category: Optional[str] = None, query: Optional[str] = None, limit: int = 5) -> dict:
        """
        Recall learned facts. If category given, filter by it.
        If query is given, sort by semantic cosine similarity.
        Returns dict of {key: value}.
        """
        with self._conn() as conn:
            if category:
                rows = conn.execute(
                    "SELECT category, key, value, vector_json FROM learned_facts WHERE category=?",
                    (category,)
                ).fetchall()
            else:
                rows = conn.execute(
                    "SELECT category, key, value, vector_json FROM learned_facts"
                ).fetchall()

        if not rows:
            return {}

        # If query is provided, compute similarity and sort
        if query:
            query_vec = self._generate_embedding(query, input_type="query")
            if query_vec:
                scored_facts = []
                for cat, key, val, vec_str in rows:
                    similarity = 0.0
                    if vec_str:
                        try:
                            vec = json.loads(vec_str)
                            similarity = _cosine_similarity(query_vec, vec)
                        except Exception:
                            pass
                    scored_facts.append((similarity, cat, key, val))
                
                # Sort by similarity desc
                scored_facts.sort(key=lambda x: x[0], reverse=True)
                top_facts = scored_facts[:limit]
                return {f[2]: f[3] for f in top_facts}

        # Otherwise (or if embedding generation failed), return all rows
        return {r[1]: r[2] for r in rows}

    def recall_all_formatted(self, query: Optional[str] = None, limit: int = 5) -> str:
        """Return all learned facts as a readable string for context injection (semantically filtered if query is provided)."""
        with self._conn() as conn:
            rows = conn.execute(
                "SELECT category, key, value, vector_json FROM learned_facts"
            ).fetchall()

        if not rows:
            return ""

        # If query is provided, compute semantic similarity and sort
        if query:
            query_vec = self._generate_embedding(query, input_type="query")
            if query_vec:
                scored_facts = []
                for cat, key, val, vec_str in rows:
                    similarity = 0.0
                    if vec_str:
                        try:
                            vec = json.loads(vec_str)
                            similarity = _cosine_similarity(query_vec, vec)
                        except Exception:
                            pass
                    scored_facts.append((similarity, cat, key, val))
                
                # Sort by similarity descending
                scored_facts.sort(key=lambda x: x[0], reverse=True)
                rows = [(f[1], f[2], f[3]) for f in scored_facts[:limit]]
            else:
                rows = [(r[0], r[1], r[2]) for r in rows]
        else:
            rows = [(r[0], r[1], r[2]) for r in rows]

        # Format rows grouped by category
        rows_sorted = sorted(rows, key=lambda x: x[0])
        lines = ["## JARVIS LEARNED MEMORY"]
        current_cat = None
        for cat, key, val in rows_sorted:
            if cat != current_cat:
                lines.append(f"\n### {cat.upper()}")
                current_cat = cat
            lines.append(f"- {key}: {val}")
        return "\n".join(lines)


    def get_session_summary_history(self, limit: int = 3) -> str:
        """Get summaries of last N completed sessions for long-term awareness."""
        with self._conn() as conn:
            rows = conn.execute(
                """SELECT started_at, summary FROM sessions
                   WHERE ended_at IS NOT NULL AND summary IS NOT NULL
                   ORDER BY id DESC LIMIT ?""",
                (limit,)
            ).fetchall()
        if not rows:
            return ""
        lines = ["## RECENT PAST SESSIONS"]
        for started_at, summary in reversed(rows):
            date = started_at[:10]
            lines.append(f"- {date}: {summary}")
        return "\n".join(lines)

    # ─── Auto-extract Facts from Conversation ────────────────────────────────

    def extract_facts(self, user_message: str, assistant_response: str):
        """
        Simple rule-based fact extraction from conversation.
        Looks for contact mentions, preference statements, task outcomes.
        """
        msg_lower = user_message.lower()

        # Extract contact usage: "msg mom", "email dad", "call boss"
        contact_triggers = ["msg ", "message ", "text ", "email ", "call ", "whatsapp "]
        for trigger in contact_triggers:
            if trigger in msg_lower:
                idx = msg_lower.index(trigger) + len(trigger)
                rest = user_message[idx:].split()[0].strip(".,!?")
                if rest and len(rest) > 1 and rest.isalpha():
                    self.remember("contact_used", rest.lower(), user_message[:100])
                break

        # Extract task outcomes from assistant response
        if any(w in assistant_response.lower() for w in ["sent", "emailed", "messaged"]):
            self.remember("task_outcome", f"last_action_{self._now()[:10]}", assistant_response[:200])

    # ─── Utilities ───────────────────────────────────────────────────────────

    @staticmethod
    def _now() -> str:
        return datetime.now().isoformat(timespec="seconds")

    def get_stats(self) -> dict:
        """Return memory statistics."""
        with self._conn() as conn:
            total_turns = conn.execute("SELECT COUNT(*) FROM conversations").fetchone()[0]
            total_tools = conn.execute("SELECT COUNT(*) FROM tool_executions").fetchone()[0]
            total_facts = conn.execute("SELECT COUNT(*) FROM learned_facts").fetchone()[0]
            total_sessions = conn.execute("SELECT COUNT(*) FROM sessions").fetchone()[0]
        return {
            "total_turns": total_turns,
            "total_tool_executions": total_tools,
            "learned_facts": total_facts,
            "total_sessions": total_sessions,
            "current_session": self.session_id,
            "db_path": self.db_path
        }

    # ─── Title and Daily Journal Utilities ───────────────────────────────────

    def get_session_title(self, session_id: int) -> Optional[str]:
        """Get the title of a specific session."""
        with self._conn() as conn:
            row = conn.execute("SELECT title FROM sessions WHERE id=?", (session_id,)).fetchone()
            return row[0] if row else None

    def set_session_title(self, session_id: int, title: str):
        """Set or update the title of a specific session."""
        with self._conn() as conn:
            conn.execute("UPDATE sessions SET title=? WHERE id=?", (title, session_id))
            conn.commit()

    def get_messages_for_date(self, date_str: str) -> list[dict]:
        """Retrieve all conversations and messages that occurred on a specific date (YYYY-MM-DD)."""
        with self._conn() as conn:
            rows = conn.execute(
                """SELECT session_id, role, content, timestamp FROM conversations
                   WHERE timestamp LIKE ? ORDER BY session_id, id ASC""",
                (f"{date_str}%",)
            ).fetchall()
        return [
            {
                "session_id": r[0],
                "role": r[1],
                "content": r[2],
                "timestamp": r[3]
            }
            for r in rows
        ]

    # ─── Real-time Memory Extraction & A.U.D.N. Loop ──────────────────────────

    def _call_groq_or_nim(self, messages: list[dict], config) -> str:
        """Call LLM via client_manager with role 'memory_extraction'."""
        from client_manager import client
        try:
            logger.info("[Memory] Extracting fact via client_manager role 'memory_extraction'")
            resp = client.chat.completions.create(
                role="memory_extraction",
                messages=messages,
                temperature=0.1,
                response_format={"type": "json_object"}
            )
            content = resp.choices[0].message.content
            if content:
                return content.strip()
        except Exception as e:
            logger.error(f"[Memory] client_manager memory extraction failed: {e}")
        raise RuntimeError("All memory extraction LLM providers failed.")

    def write_user_memory_file(self):
        """Generate/overwrite user_memory.md based on learned_facts table."""
        try:
            with self._conn() as conn:
                rows = conn.execute(
                    "SELECT category, key, value, timestamp FROM learned_facts ORDER BY category, key"
                ).fetchall()

            md_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "user_memory.md")

            if not rows:
                if os.path.exists(md_path):
                    try:
                        os.remove(md_path)
                    except Exception:
                        pass
                return

            cat_groups = {}
            for cat, key, val, ts in rows:
                if cat not in cat_groups:
                    cat_groups[cat] = []
                cat_groups[cat].append((key, val, ts))

            md_lines = [
                "# KAIROS Clustered User Memory & Preferences",
                "",
                "This file is automatically compiled and updated at the end of each day by the KAIROS Daily Journal auditor.",
                "All facts are stored persistently in SQLite and injected as active prompt context during chats.",
                ""
            ]

            for cat, items in sorted(cat_groups.items()):
                md_lines.append(f"## {cat.replace('_', ' ').title()}")
                for key, val, ts in items:
                    clean_key = key.replace("_", " ").title()
                    md_lines.append(f"* **{clean_key}:** {val} *(Learned at {ts})*")
                md_lines.append("")

            with open(md_path, "w", encoding="utf-8") as f:
                f.write("\n".join(md_lines).strip() + "\n")
            logger.info(f"[Memory] Updated user_memory.md with {len(rows)} facts.")
        except Exception as e:
            logger.error(f"[Memory] Failed to write user_memory.md: {e}")

    def extract_and_update_memory_realtime(self, user_message: str, assistant_response: str, config):
        """
        Extract facts in real-time and resolve conflicts using a single-step LLM-based A.U.D.N. loop.
        """
        # 1. Fetch similar existing memories
        try:
            with self._conn() as conn:
                rows = conn.execute("SELECT category, key, value, vector_json FROM learned_facts").fetchall()
            
            query_vec = self._generate_embedding(user_message, input_type="query")
            if query_vec and rows:
                candidates = []
                for cat, key, val, vec_str in rows:
                    sim = 0.0
                    if vec_str:
                        try:
                            vec = json.loads(vec_str)
                            sim = _cosine_similarity(query_vec, vec)
                        except Exception:
                            pass
                    candidates.append((sim, cat, key, val))
                candidates.sort(key=lambda x: x[0], reverse=True)
                top_candidates = candidates[:8]
            else:
                top_candidates = [(0.0, cat, key, val) for cat, key, val, _ in rows[:8]]
            
            existing_memories_list = []
            for sim, cat, key, val in top_candidates:
                existing_memories_list.append({
                    "category": cat,
                    "key": key,
                    "value": val
                })
            existing_memories_json = json.dumps(existing_memories_list, indent=2)
        except Exception as db_err:
            logger.error(f"[Memory] Failed to query candidate memories: {db_err}")
            existing_memories_json = "[]"

        # 2. Build the single-step prompt
        prompt = (
            "You are the KAIROS Memory Manager. Your role is to analyze a single conversation turn between a User and an Assistant and update the User's long-term memory.\n\n"
            "You are provided with:\n"
            "1. A list of EXISTING MEMORIES related to the conversation.\n"
            "2. The latest USER MESSAGE and ASSISTANT RESPONSE.\n\n"
            "Your goal is to output a JSON object containing a list of operations (ADD, UPDATE, DELETE) to keep the memory accurate, minimal, and relevant.\n\n"
            "CRITICAL RULES:\n"
            "- ONLY record facts, preferences, settings, habits, and information SPECIFIC to the user (e.g., name, programming languages they are learning, tool choices, email addresses, schedules, explicit rules they set).\n"
            "- DO NOT record general knowledge, facts about the world, definitions, or general programming concepts (e.g., do NOT record that 'Rust is fast' or 'World Cup was in 2022').\n"
            "- If the information in the turn is already represented in the EXISTING MEMORIES, do not output any operation for it.\n"
            "- To modify an existing memory, output an UPDATE operation using the EXACT 'category' and 'key' from the EXISTING MEMORIES.\n"
            "- To delete an existing memory (e.g., because the user explicitly asked to forget it, or because it is no longer true/valid), output a DELETE operation using the EXACT 'category' and 'key' from the EXISTING MEMORIES.\n"
            "- To add a new memory, output an ADD operation. Choose a concise, snake_case 'key' and categorize it into 'user_info', 'user_preference', or 'work_context'.\n\n"
            "JSON Output Format:\n"
            "{\n"
            "  \"operations\": [\n"
            "    {\n"
            "      \"op\": \"ADD\",\n"
            "      \"category\": \"user_info\",\n"
            "      \"key\": \"favorite_editor\",\n"
            "      \"value\": \"VS Code\"\n"
            "    },\n"
            "    {\n"
            "      \"op\": \"UPDATE\",\n"
            "      \"category\": \"user_preference\",\n"
            "      \"key\": \"programming_language\",\n"
            "      \"value\": \"Go\"\n"
            "    },\n"
            "    {\n"
            "      \"op\": \"DELETE\",\n"
            "      \"category\": \"user_info\",\n"
            "      \"key\": \"programming_language\"\n"
            "    }\n"
            "  ]\n"
            "}\n"
            "If no changes are needed, return an empty list: {\"operations\": []}\n"
            "Do not include any markdown formatting (like ```json) or explanation.\n\n"
            f"EXISTING MEMORIES:\n{existing_memories_json}\n\n"
            f"USER MESSAGE: {user_message}\n"
            f"ASSISTANT RESPONSE: {assistant_response}\n"
        )

        try:
            raw_json = self._call_groq_or_nim([{"role": "user", "content": prompt}], config)
            # Clean markdown block if present
            raw_json = raw_json.strip()
            if raw_json.startswith("```"):
                lines = raw_json.splitlines()
                if lines[0].startswith("```"):
                    lines = lines[1:]
                if lines and lines[-1].strip() == "```":
                    lines = lines[:-1]
                raw_json = "\n".join(lines).strip()

            ops_data = json.loads(raw_json)
            operations = ops_data.get("operations", [])
            
            db_changed = False
            for op in operations:
                event = op.get("op", "").upper()
                cat = op.get("category", "")
                key = op.get("key", "")
                val = op.get("value", "")
                
                if not key or not cat:
                    continue
                    
                if event in ("ADD", "UPDATE"):
                    if val:
                        self.remember(cat, key, val)
                        db_changed = True
                elif event == "DELETE":
                    with self._conn() as conn:
                        conn.execute("DELETE FROM learned_facts WHERE category=? AND key=?", (cat, key))
                    db_changed = True
                    logger.info(f"[Memory] Deleted fact: [{cat}] {key}")
                    
            if db_changed:
                self.write_user_memory_file()
                
        except Exception as e:
            logger.error(f"[Memory] Real-time memory processing failed: {e}")
