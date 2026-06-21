"""
executor.py — Tool execution layer.
Composio handles all cloud/OAuth tools.
Manual handlers for local Windows tools.
"""

import json
import logging
import subprocess
import os
import webbrowser
import urllib.request
import urllib.parse
from typing import Callable, Optional

# ── Local Windows tools ───────────────────────────────────────────────────────
import pyperclip
try:
    from winotify import Notification, audio
    WINOTIFY_AVAILABLE = True
except ImportError:
    WINOTIFY_AVAILABLE = False

from config import Config, load_config

logger = logging.getLogger(__name__)

SAFE_ROOT = os.path.expanduser("~/Documents")
Handler = Callable[[dict], str]


class MCPExecutor:
    def __init__(self, config: Optional[Config] = None, session = None):
        self.config = config or load_config()
        self.session = session
        self.handlers: dict[str, Handler] = {}

        # Initialize Composio
        composio_key = os.environ.get("COMPOSIO_API_KEY", "")
        if composio_key:
            from composio import Composio
            self.composio = Composio(api_key=composio_key)
            logger.info("[Executor] Composio initialized")
            try:
                self.composio_accounts = self.composio.connected_accounts.list().items
            except Exception as e:
                logger.warning(f"[Executor] Failed to list connected accounts: {e}")
                self.composio_accounts = []
        else:
            self.composio = None
            self.composio_accounts = []
            logger.warning("[Executor] COMPOSIO_API_KEY not set — cloud tools unavailable")
        
        self.active_process = None
        self._register_defaults()

    def register(self, tool_name: str, handler: Handler):
        self.handlers[tool_name] = handler

    def _safe_path(self, path: str) -> str:
        if not path:
            raise ValueError("Path cannot be empty")
        # Expand user directories (~) and environment variables
        expanded_path = os.path.expanduser(os.path.expandvars(path))
        
        # Clean common hallucinated Unix path prefixes (e.g. /home/user/Documents/ or /Users/user/Documents/)
        prefixes_to_strip = [
            "/home/user/documents/",
            "home/user/documents/",
            "/home/user/",
            "home/user/",
            "/users/[yourusername]/documents/",
            "users/[yourusername]/documents/",
            "/users/user/documents/",
            "users/user/documents/",
        ]
        cleaned_path = expanded_path
        for prefix in prefixes_to_strip:
            if cleaned_path.replace("\\", "/").lower().startswith(prefix):
                cleaned_path = cleaned_path[len(prefix):]
                break
                
        # On Windows, os.path.isabs("/path") is True, but it has no drive letter.
        # We want to treat paths without drive letters/UNC as relative to user's home folder.
        has_drive = (len(cleaned_path) > 1 and cleaned_path[1] == ':') or cleaned_path.startswith('\\\\') or cleaned_path.startswith('//')
        is_truly_abs = os.path.isabs(cleaned_path) and has_drive
        
        # If relative, map it to user's home folder: ~/
        if not is_truly_abs:
            cleaned_path = cleaned_path.lstrip("/\\")
            if cleaned_path.lower() == "documents":
                cleaned_path = ""
            elif cleaned_path.lower().startswith("documents/"):
                cleaned_path = cleaned_path[len("documents/"):]
            elif cleaned_path.lower().startswith("documents\\"):
                cleaned_path = cleaned_path[len("documents\\"):]
            abs_path = os.path.realpath(os.path.abspath(os.path.join(SAFE_ROOT, cleaned_path)))
        else:
            abs_path = os.path.realpath(os.path.abspath(cleaned_path))
            
        # Blacklist of restricted Windows system paths
        restricted_roots = [
            r"c:\windows",
            r"c:\system volume information",
            r"c:\$recycle.bin",
            r"c:\recovery",
            r"c:\boot",
            r"c:\efi"
        ]
        
        normalized_abs = abs_path.lower().replace("/", "\\")
        for restricted in restricted_roots:
            if normalized_abs == restricted or normalized_abs.startswith(restricted + "\\"):
                raise ValueError(
                    f"Access denied: '{expanded_path}' is inside a restricted system directory ({restricted})."
                )
                
        return abs_path

    def is_windows_access_tool(self, tool_name: str) -> bool:
        # Check if the tool is an OS command/file/execution tool or from MCPilot
        try:
            from registry import MCPILOT_TOOLS
            if tool_name in MCPILOT_TOOLS:
                return True
        except Exception:
            pass
        if tool_name.startswith("windows_control_"):
            return True
        if tool_name in ("run_command", "write_file", "open_application", "open_url", "read_file"):
            return True
        return False

    def execute(self, tool_call: dict) -> dict:
        function = tool_call.get("function", {})
        name = function.get("name", "")
        args = function.get("arguments", {})

        if isinstance(args, str):
            try:
                args = json.loads(args, strict=False)
            except json.JSONDecodeError:
                return {"success": False, "tool": name,
                        "error": f"Could not parse arguments: {args}"}

        if not name:
            return {"success": False, "tool": "unknown", "error": "No tool name"}

        is_win_tool = self.session and self.is_windows_access_tool(name)
        if is_win_tool:
            approved = self.session.request_consent_sync(name, args)
            if not approved:
                return {"success": False, "tool": name, "error": "Consent denied by user."}
            self.session.set_glow_state_sync(True, name)

        try:
            # ── Try local handler first ────────────────────────────────────
            if name in self.handlers:
                try:
                    logger.info(f"[Executor] Local: {name}({json.dumps(args)})")
                    result = self.handlers[name](args)
                    return {"success": True, "tool": name, "result": result}
                except Exception as e:
                    logger.error(f"[Executor] Local handler {name} failed: {e}")
                    return {"success": False, "tool": name, "error": str(e)}

            # ── Try Composio for cloud tools ───────────────────────────────
            if self.composio:
                try:
                    toolkit_slug = name.split('_')[0].lower()
                    user_id = self._find_composio_user_id(toolkit_slug)
                    
                    logger.info(f"[Executor] Composio: {name}({json.dumps(args)}) using user_id={user_id}")
                    result = self.composio.tools.execute(
                        slug=name,
                        arguments=args,
                        user_id=user_id,
                        dangerously_skip_version_check=True
                    )
                    return {"success": True, "tool": name, "result": str(result)}
                except Exception as e:
                    logger.error(f"[Executor] Composio {name} failed: {e}")
                    return {"success": False, "tool": name, "error": str(e)}

            return {
                "success": False,
                "tool": name,
                "error": f"No handler for '{name}'. Register in executor.py or connect via Composio."
            }
        finally:
            if is_win_tool:
                try:
                    self.session.set_glow_state_sync(False, name)
                except Exception as glow_err:
                    logger.error(f"[Executor] Failed to clear glow state: {glow_err}")

    def abort_active_process(self):
        proc = self.active_process
        if proc:
            try:
                logger.info(f"[Executor] Aborting active subprocess (PID: {proc.pid}) due to user cancellation.")
                import subprocess
                subprocess.run(f"taskkill /F /T /PID {proc.pid}", shell=True, capture_output=True)
                try:
                    proc.kill()
                except Exception:
                    pass
                try:
                    proc.communicate()
                except Exception:
                    pass
            except Exception as e:
                logger.error(f"[Executor] Failed to abort active process: {e}")

    def _call_mcpilot(self, tool_name: str, args: dict) -> str:
        url = "http://localhost:7878/api/call"
        headers = {
            "Content-Type": "application/json",
            "Authorization": "Bearer mcpilot-secret-2024"
        }
        payload = {
            "tool": tool_name,
            "args": args
        }
        data = json.dumps(payload).encode("utf-8")
        req = urllib.request.Request(url, data=data, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=75) as response:
                res_data = json.loads(response.read().decode("utf-8"))
                if not res_data.get("ok", False):
                    raise ValueError(res_data.get("error", "Unknown error from MCPilot"))
                return res_data.get("content", "")
        except Exception as e:
            logger.error(f"[Executor] MCPilot tool call '{tool_name}' failed: {e}")
            raise

    def _register_defaults(self):
        self.register("send_message",       self._handle_send_message)
        self.register("read_messages",      self._handle_read_messages)
        self.register("read_file",          self._handle_read_file)
        self.register("write_file",         self._handle_write_file)
        self.register("list_files",         self._handle_list_files)
        self.register("run_command",        self._handle_run_command)
        self.register("open_application",   self._handle_open_application)
        self.register("open_url",           self._handle_open_url)
        self.register("set_reminder",       self._handle_set_reminder)
        self.register("get_clipboard",      self._handle_get_clipboard)
        self.register("set_clipboard",      self._handle_set_clipboard)
        self.register("web_search",         self._handle_web_search)
        self.register("scrape_web_page",    self._handle_scrape_web_page)
        self.register("kimi_navigate",      self._handle_kimi_navigate)
        self.register("kimi_snapshot",      self._handle_kimi_snapshot)
        self.register("kimi_click",         self._handle_kimi_click)
        self.register("kimi_fill",          self._handle_kimi_fill)
        self.register("send_email",         self._handle_send_email)
        self.register("read_emails",        self._handle_read_emails)
        self.register("search_emails",      self._handle_search_emails)
        self.register("reply_email",        self._handle_reply_email)
        self.register("browse_web",         self._handle_browse_web)
        self.register("windows_control_list_windows", self._handle_windows_control_list_windows)
        self.register("windows_control_focus_window", self._handle_windows_control_focus_window)
        self.register("windows_control_screenshot",   self._handle_windows_control_screenshot)
        self.register("windows_control_click",        self._handle_windows_control_click)
        self.register("windows_control_type",         self._handle_windows_control_type)
        self.register("windows_control_kill_process", self._handle_windows_control_kill_process)
        self.register("windows_control_describe_screen", self._handle_windows_control_describe_screen)
        self.register("windows_control_find_and_click",  self._handle_windows_control_find_and_click)

    def _handle_send_message(self, args: dict) -> str:
        raise RuntimeError("WhatsApp send_message tool is disabled on this system. WhatsApp integration is not configured.")

    def _handle_read_messages(self, args: dict) -> str:
        raise RuntimeError("WhatsApp read_messages tool is disabled on this system. WhatsApp integration is not configured.")

    def _handle_read_file(self, args: dict) -> str:
        path = self._safe_path(args.get("path", ""))
        try:
            return self._call_mcpilot("read_file", {"path": path, "offset": 0, "length": 100000})
        except Exception as e:
            logger.warning(f"[Executor] MCPilot read_file failed, falling back to local: {e}")
            try:
                with open(path, "r", encoding="utf-8") as f:
                    content = f.read()
                return f"File content ({len(content)} chars):\n{content[:2000]}"
            except FileNotFoundError:
                raise ValueError(f"File not found: {path}")

    def _handle_write_file(self, args: dict) -> str:
        path = self._safe_path(args.get("path", ""))
        content = args.get("content", "")
        try:
            return self._call_mcpilot("write_file", {"path": path, "content": content})
        except Exception as e:
            logger.warning(f"[Executor] MCPilot write_file failed, falling back to local: {e}")
            dir_path = os.path.dirname(path)
            if dir_path:
                os.makedirs(dir_path, exist_ok=True)
            with open(path, "w", encoding="utf-8") as f:
                f.write(content)
            return f"Written {len(content)} chars to '{path}'"

    def _handle_list_files(self, args: dict) -> str:
        path = self._safe_path(args.get("path", SAFE_ROOT))
        try:
            return self._call_mcpilot("list_directory", {"path": path, "depth": 1})
        except Exception as e:
            logger.warning(f"[Executor] MCPilot list_directory failed, falling back to local: {e}")
            entries = os.listdir(path)
            dirs  = [e + "/" for e in entries if os.path.isdir(os.path.join(path, e))]
            files = [e for e in entries if os.path.isfile(os.path.join(path, e))]
            return f"Contents of '{path}':\n" + "\n".join(sorted(dirs) + sorted(files))

    def _handle_run_command(self, args: dict) -> str:
        command = args.get("command", "")
        if not command:
            raise ValueError("'command' is required")
        
        # ── Run command sanitization security checks ─────────────────
        import re
        cmd_clean = command.strip().lower()
        blocked_patterns = [
            r"rm\s+-r[f|d]*\s+/",                 # rm -rf /
            r"rmdir\s+/s\s+/q\s+c:",              # rmdir /s /q c:
            r"del\s+.*\/s.*c:",                   # del /s c:
            r"\bformat\b\s+[c-z]:",               # format c:
            r"\bdiskpart\b",                      # diskpart
            r"\bfdisk\b",                         # fdisk
            r"\breg\s+delete\b",                  # reg delete
            r":\(\){\s*:\s*\|\s*:\s*&\s*}\s*;\s*:", # fork bomb
            r"\bnet\s+user\b",                    # net user
            r"\bnet\s+localgroup\b",              # net localgroup
        ]
        
        for pattern in blocked_patterns:
            if re.search(pattern, cmd_clean):
                logger.warning(f"[Security Check] Blocked dangerous command execution: '{command}'")
                return f"Execution Blocked: The command matches a restricted system security pattern."
                
        auto_approve = os.environ.get("KAIROS_AUTO_APPROVE", "false").lower() == "true"

        if not auto_approve:
            import sys
            if not (sys.stdin and sys.stdin.isatty()):
                return "Command execution cancelled: interactive approvals are not supported in headless mode. Set KAIROS_AUTO_APPROVE=true in .env to allow."
            print(f"\n[!] Jarvis wants to run: {command}")
            confirm = input("    Allow? (yes/no): ").strip().lower()
            if confirm != "yes":
                return "Command cancelled by user."
        else:
            logger.info(f"[Executor] Auto-approving command: {command}")

        try:
            return self._call_mcpilot("powershell_run", {"command": command})
        except Exception as e:
            logger.warning(f"[Executor] MCPilot powershell_run failed, falling back to local: {e}")
            self.active_process = subprocess.Popen(
                command, shell=True,
                stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True
            )
            try:
                stdout, stderr = self.active_process.communicate(timeout=30)
                if self.active_process.returncode != 0:
                    raise ValueError(f"Command failed: {stderr.strip()}")
                return stdout.strip() or "Done."
            except subprocess.TimeoutExpired:
                self.active_process.kill()
                self.active_process.communicate()
                raise ValueError("Command timed out after 30 seconds.")
            finally:
                self.active_process = None

    def _handle_open_application(self, args: dict) -> str:
        app_name = args.get("app_name", "")
        if not app_name:
            raise ValueError("'app_name' is required")
        app_map = {
            "chrome":    "chrome.exe",
            "notepad":   "notepad.exe",
            "explorer":  "explorer.exe",
            "spotify":   "spotify.exe",
            "discord":   "discord.exe",
            "vscode":    "code.exe",
            "terminal":  "wt.exe",
            "calculator":"calc.exe",
        }
        exe = app_map.get(app_name.lower(), f"{app_name}.exe")
        subprocess.Popen([exe], shell=True)
        return f"Opened {app_name}"

    def _handle_open_url(self, args: dict) -> str:
        url = args.get("url", "")
        if not url:
            raise ValueError("'url' is required")
        if url.lower().startswith("file://"):
            raise ValueError("file:// URLs are blocked for security")
        try:
            return self._call_mcpilot("open_url", {"url": url})
        except Exception as e:
            logger.warning(f"[Executor] MCPilot open_url failed, falling back to local: {e}")
            webbrowser.open(url)
            return f"Opened '{url}'"

    def _handle_set_reminder(self, args: dict) -> str:
        import re
        import subprocess
        import base64
        from datetime import datetime, timedelta

        title = args.get("title", "")
        time_str = args.get("time", "")
        if not title:
            raise ValueError("'title' is required")

        # ── Parse when to trigger ─────────────────────────────────────
        trigger_dt = None
        now = datetime.now()

        # "in X minutes/hours"
        m = re.search(r'in\s+(\d+)\s*(minute|min|hour|hr)', time_str.lower())
        if m:
            amount = int(m.group(1))
            unit = m.group(2)
            delta = timedelta(minutes=amount) if 'min' in unit else timedelta(hours=amount)
            trigger_dt = now + delta

        # "tomorrow [at HH:MM or Xam/pm]"
        if not trigger_dt and 'tomorrow' in time_str.lower():
            base = now + timedelta(days=1)
            t = re.search(r'(\d{1,2})(?::(\d{2}))?\s*(am|pm)?', time_str.lower())
            if t:
                hour = int(t.group(1))
                minute = int(t.group(2) or 0)
                meridiem = t.group(3)
                if meridiem == 'pm' and hour != 12:
                    hour += 12
                elif meridiem == 'am' and hour == 12:
                    hour = 0
                trigger_dt = base.replace(hour=hour, minute=minute, second=0, microsecond=0)
            else:
                trigger_dt = base.replace(hour=9, minute=0, second=0, microsecond=0)  # default 9am

        # "at HH:MM" or "Xam/pm" today
        if not trigger_dt:
            t = re.search(r'(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)', time_str.lower())
            if t:
                hour = int(t.group(1))
                minute = int(t.group(2) or 0)
                meridiem = t.group(3)
                if meridiem == 'pm' and hour != 12:
                    hour += 12
                elif meridiem == 'am' and hour == 12:
                    hour = 0
                trigger_dt = now.replace(hour=hour, minute=minute, second=0, microsecond=0)
                if trigger_dt <= now:
                    trigger_dt += timedelta(days=1)  # already passed today → schedule tomorrow

        # "HH:MM" 24-hour format
        if not trigger_dt:
            t = re.search(r'\b(\d{1,2}):(\d{2})\b', time_str)
            if t:
                hour, minute = int(t.group(1)), int(t.group(2))
                trigger_dt = now.replace(hour=hour, minute=minute, second=0, microsecond=0)
                if trigger_dt <= now:
                    trigger_dt += timedelta(days=1)

        # ── Schedule or show immediately ──────────────────────────────
        if trigger_dt and trigger_dt > now + timedelta(seconds=30):
            # Use Windows Task Scheduler
            task_name = f"KairosReminder_{int(trigger_dt.timestamp())}"
            trigger_time = trigger_dt.strftime("%H:%M")

            title_b64 = base64.b64encode(title.encode('utf-8')).decode('utf-8')
            body_b64 = base64.b64encode(time_str.encode('utf-8')).decode('utf-8')

            # Create a persistent temp file that task scheduler can read
            import os
            import tempfile
            
            temp_dir = tempfile.gettempdir()
            ps_file = os.path.join(temp_dir, f"reminder_{int(trigger_dt.timestamp())}.ps1")
            
            # The action: show a toast via PowerShell, then self-delete the ps1 script!
            ps_content = (
                "[void][System.Reflection.Assembly]::LoadWithPartialName('System.Windows.Forms');\n"
                "$n = New-Object System.Windows.Forms.NotifyIcon;\n"
                "$n.Icon = [System.Drawing.SystemIcons]::Information;\n"
                f"$n.BalloonTipTitle = [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String('{title_b64}'));\n"
                f"$n.BalloonTipText = [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String('{body_b64}'));\n"
                "$n.Visible = $true;\n"
                "$n.ShowBalloonTip(10000);\n"
                "Start-Sleep 12;\n"
                "$n.Dispose();\n"
                f"Remove-Item -Path '{ps_file}' -Force;\n"
            )
            
            try:
                with open(ps_file, "w", encoding="utf-8") as f:
                    f.write(ps_content)
            except Exception as e:
                raise ValueError(f"Failed to create temporary script file: {e}")

            # Dynamic date-format fallback trying mm/dd/yyyy, yyyy-MM-dd, dd/mm/yyyy
            date_formats = ["%m/%d/%Y", "%Y-%m-%d", "%d/%m/%Y"]
            success = False
            last_err = ""
            for fmt in date_formats:
                trigger_date = trigger_dt.strftime(fmt)
                cmd = (
                    f'schtasks /create /f /tn "{task_name}" '
                    f'/sc once /st {trigger_time} /sd {trigger_date} '
                    f'/tr "powershell -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File \\"{ps_file}\\""'
                )
                result = subprocess.run(cmd, shell=True, capture_output=True, text=True)
                if result.returncode == 0:
                    success = True
                    break
                else:
                    last_err = result.stderr.strip()

            if not success:
                # Cleanup if scheduling failed
                try:
                    os.unlink(ps_file)
                except Exception:
                    pass
                raise ValueError(f"Failed to schedule reminder: {last_err}")

            human_time = trigger_dt.strftime("%A, %B %d at %I:%M %p")
            logger.info(f"[Executor] Reminder scheduled via Task Scheduler: '{title}' at {human_time}")
            return f"✅ Reminder scheduled: '{title}' will appear on {human_time}"

        else:
            # Show immediately via balloon tip
            title_b64 = base64.b64encode(title.encode('utf-8')).decode('utf-8')
            body_b64 = base64.b64encode((time_str or "Now").encode('utf-8')).decode('utf-8')
            ps_code = (
                "[void][System.Reflection.Assembly]::LoadWithPartialName('System.Windows.Forms'); "
                "$notify = New-Object System.Windows.Forms.NotifyIcon; "
                "$notify.Icon = [System.Drawing.SystemIcons]::Information; "
                f"$notify.BalloonTipTitle = [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String('{title_b64}')); "
                f"$notify.BalloonTipText = [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String('{body_b64}')); "
                "$notify.Visible = $true; $notify.ShowBalloonTip(8000); Start-Sleep 10; $notify.Dispose();"
            )
            subprocess.Popen(
                ["powershell", "-NoProfile", "-WindowStyle", "Hidden", "-Command", ps_code],
                creationflags=0x08000000
            )
            return f"🔔 Reminder shown: '{title}'"

    def _handle_get_clipboard(self, args: dict) -> str:
        content = pyperclip.paste()
        return f"Clipboard contents: {content}"

    def _handle_set_clipboard(self, args: dict) -> str:
        content = args.get("content", "")
        pyperclip.copy(content)
        return f"Copied to clipboard: {content[:100]}"

    def _handle_web_search(self, args: dict) -> str:
        query = args.get("query", "")
        if not query:
            raise ValueError("'query' is required")
            
        tavily_key = getattr(self.config, "tavily_api_key", "")
        serper_key = getattr(self.config, "serper_api_key", "")
        
        # 1. Try Tavily Search
        if tavily_key:
            try:
                url = "https://api.tavily.com/search"
                headers = {"Content-Type": "application/json"}
                payload = {
                    "api_key": tavily_key,
                    "query": query,
                    "search_depth": "basic",
                    "include_answer": True
                }
                req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers=headers)
                with urllib.request.urlopen(req, timeout=12) as r:
                    res_data = json.loads(r.read())
                
                answer = res_data.get("answer", "")
                results = res_data.get("results", [])
                
                output_parts = []
                if answer:
                    output_parts.append(f"Answer: {answer}")
                
                for idx, r_item in enumerate(results[:5]):
                    title = r_item.get("title", "")
                    content = r_item.get("content", "")
                    url_val = r_item.get("url", "")
                    output_parts.append(f"[{idx+1}] {title}\nURL: {url_val}\nSnippet: {content}")
                
                if output_parts:
                    return "\n\n".join(output_parts)
            except Exception as e:
                logger.warning(f"[Search] Tavily search failed: {e}. Falling back...")
                
        # 2. Try Serper Search (Google API)
        if serper_key:
            try:
                url = "https://google.serper.dev/search"
                headers = {
                    "X-API-KEY": serper_key,
                    "Content-Type": "application/json"
                }
                payload = {"q": query}
                req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers=headers)
                with urllib.request.urlopen(req, timeout=12) as r:
                    res_data = json.loads(r.read())
                
                organic = res_data.get("organic", [])
                output_parts = []
                for idx, item in enumerate(organic[:5]):
                    title = item.get("title", "")
                    snippet = item.get("snippet", "")
                    link = item.get("link", "")
                    output_parts.append(f"[{idx+1}] {title}\nURL: {link}\nSnippet: {snippet}")
                    
                if output_parts:
                    return "\n\n".join(output_parts)
            except Exception as e:
                logger.warning(f"[Search] Serper search failed: {e}. Falling back...")
                
        # 3. Fallback: DuckDuckGo Instant Answers
        url = f"https://api.duckduckgo.com/?q={urllib.parse.quote(query)}&format=json&no_html=1"
        try:
            with urllib.request.urlopen(url, timeout=10) as r:
                data = json.loads(r.read())
            abstract = data.get("AbstractText", "")
            related  = [r["Text"] for r in data.get("RelatedTopics", [])[:3] if "Text" in r]
            if abstract:
                return f"{abstract}"
            elif related:
                return "\n".join(related)
            else:
                return f"No direct results for '{query}'. Try opening a browser search."
        except Exception as e:
            return f"Search failed: {e}"

    def _handle_scrape_web_page(self, args: dict) -> str:
        import re
        url_target = args.get("url", "")
        if not url_target:
            raise ValueError("'url' is required")
            
        jina_key = getattr(self.config, "jina_api_key", "")
        firecrawl_key = getattr(self.config, "firecrawl_api_key", "")
        
        # 1. Try Jina Reader (Public free endpoint, key optional)
        try:
            reader_url = f"https://r.jina.ai/{url_target}"
            req = urllib.request.Request(reader_url)
            if jina_key:
                req.add_header("Authorization", f"Bearer {jina_key}")
            
            with urllib.request.urlopen(req, timeout=15) as r:
                content = r.read().decode('utf-8')
            if content and len(content.strip()) > 50:
                return content
        except Exception as e:
            logger.warning(f"[Scraper] Jina Reader failed: {e}. Trying Firecrawl...")
            
        # 2. Try Firecrawl Scrape
        if firecrawl_key:
            try:
                url = "https://api.firecrawl.dev/v1/scrape"
                headers = {
                    "Authorization": f"Bearer {firecrawl_key}",
                    "Content-Type": "application/json"
                }
                payload = {"url": url_target, "formats": ["markdown"]}
                req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers=headers)
                with urllib.request.urlopen(req, timeout=15) as r:
                    res_data = json.loads(r.read())
                
                content = res_data.get("data", {}).get("markdown", "")
                if content:
                    return content
            except Exception as e:
                logger.warning(f"[Scraper] Firecrawl failed: {e}. Trying raw scraper...")
                
        # 3. Fallback: Raw HTML text stripper
        try:
            headers = {"User-Agent": "Mozilla/5.0"}
            req = urllib.request.Request(url_target, headers=headers)
            with urllib.request.urlopen(req, timeout=10) as r:
                html = r.read().decode('utf-8', errors='ignore')
            
            # Strip script and style elements
            html = re.sub(r'<(script|style).*?>.*?</\1>', '', html, flags=re.DOTALL | re.IGNORECASE)
            # Strip remaining HTML tags
            text = re.sub(r'<[^>]+>', ' ', html)
            # Clean up whitespace
            text = re.sub(r'\s+', ' ', text).strip()
            
            return f"Raw Scraped Text (Fallback):\n\n{text[:4000]}..."
        except Exception as e:
            return f"Failed to scrape webpage: {e}"

    # ─── Kimi WebBridge Helper & Handlers ─────────────────────────────────────

    def _find_composio_user_id(self, toolkit_slug: str) -> str:
        if hasattr(self, "composio_accounts") and self.composio_accounts:
            for a in self.composio_accounts:
                status = getattr(a, 'status', '').lower()
                slug = ""
                if getattr(a, 'toolkit', None):
                    slug = getattr(a.toolkit, 'slug', '').lower()
                if status in ("active", "connected") and slug == toolkit_slug.lower():
                    if getattr(a, 'user_id', None):
                        return a.user_id
            # Fallback to any active account user_id
            for a in self.composio_accounts:
                status = getattr(a, 'status', '').lower()
                if status in ("active", "connected") and getattr(a, 'user_id', None):
                    return a.user_id
        return "default"

    def _call_kimi_daemon(self, action: str, args: dict) -> dict:
        url = "http://127.0.0.1:10086/command"
        payload = {
            "action": action,
            "args": args,
            "session": "default"
        }
        try:
            import requests
            response = requests.post(url, json=payload, timeout=30)
            response.raise_for_status()
            return response.json()
        except Exception as first_error:
            logger.warning(f"[Kimi] Connection error: {first_error}. Attempting auto-restart...")
            try:
                # Remove stale PID file
                pid_path = os.path.expanduser("~/.kimi-webbridge/daemon.pid")
                if os.path.exists(pid_path):
                    try:
                        os.remove(pid_path)
                    except Exception as pe:
                        logger.warning(f"[Kimi] Could not remove pid file: {pe}")
                
                # Start the daemon
                bin_path = os.path.expanduser("~/.kimi-webbridge/bin/kimi-webbridge.exe")
                if os.path.exists(bin_path):
                    import subprocess
                    subprocess.Popen(
                        [bin_path, "start"],
                        stdout=subprocess.DEVNULL,
                        stderr=subprocess.DEVNULL,
                        creationflags=subprocess.CREATE_NO_WINDOW if os.name == 'nt' else 0
                    )
                    # Wait 2 seconds for server startup
                    import time
                    time.sleep(2)
                    
                    # Retry the call
                    import requests
                    response = requests.post(url, json=payload, timeout=30)
                    response.raise_for_status()
                    return response.json()
                else:
                    raise FileNotFoundError(f"Binary not found at {bin_path}")
            except Exception as restart_error:
                raise RuntimeError(f"Kimi WebBridge daemon error: {first_error} (Auto-restart also failed: {restart_error})")

    def _handle_send_email(self, args: dict) -> str:
        """Send email via Gmail Composio connector."""
        to      = args.get("to", "")
        subject = args.get("subject", "")
        body    = args.get("body", "")
        if not to or not subject:
            raise ValueError("'to' and 'subject' are required")
        if not self.composio:
            raise ValueError("Composio not configured — Gmail unavailable")
        
        user_id = self._find_composio_user_id("gmail")
        result = self.composio.tools.execute(
            slug="GMAIL_SEND_EMAIL",
            arguments={
                "recipient_email": to,
                "subject": subject,
                "body": body
            },
            user_id=user_id,
            dangerously_skip_version_check=True
        )
        return f"Email sent to {to}: {result}"

    def _handle_read_emails(self, args: dict) -> str:
        """Fetch recent emails from Gmail inbox."""
        limit = args.get("limit", 5)
        label = args.get("label", "INBOX")
        if not self.composio:
            raise ValueError("Composio not configured — Gmail unavailable")
        
        user_id = self._find_composio_user_id("gmail")
        result = self.composio.tools.execute(
            slug="GMAIL_FETCH_EMAILS",
            arguments={
                "max_results": limit,
                "label": label
            },
            user_id=user_id,
            dangerously_skip_version_check=True
        )
        return str(result)

    def _handle_search_emails(self, args: dict) -> str:
        """Search Gmail."""
        query = args.get("query", "")
        if not query:
            raise ValueError("'query' is required")
        if not self.composio:
            raise ValueError("Composio not configured — Gmail unavailable")
        
        user_id = self._find_composio_user_id("gmail")
        result = self.composio.tools.execute(
            slug="GMAIL_FETCH_EMAILS",
            arguments={"query": query},
            user_id=user_id,
            dangerously_skip_version_check=True
        )
        return str(result)

    def _handle_reply_email(self, args: dict) -> str:
        """Reply to an existing Gmail email thread."""
        thread_id = args.get("thread_id", "")
        body      = args.get("body", "")
        if not thread_id or not body:
            raise ValueError("'thread_id' and 'body' required")
        if not self.composio:
            raise ValueError("Composio not configured — Gmail unavailable")
        
        user_id = self._find_composio_user_id("gmail")
        result = self.composio.tools.execute(
            slug="GMAIL_REPLY_TO_THREAD",
            arguments={"thread_id": thread_id, "message_body": body},
            user_id=user_id,
            dangerously_skip_version_check=True
        )
        return str(result)

    def _handle_browse_web(self, args: dict) -> str:
        """
        Open a URL or perform a web task using Kimi browser.
        Falls back to default browser if Kimi webbridge not available.
        """
        url  = args.get("url", "")
        task = args.get("task", "")
        if not url and not task:
            raise ValueError("Either 'url' or 'task' is required")

        # If only task given, convert to search URL
        if not url and task:
            import urllib.parse
            url = f"https://www.google.com/search?q={urllib.parse.quote(task)}"

        # Validate URL security
        if url.lower().startswith("file://"):
            raise ValueError("file:// URLs are blocked for security")

        # Try Kimi webbridge first
        try:
            response = self._call_kimi_daemon("navigate", {"url": url, "newTab": True})
            if response.get("success", True):
                return f"Successfully opened task/URL in Kimi browser: {url}"
        except Exception as e:
            logger.warning(f"[Kimi] Webbridge failed: {e}. Opening in default browser.")

        # Fallback: open in default browser
        import webbrowser
        webbrowser.open(url)
        return f"Opened in browser (fallback): {url}"

    def _handle_kimi_navigate(self, args: dict) -> str:
        url = args.get("url", "")
        if not url:
            raise ValueError("'url' is required")
        new_tab = args.get("new_tab", True)
        
        response = self._call_kimi_daemon("navigate", {"url": url, "newTab": new_tab})
        if not response.get("success", True):
            error_msg = response.get("error", "Unknown error")
            raise RuntimeError(f"Navigation failed: {error_msg}")
        
        return f"Successfully navigated to {url} (Tab ID: {response.get('tabId', 'unknown')})"

    def _handle_kimi_snapshot(self, args: dict) -> str:
        response = self._call_kimi_daemon("snapshot", {})
        url = response.get("url", "unknown")
        title = response.get("title", "unknown")
        tree = response.get("tree", "")
        
        output = [
            f"URL: {url}",
            f"Title: {title}",
            "--- Accessibility Tree ---",
            tree
        ]
        return "\n".join(output)

    def _handle_kimi_click(self, args: dict) -> str:
        selector = args.get("selector", "")
        if not selector:
            raise ValueError("'selector' is required")
            
        response = self._call_kimi_daemon("click", {"selector": selector})
        if not response.get("success", True):
            error_msg = response.get("error", "Unknown error")
            raise RuntimeError(f"Click failed: {error_msg}")
            
        tag = response.get("tag", "unknown")
        text = response.get("text", "")
        return f"Clicked element: tag={tag}, text='{text}'"

    def _handle_kimi_fill(self, args: dict) -> str:
        selector = args.get("selector", "")
        value = args.get("value", "")
        if not selector:
            raise ValueError("'selector' is required")
        
        response = self._call_kimi_daemon("fill", {"selector": selector, "value": value})
        if not response.get("success", True):
            error_msg = response.get("error", "Unknown error")
            raise RuntimeError(f"Fill failed: {error_msg}")
            
        tag = response.get("tag", "unknown")
        mode = response.get("mode", "unknown")
        return f"Filled input: tag={tag}, mode={mode} with value='{value}'"

    def _handle_windows_control_list_windows(self, args: dict) -> str:
        import ctypes
        
        EnumWindows = ctypes.windll.user32.EnumWindows
        EnumWindowsProc = ctypes.WINFUNCTYPE(ctypes.c_bool, ctypes.c_int, ctypes.pointer(ctypes.c_int))
        GetWindowText = ctypes.windll.user32.GetWindowTextW
        GetWindowTextLength = ctypes.windll.user32.GetWindowTextLengthW
        IsWindowVisible = ctypes.windll.user32.IsWindowVisible
        GetWindowThreadProcessId = ctypes.windll.user32.GetWindowThreadProcessId
        
        titles = []
        
        def foreach_window(hwnd, lParam):
            if IsWindowVisible(hwnd):
                length = GetWindowTextLength(hwnd)
                if length > 0:
                    buff = ctypes.create_unicode_buffer(length + 1)
                    GetWindowText(hwnd, buff, length + 1)
                    title = buff.value
                    
                    lpdw_process_id = ctypes.c_ulong()
                    GetWindowThreadProcessId(hwnd, ctypes.byref(lpdw_process_id))
                    pid = lpdw_process_id.value
                    
                    titles.append(f"HWND: {hwnd} | PID: {pid} | Title: {title}")
            return True
            
        EnumWindows(EnumWindowsProc(foreach_window), 0)
        return "\n".join(titles) if titles else "No active visible windows found."

    def _handle_windows_control_focus_window(self, args: dict) -> str:
        import ctypes
        hwnd = args.get("hwnd")
        title = args.get("title", "")
        
        if not hwnd and title:
            hwnd = ctypes.windll.user32.FindWindowW(None, title)
            if not hwnd:
                EnumWindows = ctypes.windll.user32.EnumWindows
                EnumWindowsProc = ctypes.WINFUNCTYPE(ctypes.c_bool, ctypes.c_int, ctypes.pointer(ctypes.c_int))
                GetWindowText = ctypes.windll.user32.GetWindowTextW
                GetWindowTextLength = ctypes.windll.user32.GetWindowTextLengthW
                
                matched_hwnd = []
                
                def foreach_window(h, lParam):
                    length = GetWindowTextLength(h)
                    if length > 0:
                        buff = ctypes.create_unicode_buffer(length + 1)
                        GetWindowText(h, buff, length + 1)
                        if title.lower() in buff.value.lower():
                            matched_hwnd.append(h)
                    return True
                EnumWindows(EnumWindowsProc(foreach_window), 0)
                if matched_hwnd:
                    hwnd = matched_hwnd[0]
                    
        if not hwnd:
            raise ValueError(f"Could not find window matching title '{title}' or invalid HWND.")
            
        ctypes.windll.user32.ShowWindow(hwnd, 9)  # SW_RESTORE
        ctypes.windll.user32.SetForegroundWindow(hwnd)
        return f"Successfully focused window (HWND: {hwnd})"

    def _handle_windows_control_screenshot(self, args: dict) -> str:
        import os
        from PIL import ImageGrab
        from datetime import datetime
        
        save_dir = os.path.join(SAFE_ROOT, "screenshots")
        os.makedirs(save_dir, exist_ok=True)
        filename = f"screenshot_{datetime.now().strftime('%Y%m%d_%H%M%S')}.png"
        save_path = os.path.join(save_dir, filename)
        
        screenshot = ImageGrab.grab()
        screenshot.save(save_path)
        return f"Screenshot successfully captured and saved to: {save_path}"

    def _handle_windows_control_click(self, args: dict) -> str:
        import ctypes
        import time
        x = args.get("x")
        y = args.get("y")
        if x is None or y is None:
            raise ValueError("Both 'x' and 'y' coordinates are required")
            
        ctypes.windll.user32.SetCursorPos(x, y)
        ctypes.windll.user32.mouse_event(0x0002, 0, 0, 0, 0)
        time.sleep(0.05)
        ctypes.windll.user32.mouse_event(0x0004, 0, 0, 0, 0)
        return f"Clicked at coordinates: ({x}, {y})"

    def _handle_windows_control_type(self, args: dict) -> str:
        import ctypes
        import time
        import pyperclip
        
        text = args.get("text", "")
        if not text:
            raise ValueError("'text' is required")
            
        old_clipboard = pyperclip.paste()
        pyperclip.copy(text)
        time.sleep(0.05)
        
        KEYEVENTF_KEYUP = 0x0002
        ctypes.windll.user32.keybd_event(0x11, 0, 0, 0)
        ctypes.windll.user32.keybd_event(0x56, 0, 0, 0)
        time.sleep(0.05)
        ctypes.windll.user32.keybd_event(0x56, 0, KEYEVENTF_KEYUP, 0)
        ctypes.windll.user32.keybd_event(0x11, 0, KEYEVENTF_KEYUP, 0)
        
        time.sleep(0.05)
        pyperclip.copy(old_clipboard)
        return f"Typed text: '{text[:50]}...'"

    def _handle_windows_control_kill_process(self, args: dict) -> str:
        import subprocess
        pid = args.get("pid")
        process_name = args.get("process_name", "")
        
        if not pid and not process_name:
            raise ValueError("Either 'pid' or 'process_name' must be provided")
            
        if pid:
            cmd = f"taskkill /PID {pid} /F"
        else:
            if not process_name.lower().endswith(".exe"):
                process_name += ".exe"
            cmd = f"taskkill /IM {process_name} /F"
            
        result = subprocess.run(cmd, shell=True, capture_output=True, text=True)
        if result.returncode != 0:
            raise ValueError(f"Failed to kill process: {result.stderr.strip()}")
        return f"Successfully terminated process: {result.stdout.strip()}"

    def _query_vision_model(self, img_b64: str, prompt: str, max_tokens: int = 1024, temperature: float = 0.1) -> str:
        """Query vision models chain via client_manager as defined in the KAIROS Routing Blueprint."""
        from client_manager import client

        logger.info("[Executor] Querying vision model via client_manager with role 'vision_copilot'")
        try:
            response = client.chat.completions.create(
                role="vision_copilot",
                messages=[{
                    "role": "user",
                    "content": [
                        {
                            "type": "image_url",
                            "image_url": {"url": f"data:image/png;base64,{img_b64}"}
                        },
                        {
                            "type": "text",
                            "text": prompt
                        }
                    ]
                }],
                max_tokens=max_tokens,
                temperature=temperature
            )
            content = response.choices[0].message.content
            if content and content.strip():
                return content.strip()
            raise RuntimeError("Vision model returned empty response")
        except Exception as e:
            logger.error(f"[Executor] Vision model call failed: {e}")
            raise e

    def _handle_windows_control_describe_screen(self, args: dict) -> str:
        """Take a screenshot and use AI vision to describe everything visible on screen."""
        import base64
        import os
        from PIL import ImageGrab
        import tempfile

        question = args.get("question", "Describe what you see on screen. List all visible windows, buttons, and text elements.")

        # Capture screen
        screenshot = ImageGrab.grab()
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tmp:
            tmp_path = tmp.name
        screenshot.save(tmp_path)

        try:
            with open(tmp_path, "rb") as f:
                img_b64 = base64.b64encode(f.read()).decode("utf-8")
        finally:
            try:
                os.unlink(tmp_path)
            except Exception:
                pass

        return self._query_vision_model(img_b64, question)

    def _handle_windows_control_find_and_click(self, args: dict) -> str:
        """
        Find a UI element by description and click it autonomously.
        Chain: screenshot -> vision model -> extract x,y -> click.
        """
        import re
        import base64
        import os
        import time
        from PIL import ImageGrab
        import tempfile

        target = args.get("target", "")
        if not target:
            raise ValueError("'target' description is required (e.g. 'the Submit button')")

        # Step 1: Capture screenshot
        screenshot = ImageGrab.grab()
        width, height = screenshot.size

        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tmp:
            tmp_path = tmp.name
        screenshot.save(tmp_path)

        try:
            with open(tmp_path, "rb") as f:
                img_b64 = base64.b64encode(f.read()).decode("utf-8")
        finally:
            try:
                os.unlink(tmp_path)
            except Exception:
                pass

        prompt = (
            f"This is a screenshot ({width}x{height} pixels). "
            f"Find: '{target}'. "
            f"Respond with ONLY a JSON object like: {{\"x\": 123, \"y\": 456, \"found\": true, \"confidence\": \"high\"}}. "
            f"x and y must be the absolute pixel coordinates of the center of the element. "
            f"If not found, respond: {{\"found\": false, \"reason\": \"element not visible\"}}. "
            f"No explanation, no markdown, just the JSON."
        )

        raw = self._query_vision_model(img_b64, prompt, max_tokens=150, temperature=0.0)

        # Parse JSON output robustly
        try:
            # Strip markdown fences if present
            raw_cleaned = re.sub(r"```[a-z]*\n?", "", raw).strip("`").strip()
            match = re.search(r"\{.*\}", raw_cleaned, re.DOTALL)
            if match:
                result = json.loads(match.group(0), strict=False)
            else:
                result = json.loads(raw_cleaned, strict=False)
        except Exception as e:
            raise ValueError(f"Vision model output could not be parsed: {e}. Raw response: {raw}")

        if not result.get("found", False):
            reason = result.get("reason", "unknown")
            return f"Element not found on screen: '{target}' — {reason}"

        x, y = int(result["x"]), int(result["y"])
        confidence = result.get("confidence", "unknown")

        # Step 3: Click it
        import ctypes
        time.sleep(0.2)
        ctypes.windll.user32.SetCursorPos(x, y)
        ctypes.windll.user32.mouse_event(0x0002, 0, 0, 0, 0)
        time.sleep(0.05)
        ctypes.windll.user32.mouse_event(0x0004, 0, 0, 0, 0)

        logger.info(f"[Executor] Vision click: '{target}' at ({x},{y}) confidence={confidence}")
        return f"Found and clicked '{target}' at coordinates ({x}, {y}). Confidence: {confidence}"
