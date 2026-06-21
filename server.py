"""
server.py — FastAPI WebSocket server matching the KAIROS app's exact
client/server message protocol (see app/src/lib/websocket.ts).
"""

# ============================================================================
# Section 1 — Imports, Logging & Pipeline Initialization
# ============================================================================

import asyncio
import base64
import json
import logging
import os
import tempfile
import time
from datetime import datetime
from typing import Optional

import uvicorn
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()
logging.basicConfig(level=logging.INFO, format='%(message)s')
logger = logging.getLogger(__name__)

logger.info("[Server] Initializing Jarvis pipeline...")
from pipeline import Pipeline, PipelineError
import services
import context_loader

# ============================================================================
# Section 2 — Autopilot Daemon Services Startup
# ============================================================================

# Autopilot: start local services silently at startup (Ollama kept offline by default)
logger.info("[Autopilot] Booting default services...")
try:
    res_kimi = services.kimi_start()
    logger.info(f"[Autopilot] Kimi Browser WebBridge: {res_kimi}")
except Exception as e:
    logger.error(f"[Autopilot] Failed to start Kimi WebBridge: {e}")

try:
    res_wc = services.windows_control_start()
    logger.info(f"[Autopilot] Windows Control MCP: {res_wc}")
except Exception as e:
    logger.error(f"[Autopilot] Failed to start Windows Control MCP: {e}")

try:
    res_dc = services.mcpilot_start()
    logger.info(f"[Autopilot] MCPilot: {res_dc}")
except Exception as e:
    logger.error(f"[Autopilot] Failed to start MCPilot: {e}")

pipeline = Pipeline()
pipeline.start_proactive()
logger.info("[Server] Pipeline ready.")

app = FastAPI(title="Kairos API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================================
# Section 3 — Tool Registry & Error Payload Compilers
# ============================================================================

def generate_id(prefix="msg"):
    return f"{prefix}-{int(time.time()*1000)}"


async def get_tools_payload() -> list[dict]:
    """Build the tools_update payload — registry tools + local service status."""
    tools = []

    # Local toggleable services with their associated tools listed
    status = services.get_all_service_status()
    tools.append({
        "id": "kimi",
        "name": "Kimi Browser",
        "description": "Web browsing agent",
        "enabled": status["kimi"]["running"],
        "icon": "globe",
        "tools": ["kimi_navigate", "kimi_snapshot", "kimi_click", "kimi_fill", "browse_web"]
    })
    tools.append({
        "id": "windows_control",
        "name": "Windows Control MCP",
        "description": "Control windows, mouse, keyboard, and capture screenshots",
        "enabled": status["windows_control"]["running"],
        "icon": "terminal",
        "tools": [
            "windows_control_list_windows", "windows_control_focus_window",
            "windows_control_screenshot", "windows_control_click",
            "windows_control_type", "windows_control_kill_process"
        ]
    })
    tools.append({
        "id": "mcpilot",
        "name": "MCPilot Server",
        "description": "Exposes local terminal, execution, and filesystem capabilities",
        "enabled": status["mcpilot"]["running"],
        "icon": "wrench",
        "tools": [
            "read_file", "read_files", "write_file", "create_directory", 
            "list_directory", "move_file", "copy_file", "delete_file", 
            "get_file_info", "edit_block", "search_files", "start_process", 
            "read_process_output", "interact_with_process", "force_terminate", 
            "list_sessions", "list_processes", "kill_process", "system_info", 
            "network_info", "clipboard_read", "clipboard_write", "open_url", 
            "open_file", "notification", "screenshot", "git_status", 
            "git_log", "zip_create", "zip_extract", "http_request", 
            "download_file", "ping", "count_lines", "find_functions", 
            "extract_imports", "get_dependencies", "disk_usage", 
            "list_services", "list_startup_items", "list_installed_programs", 
            "wifi_info", "port_scan", "kill_port", "get_env_vars", 
            "powershell_run", "base64_encode", "base64_decode", "json_format", 
            "uuid_generate", "regex_test", "registry_read", "event_log_read"
        ]
    })

    # Registry tools (read-only status — always "enabled" if registered, except MCPilot dependencies)
    is_mcpilot_running = status["mcpilot"]["running"]
    for t in pipeline.tools:
        fn = t.get("function", {})
        name = fn.get("name", "")
        if name in ("send_message", "read_messages", "read_file", "write_file", "list_files",
                     "run_command", "open_application", "open_url",
                     "set_reminder", "get_clipboard", "set_clipboard",
                     "web_search", "scrape_web_page", "browse_web"):
            
            enabled_status = is_mcpilot_running if name in ("read_file", "write_file", "list_files",
                                                       "run_command", "open_application", "open_url") else True
            
            tools.append({
                "id": name,
                "name": name.replace("_", " ").title(),
                "description": fn.get("description", "")[:80],
                "enabled": enabled_status,
                "icon": "wrench"
            })
        elif name.startswith("GMAIL"):
            tools.append({
                "id": name,
                "name": name.replace("GMAIL_", "Gmail: ").replace("_", " ").title(),
                "description": fn.get("description", "")[:80],
                "enabled": True,
                "icon": "mail"
            })
        elif name.startswith("DISCORD"):
            tools.append({
                "id": name,
                "name": name.replace("DISCORD_", "Discord: ").replace("_", " ").title(),
                "description": fn.get("description", "")[:80],
                "enabled": True,
                "icon": "message-square"
            })
        elif name.startswith("windows_control_"):
            if status["windows_control"]["running"]:
                tools.append({
                    "id": name,
                    "name": name.replace("windows_control_", "").replace("_", " ").title(),
                    "description": fn.get("description", "")[:80],
                    "enabled": True,
                    "icon": "terminal"
                })
        elif name.startswith("kimi_"):
            if status["kimi"]["running"]:
                tools.append({
                    "id": name,
                    "name": name.replace("kimi_", "").replace("_", " ").title(),
                    "description": fn.get("description", "")[:80],
                    "enabled": True,
                    "icon": "globe"
                })

    return tools


ERRORS = {
    "busy": "Still processing your previous request.",
    "too_long": "Message is too long — please shorten it.",
    "voice_error": "Voice transcription failed — try typing instead.",
    "tool_failed": "A tool failed to execute: {detail}",
    "no_internet": "Can't reach AI service — check your connection.",
    "rate_limited": "Rate limited — retrying automatically...",
    "cancelled": "Response stopped."
}


# ============================================================================
# Section 4 — WebSocket Session Core (WebSocketSession)
# ============================================================================

class WebSocketSession:
    def __init__(self, websocket: WebSocket):
        self.websocket = websocket
        self._cancelled = False
        self._processing = False
        self.active_conversation_id = None
        self.keepalive_task = None
        self.process_task = None
        self.btw_task = None
        self._btw_cancelled = False
        self.btw_client = None
        self.loop = asyncio.get_running_loop()
        self._consent_future = None
        from executor import MCPExecutor
        self.executor = MCPExecutor(session=self)

    async def request_consent_async(self, tool_name: str, args: dict) -> bool:
        self._consent_future = self.loop.create_future()
        try:
            logger.info(f"[Server] Sending mcp_consent_request for {tool_name}")
            await self.websocket.send_json({
                "type": "mcp_consent_request",
                "payload": {
                    "tool_name": tool_name,
                    "arguments": args
                }
            })
            approved = await asyncio.wait_for(self._consent_future, timeout=10.0)
            return approved
        except asyncio.TimeoutError:
            logger.warning(f"[Server] Consent request for {tool_name} timed out.")
            return False
        except Exception as e:
            logger.error(f"[Server] Error during consent request: {e}")
            return False
        finally:
            self._consent_future = None

    def request_consent_sync(self, tool_name: str, args: dict) -> bool:
        future = asyncio.run_coroutine_threadsafe(
            self.request_consent_async(tool_name, args),
            self.loop
        )
        try:
            return future.result(timeout=15)
        except Exception as e:
            logger.error(f"[Server] Sync consent request failed: {e}")
            return False

    async def set_glow_state_async(self, active: bool, tool_name: str):
        try:
            logger.info(f"[Server] Sending mcp_glow_state active={active} for {tool_name}")
            await self.websocket.send_json({
                "type": "mcp_glow_state",
                "payload": {
                    "active": active,
                    "tool_name": tool_name
                }
            })
        except Exception as e:
            logger.error(f"[Server] Failed to send mcp_glow_state: {e}")

    def set_glow_state_sync(self, active: bool, tool_name: str):
        asyncio.run_coroutine_threadsafe(
            self.set_glow_state_async(active, tool_name),
            self.loop
        )

    async def cancel_btw_task(self):
        if self.btw_task and not self.btw_task.done():
            self.btw_task.cancel()
            try:
                await self.btw_task
            except asyncio.CancelledError:
                pass
            except Exception as e:
                logger.error(f"[Server] Error during BTW task cancellation: {e}")
            finally:
                self.btw_task = None

    async def generate_and_send_title(self, session_id: int, user_message: str):
        try:
            logger.info(f"[Server] Generating title for session #{session_id} using client_manager...")
            from client_manager import client
            
            prompt = (
                "You are a conversation namer. Based on the user's first message, generate an extremely short, concise, and professional title/name for this conversation. "
                "The title must be between 2 to 5 words maximum. Do not wrap in quotes, do not add any preamble or punctuation, and do not use Markdown formatting.\n\n"
                f"User Message: {user_message}\n"
                "Title:"
            )

            resp = await client.chat.completions.create_async(
                role="conversation_naming",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3,
                max_tokens=15,
            )
            
            title = resp.choices[0].message.content.strip().strip('"').strip("'").strip()
            if title:
                pipeline.memory.set_session_title(session_id, title)
                logger.info(f"[Server] Session #{session_id} dynamically named: '{title}'")
                
                # Broadcast updated conversation list to client
                conversations = pipeline.list_conversations()
                await self.websocket.send_json({
                    "type": "conversations_list",
                    "payload": {"conversations": conversations}
                })
        except Exception as e:
            logger.error(f"[Server] Failed to generate and send session title: {e}")

    async def send_error(self, code: str, detail: str = ""):
        message = ERRORS.get(code, "I'm having trouble.").format(detail=detail)
        await self.websocket.send_json({
            "type": "error",
            "payload": {"code": code, "message": message}
        })

    async def process_send_message(self, conversation_id, content, assistant_message_id):
        try:
            await self.websocket.send_json({
                "type": "voice_state",
                "payload": {"state": "thinking"}
            })

            loop = asyncio.get_event_loop()
            task = loop.run_in_executor(None, lambda: pipeline.run(content, cancel_check=lambda: self._cancelled, executor=self.executor))

            start_time = time.time()
            status_sent = False
            while not task.done():
                if self._cancelled:
                    break
                try:
                    await asyncio.wait_for(asyncio.shield(task), timeout=1.0)
                except asyncio.TimeoutError:
                    if self._cancelled:
                        break
                    elapsed = time.time() - start_time
                    if elapsed > 15.0 and not status_sent:
                        logger.info(f"[Server] Request taking long ({elapsed:.1f}s), sending status update to client.")
                        await self.websocket.send_json({
                            "type": "status",
                            "payload": {"message": "Still working on this..."}
                        })
                        await self.websocket.send_json({
                            "type": "voice_state",
                            "payload": {"state": "thinking"}
                        })
                        status_sent = True
                    elif status_sent and int(elapsed) % 15 == 0:
                        await self.websocket.send_json({
                            "type": "status",
                            "payload": {"message": "Still processing, thanks for your patience..."}
                        })

            if self._cancelled:
                self._cancelled = False
                await self.websocket.send_json({"type": "message_cancelled", "payload": {}})
                await self.websocket.send_json({"type": "voice_state", "payload": {"state": "idle"}})
                return

            response_text = await task

            if self._cancelled:
                self._cancelled = False
                await self.websocket.send_json({"type": "message_cancelled", "payload": {}})
                await self.websocket.send_json({"type": "voice_state", "payload": {"state": "idle"}})
                return

            message_id = assistant_message_id or generate_id("asst")

            # Pseudo-stream: send real response word-by-word
            words = response_text.split(" ")
            for i, word in enumerate(words):
                if self._cancelled:
                    self._cancelled = False
                    await self.websocket.send_json({"type": "message_cancelled", "payload": {}})
                    await self.websocket.send_json({"type": "voice_state", "payload": {"state": "idle"}})
                    return

                if self.active_conversation_id and str(conversation_id) != self.active_conversation_id:
                    return

                chunk = word + (" " if i < len(words) - 1 else "")
                await self.websocket.send_json({
                    "type": "message_chunk",
                    "payload": {
                        "conversationId": conversation_id,
                        "messageId": message_id,
                        "chunk": chunk
                    }
                })
                await asyncio.sleep(0.02)

            await self.websocket.send_json({
                "type": "message_complete",
                "payload": {
                    "conversationId": conversation_id,
                    "message": {
                        "id": message_id,
                        "role": "assistant",
                        "content": response_text,
                        "timestamp": int(time.time() * 1000),
                        "streaming": False
                    }
                }
            })

            # Trigger real-time memory extraction and A.U.D.N. resolution in the background
            try:
                asyncio.create_task(
                    asyncio.to_thread(
                        pipeline.memory.extract_and_update_memory_realtime,
                        content,
                        response_text,
                        pipeline.config
                    )
                )
            except Exception as mem_err:
                logger.error(f"[Server] Failed to spawn real-time memory task: {mem_err}")

            # Trigger dynamic naming task if session does not have an AI-generated title yet
            try:
                sid = int(conversation_id)
                current_title = pipeline.memory.get_session_title(sid)
                if not current_title or current_title == "New conversation":
                    asyncio.create_task(self.generate_and_send_title(sid, content))
            except Exception as name_err:
                logger.error(f"[Server] Failed to spawn title task: {name_err}")

            await self.websocket.send_json({
                "type": "voice_state",
                "payload": {"state": "idle"}
            })

        except PipelineError as pe:
            await self.send_error(pe.code, pe.detail)
            await self.websocket.send_json({
                "type": "voice_state",
                "payload": {"state": "idle"}
            })
        except Exception as e:
            logger.error(f"[Server] Error processing send_message: {e}", exc_info=True)
            await self.send_error("having_trouble")
            await self.websocket.send_json({
                "type": "voice_state",
                "payload": {"state": "idle"}
            })
        finally:
            self._processing = False

    async def process_send_audio(self, conversation_id, audio_b64):
        try:
            await self.websocket.send_json({
                "type": "voice_state",
                "payload": {"state": "thinking"}
            })

            from groq import Groq
            groq = Groq(api_key=os.environ.get("GROQ_API_KEY", ""))

            audio_bytes = base64.b64decode(audio_b64)
            with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
                f.write(audio_bytes)
                tmp_path = f.name

            if self._cancelled:
                os.unlink(tmp_path)
                self._cancelled = False
                await self.websocket.send_json({"type": "message_cancelled", "payload": {}})
                await self.websocket.send_json({"type": "voice_state", "payload": {"state": "idle"}})
                return

            loop = asyncio.get_event_loop()

            def transcribe():
                with open(tmp_path, "rb") as f:
                    return groq.audio.transcriptions.create(
                        file=("audio.wav", f, "audio/wav"),
                        model="whisper-large-v3-turbo",
                        language="en",
                        response_format="text"
                    )

            try:
                transcribed = await loop.run_in_executor(None, transcribe)
            finally:
                if os.path.exists(tmp_path):
                    os.unlink(tmp_path)

            transcribed = transcribed.strip() if isinstance(transcribed, str) else transcribed.text.strip()

            if not transcribed:
                await self.websocket.send_json({
                    "type": "voice_state",
                    "payload": {"state": "idle"}
                })
                return

            if self._cancelled:
                self._cancelled = False
                await self.websocket.send_json({"type": "message_cancelled", "payload": {}})
                await self.websocket.send_json({"type": "voice_state", "payload": {"state": "idle"}})
                return

            user_msg_id = generate_id("user")
            await self.websocket.send_json({
                "type": "message_complete",
                "payload": {
                    "conversationId": conversation_id,
                    "message": {
                        "id": user_msg_id,
                        "role": "user",
                        "content": transcribed,
                        "timestamp": int(time.time() * 1000),
                        "streaming": False
                    }
                }
            })

            task = loop.run_in_executor(None, lambda: pipeline.run(transcribed, cancel_check=lambda: self._cancelled, executor=self.executor))
            start_time = time.time()
            status_sent = False
            while not task.done():
                if self._cancelled:
                    break
                try:
                    await asyncio.wait_for(asyncio.shield(task), timeout=1.0)
                except asyncio.TimeoutError:
                    if self._cancelled:
                        break
                    elapsed = time.time() - start_time
                    if elapsed > 15.0 and not status_sent:
                        logger.info(f"[Server] Voice request taking long ({elapsed:.1f}s), sending status update to client.")
                        await self.websocket.send_json({
                            "type": "status",
                            "payload": {"message": "Still working on this..."}
                        })
                        await self.websocket.send_json({
                            "type": "voice_state",
                            "payload": {"state": "thinking"}
                        })
                        status_sent = True
                    elif status_sent and int(elapsed) % 15 == 0:
                        await self.websocket.send_json({
                            "type": "status",
                            "payload": {"message": "Still processing, thanks for your patience..."}
                        })

            if self._cancelled:
                self._cancelled = False
                await self.websocket.send_json({"type": "message_cancelled", "payload": {}})
                await self.websocket.send_json({"type": "voice_state", "payload": {"state": "idle"}})
                return

            response_text = await task

            if self._cancelled:
                self._cancelled = False
                await self.websocket.send_json({"type": "message_cancelled", "payload": {}})
                await self.websocket.send_json({"type": "voice_state", "payload": {"state": "idle"}})
                return

            message_id = generate_id("asst")
            await self.websocket.send_json({
                "type": "message_complete",
                "payload": {
                    "conversationId": conversation_id,
                    "message": {
                        "id": message_id,
                        "role": "assistant",
                        "content": response_text,
                        "timestamp": int(time.time() * 1000),
                        "streaming": False
                    }
                }
            })

            await self.websocket.send_json({
                "type": "voice_state",
                "payload": {"state": "speaking"}
            })

            if self._cancelled:
                self._cancelled = False
                await self.websocket.send_json({"type": "message_cancelled", "payload": {}})
                await self.websocket.send_json({"type": "voice_state", "payload": {"state": "idle"}})
                return

            try:
                from voice import VoiceOutput
                speaker = VoiceOutput()
                await loop.run_in_executor(
                    None, lambda: speaker.speak(response_text, block=True)
                )
            except Exception as e:
                logger.error(f"[Server] TTS failed: {e}")

            await self.websocket.send_json({
                "type": "voice_state",
                "payload": {"state": "idle"}
            })

        except PipelineError as pe:
            await self.send_error(pe.code, pe.detail)
            await self.websocket.send_json({
                "type": "voice_state",
                "payload": {"state": "idle"}
            })
        except Exception as e:
            logger.error(f"[Server] Voice processing failed: {e}", exc_info=True)
            await self.send_error("voice_error", str(e))
            await self.websocket.send_json({
                "type": "voice_state",
                "payload": {"state": "idle"}
            })
        finally:
            self._processing = False

    async def process_btw_message(self, history: list, include_context: bool, main_conv_id: Optional[str], selected_model: Optional[str] = "auto"):
        try:
            # 1. System Prompt Construction
            system_content = (
                "You are the KAIROS Assistant AI, powered by Mistral Large.\n"
                "You help the user in parallel to their main active conversation. Be helpful, concise, and smart.\n"
                "You have FULL access to the user's host computer, file system, command line terminal, and web browser through your tools.\n"
                "When the user asks you to read files, run commands, open websites, search the web, or browse web pages, use the corresponding tool immediately.\n"
            )
            
            # Fetch context from main conversation if requested
            if include_context and main_conv_id:
                try:
                    main_msgs = pipeline.memory.get_session_messages(int(main_conv_id))
                    if main_msgs:
                        context_str = "Here is the reference context from the active main chat conversation:\n---\n"
                        for m in main_msgs:
                            role_name = "User" if m["role"] == "user" else "Assistant"
                            context_str += f"{role_name}: {m['content']}\n"
                        context_str += "---\nUse this context ONLY as a reference if the user's side query asks about it or depends on it."
                        system_content += "\n" + context_str
                except Exception as e:
                    logger.error(f"[Server] Failed to fetch main chat context: {e}")
            
            # Inject host system hardware stats, active MCP config, and services state to system prompt
            try:
                from context_loader import load_context
                host_context = load_context()
                if host_context:
                    system_content += f"\n\nHost Computer Configuration & Capabilities:\n{host_context}\n"
            except Exception as context_err:
                logger.error(f"[Server] Failed to load host context for Side Chat: {context_err}")
                
            # Extract latest user query to fetch relevant skills & memory facts
            latest_query = ""
            if history:
                for h in reversed(history):
                    if h.get("role") == "user":
                        latest_query = h.get("content", "").strip()
                        break
            
            if latest_query:
                # Dynamic active skills compiling
                try:
                    import skills
                    skill_ctx = skills.compile_active_skills(latest_query, pipeline.config)
                    if skill_ctx:
                        system_content += f"\n\nActive Skills Context:\n{skill_ctx}\n"
                except Exception as skill_err:
                    logger.error(f"[Server] Failed to compile active skills for Side Chat: {skill_err}")
                
                # Fetch memory facts
                try:
                    memory_ctx = pipeline.get_memory_context(latest_query)
                    if memory_ctx:
                        system_content += f"\n\nLearned Memory Facts:\n{memory_ctx}\n"
                except Exception as mem_err:
                    logger.error(f"[Server] Failed to fetch memory context for Side Chat: {mem_err}")
                
            messages = [{"role": "system", "content": system_content}]
            for h in history:
                messages.append({
                    "role": h.get("role", "user"),
                    "content": h.get("content", "")
                })

            # Check for Council Mode (prefix /council)
            is_council = False
            cleaned_query = latest_query
            if latest_query:
                is_council = latest_query.strip().lower().startswith("/council")
                if is_council:
                    cleaned_query = latest_query.strip()[8:].strip()

            from client_manager import client

            # Filter tools dynamically based on Windows Control and MCPilot service status
            available_tools = []
            is_win_control_running = services.windows_control_status()
            is_mcpilot_running = services.mcpilot_status()
            is_kimi_running = services.kimi_status()
            for t in pipeline.tools:
                name = t.get("function", {}).get("name", "")
                if name.startswith("windows_control_"):
                    if is_win_control_running:
                        available_tools.append(t)
                elif name.startswith("kimi_"):
                    if is_kimi_running:
                        available_tools.append(t)
                elif name in ("read_file", "write_file", "list_files", "run_command", "open_application", "open_url"):
                    if is_mcpilot_running:
                        available_tools.append(t)
                else:
                    available_tools.append(t)

            # Setup models for Council Mode
            model_a = "mistral-large-latest"
            model_b = "openai/gpt-oss-120b"
            if not os.environ.get("GROQ_KEYS") and not os.environ.get("GROQ_API_KEY") and not os.environ.get("CEREBRAS_KEYS") and not os.environ.get("CEREBRAS_API_KEY"):
                model_b = "deepseek-ai/deepseek-v4-pro"

            response = None
            used_tools = False
            model_name = None
            p_name = "client_manager"

            if is_council:
                await self.websocket.send_json({
                    "type": "btw_chunk",
                    "payload": {"chunk": "⚖️ *Convening Council... querying parallel proposers...*\n\n", "isComplete": False}
                })
                
                # Setup messages for proposers
                prop_messages = [{"role": "system", "content": system_content}]
                for h in history[:-1]:
                    prop_messages.append({
                        "role": h.get("role", "user"),
                        "content": h.get("content", "")
                    })
                prop_messages.append({"role": "user", "content": cleaned_query})
                
                async def get_proposal(m_name, msgs):
                    try:
                        resp = await client.chat.completions.create_async(
                            model=m_name,
                            messages=msgs,
                            temperature=0.7,
                            max_tokens=1024,
                        )
                        return resp.choices[0].message.content or ""
                    except Exception as ex:
                        return f"Error from {m_name}: {ex}"
                
                prop_a_task = asyncio.create_task(get_proposal(model_a, prop_messages))
                prop_b_task = asyncio.create_task(get_proposal(model_b, prop_messages))
                prop_a_res, prop_b_res = await asyncio.gather(prop_a_task, prop_b_task)
                
                await self.websocket.send_json({
                    "type": "btw_chunk",
                    "payload": {"chunk": "🔍 *Cross-evaluating proposals for inconsistencies and hallucinations...*\n\n", "isComplete": False}
                })
                
                # Build synthesis prompt
                synth_system = (
                    "You are the KAIROS Assistant AI Synthesizer.\n"
                    "You have been given two independent proposals answering the user's query.\n"
                    "Your job is to read both proposals, identify any hallucinations, incorrect command invocations, or contradictions, and synthesize a single hardened, highly correct final answer.\n"
                    "Ensure that you directly output the synthesized response. Do not add conversational intro/outro about the models or the debate."
                )
                
                synth_user = (
                    f"User Request: {cleaned_query}\n\n"
                    f"Proposal A ({model_a}):\n---\n{prop_a_res}\n---\n\n"
                    f"Proposal B ({model_b}):\n---\n{prop_b_res}\n---\n\n"
                    f"Provide the final synthesized answer now."
                )
                
                synth_messages = [
                    {"role": "system", "content": synth_system},
                    {"role": "user", "content": synth_user}
                ]
                
                loop_messages = synth_messages
                model_name = "mistral-large-latest"
                
                if available_tools:
                    try:
                        response = await client.chat.completions.create_async(
                            model=model_name,
                            messages=loop_messages,
                            temperature=0.2,
                            tools=available_tools,
                            stream=True
                        )
                        used_tools = True
                    except Exception as tool_ex:
                        logger.warning(f"[Server] Synthesis tool calling failed: {tool_ex}. Retrying without tools...")
                
                if response is None:
                    response = await client.chat.completions.create_async(
                        model=model_name,
                        messages=loop_messages,
                        temperature=0.2,
                        stream=True
                    )
                    used_tools = False
            else:
                loop_messages = messages
                
                models_to_try = []
                if selected_model and selected_model != "auto":
                    models_to_try = [selected_model]
                else:
                    models_to_try = ["zai-glm-4.7", "openai/gpt-oss-120b", "mistral-large-latest"]
                
                for m_name in models_to_try:
                    try:
                        logger.info(f"[Server] Calling Side Chat via client_manager using model '{m_name}'...")
                        if available_tools:
                            try:
                                response = await client.chat.completions.create_async(
                                    model=m_name,
                                    messages=loop_messages,
                                    temperature=0.2,
                                    tools=available_tools,
                                    stream=True
                                )
                                used_tools = True
                                model_name = m_name
                                break
                            except Exception as tool_ex:
                                logger.warning(f"[Server] Tool calling call failed for '{m_name}': {tool_ex}. Retrying without tools...")
                                    
                        response = await client.chat.completions.create_async(
                            model=m_name,
                            messages=loop_messages,
                            temperature=0.2,
                            stream=True
                        )
                        used_tools = False
                        model_name = m_name
                        break
                    except Exception as ex:
                        logger.warning(f"[Server] Model '{m_name}' call failed via client_manager: {ex}. Trying fallback...")
            
            if response is None:
                raise RuntimeError("All configured Side Chat providers failed to respond.")
            
            # Turn-based loop to handle multi-turn tool calling
            max_turns = 5
            for turn in range(max_turns):
                if turn > 0:
                    logger.info(f"[Server] BTW turn {turn+1} completion request to client_manager ({model_name})...")
                    if available_tools and used_tools:
                        response = await client.chat.completions.create_async(
                            model=model_name,
                            messages=loop_messages,
                            temperature=0.2,
                            tools=available_tools,
                            stream=True
                        )
                    else:
                        response = await client.chat.completions.create_async(
                            model=model_name,
                            messages=loop_messages,
                            temperature=0.2,
                            stream=True
                        )

                assistant_content = ""
                tool_calls_accumulator = {}

                async for chunk in response:
                    if self._btw_cancelled:
                        break
                    
                    if not hasattr(chunk, "choices") or not chunk.choices:
                        continue
                    delta = chunk.choices[0].delta
                    content = delta.content or ""
                    if isinstance(content, list):
                        content = "".join([c.get("text", "") if isinstance(c, dict) else str(c) for c in content])
                    elif not isinstance(content, str):
                        content = str(content)

                    if content:
                        assistant_content += content
                        await self.websocket.send_json({
                            "type": "btw_chunk",
                            "payload": {"chunk": content, "isComplete": False}
                        })
                    
                    # Accumulate tool calls if present
                    if delta.tool_calls:
                        for tc in delta.tool_calls:
                            idx = tc.index
                            if idx not in tool_calls_accumulator:
                                tool_calls_accumulator[idx] = {
                                    "id": tc.id or "",
                                    "type": "function",
                                    "function": {
                                        "name": tc.function.name or "",
                                        "arguments": tc.function.arguments or ""
                                    }
                                }
                            else:
                                if tc.id:
                                    tool_calls_accumulator[idx]["id"] += tc.id
                                if tc.function.name:
                                    tool_calls_accumulator[idx]["function"]["name"] += tc.function.name
                                if tc.function.arguments:
                                    tool_calls_accumulator[idx]["function"]["arguments"] += tc.function.arguments

                if self._btw_cancelled:
                    break

                # If no tool calls were generated, we are finished!
                if not tool_calls_accumulator:
                    loop_messages.append({"role": "assistant", "content": assistant_content})
                    break

                # Otherwise, we have tool calls to execute!
                tool_calls_list = [v for k, v in sorted(tool_calls_accumulator.items())]
                loop_messages.append({
                    "role": "assistant",
                    "content": assistant_content or None,
                    "tool_calls": tool_calls_list
                })

                # Execute all tools in this turn
                for tc in tool_calls_list:
                    tc_name = tc["function"]["name"]
                    tc_args = tc["function"]["arguments"]
                    tc_id = tc["id"]
                    
                    logger.info(f"[Server] BTW executing tool: {tc_name} with args {tc_args}")
                    
                    await self.websocket.send_json({
                        "type": "btw_chunk",
                        "payload": {"chunk": f"\n\n⚙️ *Running tool: `{tc_name}`*...\n", "isComplete": False}
                    })

                    # Execute the tool
                    try:
                        tool_call_dict = {
                            "function": {
                                "name": tc_name,
                                "arguments": tc_args
                            }
                        }
                        
                        loop = asyncio.get_running_loop()
                        result = await loop.run_in_executor(None, lambda: self.executor.execute(tool_call_dict))
                        
                        success = result.get("success", False)
                        res_str = result.get("result", result.get("error", ""))
                        
                        # Format output for LLM
                        tool_output = str(res_str)
                        
                        # Log to memory database
                        try:
                            args_parsed = json.loads(tc_args) if isinstance(tc_args, str) and tc_args.strip() else tc_args
                        except Exception:
                            args_parsed = tc_args
                            
                        pipeline.memory.log_tool(
                            tool_name=tc_name,
                            args=args_parsed,
                            result=tool_output,
                            success=success,
                            session_id=int(main_conv_id) if main_conv_id else None
                        )
                        
                        status_emoji = "✨" if success else "❌"
                        await self.websocket.send_json({
                            "type": "btw_chunk",
                            "payload": {"chunk": f"{status_emoji} *Tool `{tc_name}` completed.*\n\n", "isComplete": False}
                        })
                    except Exception as err:
                        logger.error(f"[Server] BTW tool execution failed: {err}")
                        tool_output = f"Error executing tool: {err}"
                        await self.websocket.send_json({
                            "type": "btw_chunk",
                            "payload": {"chunk": f"❌ *Tool `{tc_name}` failed:* {err}\n\n", "isComplete": False}
                        })

                    # Append tool response message to thread
                    loop_messages.append({
                        "role": "tool",
                        "tool_call_id": tc_id,
                        "name": tc_name,
                        "content": tool_output
                    })

            if not self._btw_cancelled:
                await self.websocket.send_json({
                    "type": "btw_chunk",
                    "payload": {"chunk": "", "isComplete": True}
                })

                # Trigger real-time memory extraction and A.U.D.N. resolution in the background
                if latest_query and assistant_content:
                    try:
                        asyncio.create_task(
                            asyncio.to_thread(
                                pipeline.memory.extract_and_update_memory_realtime,
                                latest_query,
                                assistant_content,
                                pipeline.config
                            )
                        )
                    except Exception as mem_err:
                        logger.error(f"[Server] Failed to spawn real-time memory task for Side Chat: {mem_err}")
            else:
                logger.info("[Server] Side Chat generation cancelled by user.")
        except Exception as e:
            logger.error(f"[Server] Side Chat failed: {e}", exc_info=True)
            await self.websocket.send_json({
                "type": "btw_chunk",
                "payload": {"chunk": "", "isComplete": True, "error": str(e)}
            })

    async def handle(self):
        async def keepalive():
            while True:
                await asyncio.sleep(25)
                try:
                    await self.websocket.send_json({"type": "ping", "payload": {}})
                except Exception:
                    break
        self.keepalive_task = asyncio.create_task(keepalive())

        try:
            while True:
                raw = await self.websocket.receive_text()
                data = json.loads(raw)
                msg_type = data.get("type")
                payload = data.get("payload", {})

                if msg_type == "client_ready":
                    await self.websocket.send_json({
                        "type": "connection",
                        "payload": {"status": "connected"}
                    })
                    tools = await get_tools_payload()
                    await self.websocket.send_json({
                        "type": "tools_update",
                        "payload": {"tools": tools}
                    })

                    resume_id = payload.get("resumeConversationId")
                    if resume_id:
                        try:
                            messages = pipeline.switch_conversation(int(resume_id))
                            await self.websocket.send_json({
                                "type": "conversation_loaded",
                                "payload": {"sessionId": int(resume_id), "messages": messages}
                            })
                            self.active_conversation_id = str(resume_id)
                        except Exception as e:
                            logger.error(f"[Server] Failed to resume conversation {resume_id}: {e}")

                elif msg_type == "send_message":
                    conversation_id = payload.get("conversationId")
                    content = payload.get("content", "").strip()
                    if not content:
                        continue

                    if len(content) > 20000:
                        await self.send_error("too_long")
                        continue

                    if self.active_conversation_id and str(conversation_id) != self.active_conversation_id:
                        continue

                    if self._processing:
                        await self.send_error("busy")
                        continue

                    self._processing = True
                    self._cancelled = False
                    self.process_task = asyncio.create_task(
                        self.process_send_message(
                            conversation_id, content, payload.get("assistantMessageId")
                        )
                    )

                elif msg_type == "send_audio":
                    conversation_id = payload.get("conversationId")
                    audio_b64 = payload.get("audio", "")
                    if not audio_b64:
                        continue

                    if self._processing:
                        await self.send_error("busy")
                        continue

                    self._processing = True
                    self._cancelled = False
                    self.process_task = asyncio.create_task(
                        self.process_send_audio(conversation_id, audio_b64)
                    )

                elif msg_type == "cancel_message":
                    self._cancelled = True
                    self.executor.abort_active_process()
                    try:
                        from voice import VoiceOutput
                        VoiceOutput.stop_all()
                    except Exception as ve:
                        logger.error(f"[Server] Failed to stop TTS playback on cancel: {ve}")

                elif msg_type == "btw_message":
                    history = payload.get("history", [])
                    include_context = payload.get("includeContext", False)
                    main_conv_id = payload.get("mainConversationId")
                    model = payload.get("model", "auto")
                    
                    await self.cancel_btw_task()
                    
                    self._btw_cancelled = False
                    self.btw_task = asyncio.create_task(
                        self.process_btw_message(history, include_context, main_conv_id, model)
                    )

                elif msg_type == "btw_cancel":
                    self._btw_cancelled = True
                    self.executor.abort_active_process()

                elif msg_type == "mcp_consent_response":
                    approved = payload.get("approved", False)
                    if self._consent_future and not self._consent_future.done():
                        self._consent_future.set_result(approved)

                elif msg_type == "pong":
                    pass

                elif msg_type == "voice_state":
                    pass

                elif msg_type == "get_voice_state":
                    await self.websocket.send_json({
                        "type": "voice_state",
                        "payload": {"state": "idle"}
                    })

                elif msg_type == "list_conversations":
                    conversations = pipeline.list_conversations()
                    await self.websocket.send_json({
                        "type": "conversations_list",
                        "payload": {"conversations": conversations}
                    })

                elif msg_type == "load_conversation":
                    session_id = payload.get("sessionId")
                    messages = pipeline.switch_conversation(int(session_id))
                    self.active_conversation_id = str(session_id)
                    await self.websocket.send_json({
                        "type": "conversation_loaded",
                        "payload": {"sessionId": session_id, "messages": messages}
                    })

                elif msg_type == "new_conversation":
                    new_id = pipeline.new_conversation()
                    self.active_conversation_id = str(new_id)
                    await self.websocket.send_json({
                        "type": "conversation_created",
                        "payload": {"sessionId": new_id}
                    })

                elif msg_type == "get_settings":
                    from context_loader import load_context, load_custom_instructions
                    await self.websocket.send_json({
                        "type": "settings_data",
                        "payload": {
                            "context": load_context(),
                            "customInstructions": load_custom_instructions()
                        }
                    })

                elif msg_type == "save_settings":
                    from context_loader import save_context, save_custom_instructions
                    if "context" in payload:
                        save_context(payload["context"])
                    if "customInstructions" in payload:
                        save_custom_instructions(payload["customInstructions"])
                    pipeline.reload_context()
                    await self.websocket.send_json({"type": "settings_saved", "payload": {}})

                elif msg_type == "toggle_service":
                    service = payload.get("service")
                    action = payload.get("action")
                    if service == "ollama":
                        result = services.ollama_start() if action == "start" else services.ollama_stop()
                    elif service == "kimi":
                        result = services.kimi_start() if action == "start" else services.kimi_stop()
                    elif service == "windows_control":
                        result = services.windows_control_start() if action == "start" else services.windows_control_stop()
                    elif service in ("mcpilot", "desktop_commander", "desktop-commander"):
                        result = services.mcpilot_start() if action == "start" else services.mcpilot_stop()
                    else:
                        result = "Unknown service"
                    tools = await get_tools_payload()
                    await self.websocket.send_json({
                        "type": "tools_update",
                        "payload": {"tools": tools}
                    })
                    await self.websocket.send_json({
                        "type": "service_toggled",
                        "payload": {"service": service, "result": result}
                    })

                elif msg_type == "memory_stats":
                    stats = pipeline.memory.get_stats()
                    facts = pipeline.memory.recall_all_formatted()
                    await self.websocket.send_json({
                        "type": "memory_stats",
                        "payload": {"stats": stats, "facts": facts}
                    })

        except WebSocketDisconnect:
            logger.info("[Server] Client disconnected")
        except Exception as e:
            logger.error(f"[Server] Session error: {e}", exc_info=True)
        finally:
            self.executor.abort_active_process()
            await self.cancel_btw_task()
            if self.keepalive_task:
                self.keepalive_task.cancel()
            if self.process_task:
                self.process_task.cancel()


# ============================================================================
# Section 5 — REST API Endpoints & Server Entrypoint
# ============================================================================

@app.websocket("/ws")
@app.websocket("/")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    logger.info("[Server] Client connected")
    session = WebSocketSession(websocket)
    await session.handle()


@app.post("/shutdown")
async def shutdown():
    logger.info("[Server] Shutdown request received. Stopping child daemons...")
    # Stop proactive scheduler thread cleanly
    try:
        pipeline.stop_proactive()
    except Exception as e:
        logger.error(f"[Server] Failed to stop proactive scheduler on shutdown: {e}")

    # Stop local services to prevent orphan background processes
    try:
        res_wc = services.windows_control_stop()
        logger.info(f"[Server] Stopped Windows Control MCP: {res_wc}")
    except Exception as e:
        logger.error(f"[Server] Failed to stop Windows Control MCP on shutdown: {e}")

    try:
        res_dc = services.mcpilot_stop()
        logger.info(f"[Server] Stopped MCPilot: {res_dc}")
    except Exception as e:
        logger.error(f"[Server] Failed to stop MCPilot on shutdown: {e}")

    try:
        res_kimi = services.kimi_stop()
        logger.info(f"[Server] Stopped Kimi WebBridge: {res_kimi}")
    except Exception as e:
        logger.error(f"[Server] Failed to stop Kimi on shutdown: {e}")
        
    try:
        res_ollama = services.ollama_stop()
        logger.info(f"[Server] Stopped Ollama: {res_ollama}")
    except Exception as e:
        logger.error(f"[Server] Failed to stop Ollama on shutdown: {e}")

    # Schedule clean server exit
    def exit_later():
        time.sleep(0.5)
        os._exit(0)
        
    import threading
    threading.Thread(target=exit_later).start()
    return {"status": "shutting down"}


@app.get("/health")
async def health():
    return {
        "status": "ok",
        "tools": len(pipeline.tools),
        "session": pipeline.memory.session_id,
        "timestamp": datetime.now().isoformat()
    }


if __name__ == "__main__":
    print("=" * 50)
    print("  Kairos Server — ws://localhost:8765/ws")
    print("  Health — http://localhost:8765/health")
    print("=" * 50)
    uvicorn.run(app, host="0.0.0.0", port=8765, log_level="info")
