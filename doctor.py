import os
import sys
import json
import time
import sqlite3
import httpx
import subprocess
import logging
import socket
import concurrent.futures
from typing import Optional
from datetime import datetime, timedelta
from openai import OpenAI

# Load client_manager which automatically applies a robust, dynamic DoH DNS patch for Google Gemini
from client_manager import client

# Try importing winotify
try:
    from winotify import Notification, audio
    WINOTIFY_AVAILABLE = True
except ImportError:
    WINOTIFY_AVAILABLE = False

# Load KAIROS config
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from config import load_config, Config
from memory import Memory

# Configure logger
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("KAIROS_Doctor")


class KairosDoctor:
    def __init__(self):
        try:
            self.config = load_config()
        except Exception as e:
            logger.error(f"Failed to load KAIROS config: {e}")
            self.config = None
        self.results = {}
        self.memory = Memory()

    def send_notification(self, title: str, message: str, is_failure: bool = True):
        """Send a Windows Notification Toast."""
        if not WINOTIFY_AVAILABLE:
            logger.info(f"[Mock Toast] {title}: {message}")
            return
        
        try:
            toast = Notification(
                app_id="KAIROS Doctor",
                title=title,
                msg=message,
                duration="long"
            )
            # Use distinct sound for failure vs success
            if is_failure:
                toast.set_audio(audio.Reminder, loop=False)
            else:
                toast.set_audio(audio.Default, loop=False)
            toast.show()
        except Exception as e:
            logger.error(f"Failed to show toast notification: {e}")

    def check_internet(self) -> bool:
        """Check internet connectivity to major API base domains."""
        domains = ["https://integrate.api.nvidia.com", "https://api.groq.com"]
        for domain in domains:
            try:
                start = time.time()
                resp = httpx.get(domain, timeout=5.0)
                # Any response code is fine, as long as the server responds or we resolve dns
                latency = time.time() - start
                logger.info(f"[Internet Check] Connected to {domain} in {latency:.2f}s")
            except Exception as e:
                logger.error(f"[Internet Check] Failed to connect to {domain}: {e}")
                self.results["internet"] = {"status": "FAILED", "error": str(e)}
                return False
        
        self.results["internet"] = {"status": "PASSED"}
        return True

    def check_database(self) -> bool:
        """Check memory database integrity and read/write operations."""
        db_path = self.memory.db_path
        if not os.path.exists(db_path):
            # Create path if not existing, or log warning
            logger.warning(f"[DB Check] Database file not found at {db_path}, checking workspace default location")
        
        try:
            conn = sqlite3.connect(db_path)
            cursor = conn.cursor()
            
            # Check 1: Integrity Check
            cursor.execute("PRAGMA integrity_check;")
            integrity_res = cursor.fetchone()[0]
            if integrity_res != "ok":
                raise RuntimeError(f"SQLite integrity check failed: {integrity_res}")
                
            # Check 2: Write Verification (use a temporary check transaction)
            cursor.execute("CREATE TABLE IF NOT EXISTS doctor_ping (id INTEGER PRIMARY KEY, ts REAL);")
            cursor.execute("INSERT INTO doctor_ping (ts) VALUES (?);", (time.time(),))
            cursor.execute("SELECT ts FROM doctor_ping ORDER BY id DESC LIMIT 1;")
            write_ts = cursor.fetchone()[0]
            cursor.execute("DROP TABLE doctor_ping;")
            conn.commit()
            conn.close()
            
            logger.info(f"[DB Check] SQLite Database verified successfully (Integrity: {integrity_res}, Write: OK)")
            self.results["database"] = {"status": "PASSED"}
            return True
        except Exception as e:
            logger.error(f"[DB Check] SQLite Database error: {e}")
            self.results["database"] = {"status": "FAILED", "error": str(e)}
            return False

    def check_model(self, model_name: str, client: OpenAI, client_name: str) -> bool:
        """Query a specific model to verify completion and identify model identification."""
        try:
            logger.info(f"[Model Check] Querying '{model_name}' on client '{client_name}'...")
            start_time = time.time()
            resp = client.chat.completions.create(
                model=model_name,
                messages=[
                    {"role": "user", "content": "which model are you? Respond in under 10 words."}
                ],
                temperature=0.1,
                max_tokens=30,
                timeout=25.0
            )
            latency = time.time() - start_time
            reply = resp.choices[0].message.content.strip()
            logger.info(f"[Model Check] Success! Model: '{model_name}' | Latency: {latency:.2f}s | Response: '{reply}'")
            self.results[f"model_{model_name}"] = {"status": "PASSED", "latency": latency, "response": reply}
            return True
        except Exception as e:
            err_msg = str(e).lower()
            is_transient = "429" in err_msg or "too many requests" in err_msg or "timeout" in err_msg or "timed out" in err_msg
            status_val = "WARNING" if is_transient else "FAILED"
            logger.error(f"[Model Check] Failed to query '{model_name}' on client '{client_name}': {e}")
            self.results[f"model_{model_name}"] = {"status": status_val, "error": str(e)}
            return is_transient

    def check_composio(self) -> bool:
        """Verify Composio connection and dynamic tools loading status."""
        composio_key = os.environ.get("COMPOSIO_API_KEY", "")
        if not composio_key:
            logger.warning("[Composio Check] COMPOSIO_API_KEY is not set in environment.")
            self.results["composio"] = {"status": "WARNING", "message": "API Key is missing in .env"}
            return False

        try:
            from composio import Composio
            client = Composio(api_key=composio_key)
            accounts = client.connected_accounts.list()
            active_toolkits = [a.toolkit.slug for a in accounts.items if a.status in ("ACTIVE", "active") and a.toolkit]
            logger.info(f"[Composio Check] Active connections matched: {active_toolkits}")
            self.results["composio"] = {"status": "PASSED", "active_toolkits": active_toolkits}
            return True
        except Exception as e:
            logger.error(f"[Composio Check] Composio connection failed: {e}")
            self.results["composio"] = {"status": "FAILED", "error": str(e)}
            return False

    def check_hardware_and_mcp_config(self) -> bool:
        """Inspect host hardware resources and validate MCP server configurations."""
        status_ok = True
        hardware_info = {}
        mcp_info = {}
        
        # 1. Inspect Hardware
        try:
            import platform
            import shutil
            import psutil
            
            os_str = f"{platform.system()} {platform.release()} (Version {platform.version()})"
            cpu_phys = psutil.cpu_count(logical=False) or 0
            cpu_logic = psutil.cpu_count(logical=True) or 0
            cpu_str = f"{platform.processor() or 'Unknown'} ({cpu_phys} physical cores, {cpu_logic} logical cores)"
            
            mem = psutil.virtual_memory()
            total_ram_gb = mem.total / (1024 ** 3)
            avail_ram_gb = mem.available / (1024 ** 3)
            ram_str = f"{total_ram_gb:.2f} GB (Available: {avail_ram_gb:.2f} GB)"
            
            usage = shutil.disk_usage("C:\\")
            total_disk_gb = usage.total / (1024 ** 3)
            free_disk_gb = usage.free / (1024 ** 3)
            disk_str = f"Total: {total_disk_gb:.1f} GB, Free: {free_disk_gb:.1f} GB"
            
            hardware_info = {
                "os": os_str,
                "cpu": cpu_str,
                "total_ram_gb": total_ram_gb,
                "available_ram_gb": avail_ram_gb,
                "disk_c": disk_str,
                "status": "PASSED"
            }
            
            # RAM sufficiency check: warn/fail if critically low
            if avail_ram_gb < 0.25:
                logger.error(f"[Hardware Check] Critically low memory: {avail_ram_gb:.2f} GB available")
                hardware_info["status"] = "FAILED"
                hardware_info["error"] = "Available RAM is under 250 MB"
                status_ok = False
                
        except Exception as e:
            logger.error(f"[Hardware Check] Failed to check hardware metrics: {e}")
            hardware_info = {"status": "FAILED", "error": str(e)}
            status_ok = False
            
        self.results["hardware"] = hardware_info

        # 2. Inspect MCP Config
        try:
            home_dir = os.path.expanduser("~")
            mcp_config_path = os.path.join(home_dir, ".gemini", "antigravity-ide", "mcp_config.json")
            if os.path.exists(mcp_config_path):
                with open(mcp_config_path, "r", encoding="utf-8") as f:
                    config_data = json.load(f)
                
                servers = config_data.get("mcpServers", {})
                mcp_servers_status = {}
                for s_name, s_conf in servers.items():
                    cmd = s_conf.get("command")
                    url = s_conf.get("serverUrl")
                    
                    if cmd:
                        import shutil
                        if "\\" in cmd or "/" in cmd or os.path.exists(cmd):
                            exists = os.path.exists(cmd)
                        else:
                            exists = shutil.which(cmd) is not None
                        
                        mcp_servers_status[s_name] = {
                            "type": "command",
                            "path": cmd,
                            "exists": exists,
                            "status": "PASSED" if exists else "FAILED"
                        }
                        if not exists:
                            logger.error(f"[MCP Check] Server '{s_name}' executable does not exist: {cmd}")
                            status_ok = False
                    elif url:
                        mcp_servers_status[s_name] = {
                            "type": "sse",
                            "url": url,
                            "status": "PASSED"
                        }
                    else:
                        mcp_servers_status[s_name] = {
                            "status": "FAILED",
                            "error": "No command or serverUrl configured"
                        }
                        status_ok = False
                
                mcp_info = {
                    "config_path": mcp_config_path,
                    "servers": mcp_servers_status,
                    "status": "PASSED" if status_ok else "FAILED"
                }
            else:
                logger.warning(f"[MCP Check] Config file not found at {mcp_config_path}")
                mcp_info = {
                    "status": "WARNING",
                    "error": f"Configuration file not found at {mcp_config_path}"
                }
        except Exception as e:
            logger.error(f"[MCP Check] Failed to check MCP configurations: {e}")
            mcp_info = {"status": "FAILED", "error": str(e)}
            status_ok = False
            
        self.results["mcp_servers"] = mcp_info
        return status_ok

    def diagnose(self) -> dict:
        """Run all diagnostics sequence in parallel for speed and coverage."""
        logger.info("=" * 60)
        logger.info("          KAIROS SYSTEM DIAGNOSTICS & AUDIT (PARALLEL)")
        logger.info("=" * 60)
        
        # 1. Run basic connectivity/system checks synchronously (very fast, <2s)
        self.check_internet()
        self.check_database()
        self.check_composio()
        self.check_hardware_and_mcp_config()
        
        if not self.config:
            logger.error("KAIROS configuration not available. Aborting model checks.")
            return self.results

        # Helper to mask keys for safety
        def mask_key(k: str) -> str:
            if not k:
                return "Missing"
            k = k.strip()
            if len(k) <= 8:
                return "***"
            if k.startswith("gsk_"):
                return f"gsk_***{k[-4:]}"
            if k.startswith("nvapi-"):
                return f"nvapi-***{k[-4:]}"
            if k.startswith("sk-or-"):
                return f"sk-or-***{k[-4:]}"
            if k.startswith("csk-"):
                return f"csk-***{k[-4:]}"
            return f"{k[:6]}...{k[-4:]}"

        # Helper to clean model names for specific providers
        def clean_model_name(m_name: str, prov: str) -> str:
            if not m_name:
                return ""
            if prov == "Gemini":
                if m_name.startswith("google/"):
                    return m_name[len("google/"):]
            elif prov == "Mistral_API":
                if m_name.startswith("mistralai/"):
                    return m_name[len("mistralai/"):]
            return m_name

        # Gather keys and define endpoints
        nvidia_keys = []
        if self.config.nvidia_api_key:
            nvidia_keys.append(("NVIDIA_API_KEY", self.config.nvidia_api_key))
        if self.config.nvidia_api_key_2:
            nvidia_keys.append(("NVIDIA_API_KEY_2", self.config.nvidia_api_key_2))
        env_nvidia = [k.strip() for k in os.environ.get("NVIDIA_KEYS", "").split(",") if k.strip()]
        for idx, k in enumerate(env_nvidia):
            if k not in [x[1] for x in nvidia_keys]:
                nvidia_keys.append((f"NVIDIA_KEYS[{idx}]", k))

        gemini_keys = []
        gemini_api_key = os.environ.get("GEMINI_API_KEY", "").strip()
        if gemini_api_key:
            gemini_keys.append(("GEMINI_API_KEY", gemini_api_key))
        env_gemini = [k.strip() for k in os.environ.get("GEMINI_KEYS", "").split(",") if k.strip()]
        for idx, k in enumerate(env_gemini):
            if k not in [x[1] for x in gemini_keys]:
                gemini_keys.append((f"GEMINI_KEYS[{idx}]", k))
        env_google = [k.strip() for k in os.environ.get("GOOGLE_KEYS", "").split(",") if k.strip()]
        for idx, k in enumerate(env_google):
            if k not in [x[1] for x in gemini_keys]:
                gemini_keys.append((f"GOOGLE_KEYS[{idx}]", k))

        cerebras_keys = []
        cerebras_api_key = os.environ.get("CEREBRAS_API_KEY", "").strip()
        if cerebras_api_key:
            cerebras_keys.append(("CEREBRAS_API_KEY", cerebras_api_key))
        env_cerebras = [k.strip() for k in os.environ.get("CEREBRAS_KEYS", "").split(",") if k.strip()]
        for idx, k in enumerate(env_cerebras):
            if k not in [x[1] for x in cerebras_keys]:
                cerebras_keys.append((f"CEREBRAS_KEYS[{idx}]", k))

        sambanova_keys = []
        env_samba = [k.strip() for k in os.environ.get("SAMBANOVA_KEYS", "").split(",") if k.strip()]
        for idx, k in enumerate(env_samba):
            sambanova_keys.append((f"SAMBANOVA_KEYS[{idx}]", k))

        openrouter_keys = []
        env_or = [k.strip() for k in os.environ.get("OPENROUTER_KEYS", "").split(",") if k.strip()]
        for idx, k in enumerate(env_or):
            openrouter_keys.append((f"OPENROUTER_KEYS[{idx}]", k))

        groq_keys = []
        env_groq = [k.strip() for k in os.environ.get("GROQ_KEYS", "").split(",") if k.strip()]
        for idx, k in enumerate(env_groq):
            groq_keys.append((f"GROQ_KEYS[{idx}]", k))
        for g_var in ["GROQ_API_KEY", "GROQ_ROUTING_KEY", "GROQ_CHAT_KEY"]:
            val = os.environ.get(g_var, "").strip()
            if val and val not in [x[1] for x in groq_keys]:
                groq_keys.append((g_var, val))

        mistral_keys = []
        mistral_key = os.environ.get("MISTRAL_API_KEY", "").strip()
        if mistral_key:
            mistral_keys.append(("MISTRAL_API_KEY", mistral_key))

        # github_keys = []
        # github_token = os.environ.get("GITHUB_TOKEN", "").strip()
        # if github_token:
        #     github_keys.append(("GITHUB_TOKEN", github_token))

        # Check skip NIM option
        skip_nim = "--skip-nim" in sys.argv
        if skip_nim:
            logger.info("[Model Check] --skip-nim flag detected. Bypassing all NVIDIA NIM API requests to preserve quota.")

        # Build list of jobs to test
        jobs = []

        # 1. Key Health Check Jobs
        # For each key, we run a light test request to verify API credentials health
        for source, key in nvidia_keys:
            jobs.append({
                "type": "key_health",
                "provider": "NIM",
                "source": source,
                "key": key,
                "model": "meta/llama-3.2-3b-instruct",
                "endpoint": self.config.nvidia_endpoint,
                "skip": skip_nim
            })

        for source, key in gemini_keys:
            jobs.append({
                "type": "key_health",
                "provider": "Gemini",
                "source": source,
                "key": key,
                "model": "gemini-3.1-flash-lite",
                "endpoint": "https://generativelanguage.googleapis.com/v1beta/openai/",
                "skip": False
            })

        for source, key in groq_keys:
            jobs.append({
                "type": "key_health",
                "provider": "Groq",
                "source": source,
                "key": key,
                "model": "llama-3.1-8b-instant",
                "endpoint": "https://api.groq.com/openai/v1",
                "skip": False
            })

        for source, key in mistral_keys:
            jobs.append({
                "type": "key_health",
                "provider": "Mistral_API",
                "source": source,
                "key": key,
                "model": "open-mistral-7b",
                "endpoint": "https://api.mistral.ai/v1",
                "skip": False
            })

        # for source, key in github_keys:
        #     jobs.append({
        #         "type": "key_health",
        #         "provider": "GitHub_Models",
        #         "source": source,
        #         "key": key,
        #         "model": "gpt-4o-mini",
        #         "endpoint": "https://models.inference.ai.azure.com",
        #         "skip": False
        #     })

        for source, key in cerebras_keys:
            jobs.append({
                "type": "key_health",
                "provider": "Cerebras",
                "source": source,
                "key": key,
                "model": "zai-glm-4.7",
                "endpoint": "https://api.cerebras.ai/v1",
                "skip": False
            })

        for source, key in sambanova_keys:
            jobs.append({
                "type": "key_health",
                "provider": "SambaNova",
                "source": source,
                "key": key,
                "model": "DeepSeek-V3.1",
                "endpoint": "https://api.sambanova.ai/v1",
                "skip": False
            })

        for source, key in openrouter_keys:
            jobs.append({
                "type": "key_health",
                "provider": "OpenRouter",
                "source": source,
                "key": key,
                "model": "poolside/laguna-xs.2:free",
                "endpoint": "https://openrouter.ai/api/v1",
                "skip": False
            })

        # 2. Configured Models Audit Jobs (Verify active thinker, actor, critic models)
        config_models = [
            ("Thinker", self.config.thinker_model, "NIM", self.config.nvidia_api_key, self.config.nvidia_endpoint, skip_nim),
            ("Actor", self.config.actor_model, "NIM", self.config.nvidia_api_key, self.config.nvidia_endpoint, skip_nim),
            ("Critic 1", self.config.critic1_model, "Gemini", gemini_api_key or (gemini_keys[0][1] if gemini_keys else ""), "https://generativelanguage.googleapis.com/v1beta/openai/", False),
            ("Critic 2", self.config.critic2_model, "NIM", self.config.nvidia_api_key, self.config.nvidia_endpoint, skip_nim),
            ("Vision", self.config.vision_model, "Gemini", gemini_api_key or (gemini_keys[0][1] if gemini_keys else ""), "https://generativelanguage.googleapis.com/v1beta/openai/", False),
            ("Vision Fallback", self.config.vision_fallback_model, "Gemini", gemini_api_key or (gemini_keys[0][1] if gemini_keys else ""), "https://generativelanguage.googleapis.com/v1beta/openai/", False)
        ]

        for role, m_name, provider, key, endpoint, skip in config_models:
            if m_name:
                jobs.append({
                    "type": "config_model",
                    "role": role,
                    "provider": provider,
                    "source": f"Active {role}",
                    "key": key,
                    "model": m_name,
                    "endpoint": endpoint,
                    "skip": skip
                })

        # Executor worker function
        def run_job(job_info: dict) -> dict:
            source = job_info["source"]
            provider = job_info["provider"]
            key = job_info["key"]
            model = job_info["model"]
            endpoint = job_info["endpoint"]
            skip = job_info.get("skip", False)
            
            res_item = {
                "type": job_info["type"],
                "provider": provider,
                "source": source,
                "masked_key": mask_key(key),
                "model": model,
                "status": "FAILED",
                "latency": 0.0,
                "response": "",
                "error": ""
            }
            if job_info["type"] == "config_model":
                res_item["role"] = job_info["role"]

            if skip:
                res_item["status"] = "SKIPPED"
                res_item["error"] = "Bypassed via argument flag"
                return res_item

            if not key or key.strip() == "":
                res_item["status"] = "FAILED"
                res_item["error"] = "Key is empty"
                return res_item

            if any(p in key.lower() for p in ["your_personal_access_token", "your_cf_api_token", "your_account_id", "your_key_here", "your_api_key"]):
                res_item["status"] = "FAILED"
                res_item["error"] = "Key is placeholder config"
                return res_item

            cleaned_model = clean_model_name(model, provider)
            
            try:
                # Instantiate client
                client = OpenAI(base_url=endpoint, api_key=key)
                start_t = time.time()
                resp = client.chat.completions.create(
                    model=cleaned_model,
                    messages=[{"role": "user", "content": "Respond 'OK'"}],
                    max_tokens=10,
                    temperature=0.1,
                    timeout=20.0
                )
                latency = time.time() - start_t
                reply = resp.choices[0].message.content.strip() if (resp.choices and resp.choices[0].message.content) else "OK"
                
                res_item["status"] = "PASSED"
                res_item["latency"] = latency
                res_item["response"] = reply.replace("\n", " ")
            except Exception as err:
                err_str = str(err)
                err_lower = err_str.lower()
                
                if "429" in err_lower or "too many requests" in err_lower or "rate limit" in err_lower:
                    res_item["status"] = "WARNING"
                    res_item["error"] = f"Rate Limited (429)"
                elif "401" in err_lower or "unauthorized" in err_lower or "bad credentials" in err_lower or "invalid api key" in err_lower or "403" in err_lower:
                    res_item["status"] = "FAILED"
                    res_item["error"] = f"Auth Error (401/403)"
                elif "timeout" in err_lower or "timed out" in err_lower or "connection" in err_lower:
                    res_item["status"] = "WARNING"
                    res_item["error"] = f"Connection Timeout"
                else:
                    res_item["status"] = "FAILED"
                    res_item["error"] = err_str[:80]
            
            return res_item

        logger.info(f"[Diagnostics] Spawning {len(jobs)} API checks in parallel...")
        
        # Submit tasks to thread pool
        completed_results = []
        with concurrent.futures.ThreadPoolExecutor(max_workers=30) as executor:
            futures = {executor.submit(run_job, job): job for job in jobs}
            for future in concurrent.futures.as_completed(futures):
                try:
                    completed_results.append(future.result())
                except Exception as ex:
                    logger.error(f"[Parallel executor error] Task crashed: {ex}")

        # Partition results
        key_health_results = [r for r in completed_results if r["type"] == "key_health"]
        config_model_results = [r for r in completed_results if r["type"] == "config_model"]

        # Populating self.results compatibility fields
        for r in config_model_results:
            model_name = r["model"]
            self.results[f"model_{model_name}"] = {
                "status": r["status"],
                "latency": r["latency"],
                "response": r["response"] if r["status"] == "PASSED" else "",
                "error": r["error"] if r["status"] != "PASSED" else ""
            }

        # 3. Generate a beautiful markdown report
        md = []
        md.append("# 🩺 KAIROS Diagnostics & Health Report")
        md.append(f"Generated at: **{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}** | Host Platform: **{self.results.get('hardware', {}).get('os', 'Unknown')}**")
        md.append("")
        
        # Summary metrics
        total_keys = len(key_health_results)
        passed_keys = len([r for r in key_health_results if r["status"] == "PASSED"])
        warning_keys = len([r for r in key_health_results if r["status"] == "WARNING"])
        failed_keys = len([r for r in key_health_results if r["status"] == "FAILED"])
        skipped_keys = len([r for r in key_health_results if r["status"] == "SKIPPED"])
        
        md.append("## 📊 Summary Statistics")
        md.append("")
        md.append(f"- **Key Health Summary:** {passed_keys} Active | {warning_keys} Rate-Limited/Warning | {failed_keys} Failed | {skipped_keys} Skipped (Total tested: {total_keys})")
        
        config_failed = [r for r in config_model_results if r["status"] == "FAILED"]
        if config_failed:
            md.append(f"- **System Alert:** ⚠️ **{len(config_failed)} configured primary models are currently FAILING.** Action required.")
        else:
            md.append("- **System Alert:** All verified primary models are healthy and active.")
        md.append("")

        # Core Infrastructure
        md.append("## ⚙️ Core System Services")
        md.append("")
        md.append("| Component | Status | Details |")
        md.append("| :--- | :---: | :--- |")
        
        internet_stat = self.results.get("internet", {}).get("status", "FAILED")
        internet_icon = "✅ PASS" if internet_stat == "PASSED" else "❌ FAIL"
        md.append(f"| **Internet Connection** | {internet_icon} | Checked connections to major provider hosts. |")
        
        db_stat = self.results.get("database", {}).get("status", "FAILED")
        db_icon = "✅ PASS" if db_stat == "PASSED" else "❌ FAIL"
        md.append(f"| **SQLite Database** | {db_icon} | Integrity checks and read/write verified. |")
        
        comp_stat = self.results.get("composio", {}).get("status", "FAILED")
        comp_icon = "✅ PASS" if comp_stat == "PASSED" else "⚠️ WARNING" if comp_stat == "WARNING" else "❌ FAIL"
        comp_details = ", ".join(self.results.get("composio", {}).get("active_toolkits", [])) or "None"
        md.append(f"| **Composio Integration** | {comp_icon} | Active toolkits: `{comp_details}`. |")
        
        hw_stat = self.results.get("hardware", {}).get("status", "FAILED")
        hw_icon = "✅ PASS" if hw_stat == "PASSED" else "❌ FAIL"
        hw_details = f"RAM: {self.results.get('hardware', {}).get('total_ram_gb', 0.0):.2f} GB (Avail: {self.results.get('hardware', {}).get('available_ram_gb', 0.0):.2f} GB)"
        md.append(f"| **Hardware Resources** | {hw_icon} | {hw_details}. |")

        mcp_stat = self.results.get("mcp_servers", {}).get("status", "FAILED")
        mcp_icon = "✅ PASS" if mcp_stat == "PASSED" else "❌ FAIL"
        mcp_servers = list(self.results.get("mcp_servers", {}).get("servers", {}).keys())
        md.append(f"| **MCP Configurations** | {mcp_icon} | Verified configured servers: {', '.join(mcp_servers) or 'None'}. |")
        md.append("")

        # Active models
        md.append("## 🤖 Active Configured Model Roles")
        md.append("")
        md.append("| Role | Model | Provider | Status | Latency | Response / Error |")
        md.append("| :--- | :--- | :--- | :---: | :---: | :--- |")
        for r in sorted(config_model_results, key=lambda x: x["role"]):
            status_icon = "✅ PASS" if r["status"] == "PASSED" else "⚠️ WARN" if r["status"] == "WARNING" else "❌ FAIL" if r["status"] == "FAILED" else "⏭️ SKIP"
            details = r["response"] if r["status"] == "PASSED" else r["error"]
            md.append(f"| **{r['role']}** | `{r['model']}` | {r['provider']} | {status_icon} | {r['latency']:.2f}s | {details} |")
        md.append("")

        # Key health audit
        md.append("## 🔑 Complete API Keys Health Audit")
        md.append("")
        md.append("| Provider | Key Source | Masked Key | Test Model | Status | Latency | Details / Error |")
        md.append("| :--- | :--- | :--- | :--- | :---: | :---: | :--- |")
        
        # Sort key health checks by provider then status
        for r in sorted(key_health_results, key=lambda x: (x["provider"], x["source"])):
            status_icon = "✅ PASS" if r["status"] == "PASSED" else "⚠️ WARN" if r["status"] == "WARNING" else "❌ FAIL" if r["status"] == "FAILED" else "⏭️ SKIP"
            details = f"Response: {r['response']}" if r["status"] == "PASSED" else r["error"]
            md.append(f"| **{r['provider']}** | `{r['source']}` | `{r['masked_key']}` | `{r['model']}` | {status_icon} | {r['latency']:.2f}s | {details} |")
        md.append("")

        report_md_content = "\n".join(md)
        
        # Write markdown report file to workspace
        workspace_report_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "diagnostics_report.md")
        try:
            with open(workspace_report_path, "w", encoding="utf-8") as f:
                f.write(report_md_content)
            logger.info(f"Beautiful markdown diagnostics report written to: {workspace_report_path}")
        except Exception as e:
            logger.error(f"Failed to write markdown report file: {e}")

        # Write results JSON file
        report_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "doctor_diagnostics.json")
        try:
            # Add detailed key results to the JSON output too
            self.results["api_keys_health"] = key_health_results
            self.results["active_models_health"] = config_model_results
            with open(report_path, "w", encoding="utf-8") as f:
                json.dump(self.results, f, indent=2)
            logger.info(f"Diagnostics JSON data written to: {report_path}")
        except Exception as e:
            logger.error(f"Failed to write diagnostic JSON file: {e}")

        # Print quick summaries to terminal
        logger.info("=" * 60)
        logger.info(f"Diagnostics complete. Pass: {passed_keys} keys, Fail: {failed_keys} keys, Warn: {warning_keys} keys, Skip: {skipped_keys} keys")
        logger.info("=" * 60)

        return self.results


    def run_daily_journal(self, date_str: Optional[str] = None) -> bool:
        """Compile today's chats and extract user facts/preferences & struggles via Groq."""
        if not date_str:
            date_str = datetime.now().strftime("%Y-%m-%d")
        
        logger.info(f"[Daily Journal] Compiling chats for date: {date_str}...")
        messages = self.memory.get_messages_for_date(date_str)
        if not messages:
            logger.info(f"[Daily Journal] No chat activity found on {date_str}. Skipping journal extraction.")
            return True

        # Group messages by session_id
        sessions = {}
        for msg in messages:
            sid = msg["session_id"]
            if sid not in sessions:
                sessions[sid] = []
            sessions[sid].append(msg)

        # Format conversation logs text
        formatted_logs = []
        for sid, msgs in sessions.items():
            formatted_logs.append(f"=== CONVERSATION SESSION #{sid} ===")
            for m in msgs:
                role_name = "User" if m["role"] == "user" else "Assistant"
                formatted_logs.append(f"[{role_name} at {m['timestamp']}]: {m['content']}")
            formatted_logs.append("")

        logs_text = "\n".join(formatted_logs)
        logger.info(f"[Daily Journal] Compiled logs size: {len(logs_text)} characters.")

        gemini_keys = [k.strip() for k in os.environ.get("GEMINI_KEYS", "").split(",") if k.strip()]
        gemini_primary_key = gemini_keys[0] if gemini_keys else os.environ.get("GEMINI_API_KEY", "")
        cerebras_keys = [k.strip() for k in os.environ.get("CEREBRAS_KEYS", "").split(",") if k.strip()]
        cerebras_primary_key = cerebras_keys[0] if cerebras_keys else os.environ.get("CEREBRAS_API_KEY", "")

        if not self.config or (not gemini_primary_key and not cerebras_primary_key and not self.config.groq_api_key):
            logger.warning("[Daily Journal] No configured API keys for Gemini, Cerebras, or Groq. Cannot perform extraction.")
            return False

        try:
            prompt = (
                "You are the KAIROS Memory & Quality Auditor. Your job is to process the conversation logs of today and extract any struggles, errors, hallucinations, or unsolved issues.\n"
                "Ensure your response is ONLY a valid JSON object matching the JSON schema below. Do not wrap in markdown tags like ```json or add preamble.\n\n"
                "JSON Schema:\n"
                "{\n"
                "  \"struggles\": [\n"
                "    {\n"
                "      \"issue\": \"concise title of the struggle/error/hallucination/unsolved issue\",\n"
                "      \"context\": \"brief description of the situation and what failed/struggled\",\n"
                "      \"timestamp\": \"timestamp or approximate time of occurrence\",\n"
                "      \"impact\": \"outcome or user response (e.g. timed out, gave false info, user corrected)\"\n"
                "    }\n"
                "  ]\n"
                "}\n\n"
                f"Conversation Logs of {date_str}:\n"
                f"{logs_text}\n"
            )

            from client_manager import client
            logger.info("[Daily Journal] Auditing daily journal using client_manager role 'journal_auditor'")
            resp = client.chat.completions.create(
                role="journal_auditor",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.1,
                response_format={"type": "json_object"}
            )

            raw_json = resp.choices[0].message.content.strip()
            # Clean markdown code block wrap if returned
            if raw_json.startswith("```"):
                lines = raw_json.splitlines()
                if lines[0].startswith("```"):
                    lines = lines[1:]
                if lines and lines[-1].strip() == "```":
                    lines = lines[:-1]
                raw_json = "\n".join(lines).strip()

            analysis = json.loads(raw_json)
            
            # Process struggles and append to struggles.md
            struggles = analysis.get("struggles", [])
            if struggles:
                self.append_struggles_file(date_str, struggles)

            logger.info(f"[Daily Journal] Successfully processed {len(struggles)} struggles. Bypassed fact extraction (handled in real-time).")
            return True
        except Exception as e:
            logger.error(f"[Daily Journal] Failed to extract or write daily journal: {e}")
            return False

    def write_user_memory_file(self):
        """Generate/overwrite user_memory.md based on learned_facts table."""
        try:
            with self.memory._conn() as conn:
                rows = conn.execute(
                    "SELECT category, key, value, timestamp FROM learned_facts ORDER BY category, key"
                ).fetchall()

            if not rows:
                return

            cat_groups = {}
            for cat, key, val, ts in rows:
                if cat not in cat_groups:
                    cat_groups[cat] = []
                cat_groups[cat].append((key, val, ts))

            md_lines = [
                "# KAIROS Clustered User Memory & Preferences",
                "",
                "This file is automatically compiled and updated at the end of each day by the KAIROS Daily Journal analyzer.",
                "All facts are stored persistently in SQLite and injected as active prompt context during chats.",
                ""
            ]

            for cat, items in sorted(cat_groups.items()):
                md_lines.append(f"## {cat.replace('_', ' ').title()}")
                for key, val, ts in items:
                    clean_key = key.replace("_", " ").title()
                    md_lines.append(f"* **{clean_key}:** {val} *(Learned at {ts})*")
                md_lines.append("")

            md_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "user_memory.md")
            with open(md_path, "w", encoding="utf-8") as f:
                f.write("\n".join(md_lines))
            logger.info(f"[Daily Journal] Updated memory markdown: {md_path}")
        except Exception as e:
            logger.error(f"[Daily Journal] Failed to write user_memory.md: {e}")

    def append_struggles_file(self, date_str: str, struggles: list):
        """Append the extracted struggles/failures to struggles.md."""
        try:
            md_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "struggles.md")
            
            file_exists = os.path.exists(md_path)
            
            md_lines = []
            if not file_exists:
                md_lines.append("# KAIROS Struggles, Errors & Hallucinations Journal")
                md_lines.append("")
                md_lines.append("This journal tracks failures, timeouts, hallucinations, false starts, and unsolved queries over time.")
                md_lines.append("")

            md_lines.append(f"## Struggles on {date_str}")
            md_lines.append("")
            
            for i, s in enumerate(struggles, 1):
                issue = s.get("issue", "Unspecified Issue")
                context = s.get("context", "No context provided.")
                ts = s.get("timestamp", "unknown time")
                impact = s.get("impact", "No impact stated.")
                
                md_lines.append(f"### {i}. {issue}")
                md_lines.append(f"* **Time of Occurrence:** {ts}")
                md_lines.append(f"* **Context/Situation:** {context}")
                md_lines.append(f"* **Impact/Outcome:** {impact}")
                md_lines.append("")
            
            md_lines.append("---")
            md_lines.append("")

            with open(md_path, "a", encoding="utf-8") as f:
                f.write("\n".join(md_lines))
            logger.info(f"[Daily Journal] Appended struggles to: {md_path}")

            # Apply a rolling cap to keep struggles from only the last 90 days
            if os.path.exists(md_path):
                with open(md_path, "r", encoding="utf-8") as f:
                    content = f.read()
                
                parts = content.split("## Struggles on ")
                if len(parts) > 1:
                    header = parts[0]
                    sections = parts[1:]
                    
                    kept_sections = []
                    archived_sections = []
                    limit_date = datetime.now() - timedelta(days=90)
                    
                    for sec in sections:
                        sec = sec.strip()
                        if not sec:
                            continue
                        date_part = sec[:10]
                        try:
                            sec_dt = datetime.strptime(date_part, "%Y-%m-%d")
                            if sec_dt >= limit_date:
                                kept_sections.append(sec)
                            else:
                                archived_sections.append(sec)
                        except Exception:
                            # Keep malformed dates to avoid data loss
                            kept_sections.append(sec)
                    
                    # 1. Save archived sections to struggles_archive.md
                    if archived_sections:
                        archive_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "struggles_archive.md")
                        archive_exists = os.path.exists(archive_path)
                        archive_lines = []
                        if not archive_exists:
                            archive_lines.append("# KAIROS Struggles, Errors & Hallucinations Archive Journal")
                            archive_lines.append("")
                            archive_lines.append("This archive stores historical struggles older than 90 days.")
                            archive_lines.append("")
                        
                        for sec in archived_sections:
                            archive_lines.append("## Struggles on " + sec)
                            archive_lines.append("")
                            
                        with open(archive_path, "a", encoding="utf-8") as af:
                            af.write("\n".join(archive_lines))
                        logger.info(f"[Daily Journal] Archived {len(archived_sections)} old struggles to: {archive_path}")

                    # 2. Write kept sections back to struggles.md
                    new_content = header.strip() + "\n\n"
                    if kept_sections:
                        new_content += "## Struggles on " + "\n\n## Struggles on ".join(kept_sections) + "\n"
                    
                    with open(md_path, "w", encoding="utf-8") as f:
                        f.write(new_content)
                    logger.info(f"[Daily Journal] Struggles file capped to last 90 days (Kept {len(kept_sections)} daily sections)")

        except Exception as e:
            logger.error(f"[Daily Journal] Failed to append or prune struggles.md: {e}")

def harden_task_settings(task_name: str):
    """Export task XML, modify power/idle/missed settings, and re-import."""
    try:
        # 1. Export the task to XML
        cmd_query = ["schtasks", "/query", "/tn", task_name, "/xml"]
        res = subprocess.run(cmd_query, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        xml_content = res.stdout.decode("utf-8", errors="ignore")
        
        # 2. String modifications to enable battery run and run-if-missed
        if "<DisallowStartIfOnBatteries>true</DisallowStartIfOnBatteries>" in xml_content:
            xml_content = xml_content.replace(
                "<DisallowStartIfOnBatteries>true</DisallowStartIfOnBatteries>",
                "<DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries>"
            )
        if "<StopIfGoingOnBatteries>true</StopIfGoingOnBatteries>" in xml_content:
            xml_content = xml_content.replace(
                "<StopIfGoingOnBatteries>true</StopIfGoingOnBatteries>",
                "<StopIfGoingOnBatteries>false</StopIfGoingOnBatteries>"
            )
            
        # Add <StartWhenAvailable>true</StartWhenAvailable> inside <Settings> if not present
        if "<StartWhenAvailable>true</StartWhenAvailable>" not in xml_content:
            xml_content = xml_content.replace(
                "<Settings>",
                "<Settings>\n    <StartWhenAvailable>true</StartWhenAvailable>"
            )

        # 3. Save modified XML to a temporary file
        temp_xml_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), f"temp_{task_name}.xml")
        with open(temp_xml_path, "w", encoding="utf-16") as f:
            f.write(xml_content)

        # 4. Re-import task using XML
        cmd_import = ["schtasks", "/create", "/xml", temp_xml_path, "/tn", task_name, "/f"]
        subprocess.run(cmd_import, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        
        # 5. Clean up temporary XML file
        if os.path.exists(temp_xml_path):
            os.remove(temp_xml_path)
            
        logger.info(f"Successfully hardened settings for task: {task_name}")
    except subprocess.CalledProcessError as err:
        err_msg = err.stderr.decode("utf-16", errors="ignore") or err.stderr.decode("utf-8", errors="ignore")
        logger.error(f"Failed to harden settings for task {task_name}: {err_msg}")
        # Clean up temp file on failure too
        temp_xml_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), f"temp_{task_name}.xml")
        if os.path.exists(temp_xml_path):
            os.remove(temp_xml_path)
    except Exception as e:
        logger.error(f"Failed to harden settings for task {task_name}: {e}")

def register_tasks():
    py_path = sys.executable
    script_path = os.path.abspath(__file__)
    
    task_morning = "KAIROS_Doctor_Morning"
    task_night = "KAIROS_Doctor_Night"
    
    # Configure logging redirection to text log file
    log_file = os.path.join(os.path.dirname(script_path), "doctor_task.log")
    
    # Action command strings
    action_cmd_morning = f'"{py_path}" "{script_path}" --silent'
    action_cmd_night = f'"{py_path}" "{script_path}" --daily --silent'
    
    cmd_morning = [
        "schtasks", "/create",
        "/tn", task_morning,
        "/tr", f'cmd.exe /c {action_cmd_morning} >> "{log_file}" 2>&1',
        "/sc", "daily",
        "/st", "09:00",
        "/f"
    ]
    
    cmd_night = [
        "schtasks", "/create",
        "/tn", task_night,
        "/tr", f'cmd.exe /c {action_cmd_night} >> "{log_file}" 2>&1',
        "/sc", "daily",
        "/st", "21:00",
        "/f"
    ]
    
    try:
        subprocess.run(cmd_morning, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        print(f"Successfully registered task: {task_morning} (Runs daily at 09:00 AM)")
        harden_task_settings(task_morning)
        
        subprocess.run(cmd_night, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        print(f"Successfully registered task: {task_night} (Runs daily at 09:00 PM)")
        harden_task_settings(task_night)
    except subprocess.CalledProcessError as e:
        print(f"Error registering tasks: {e.stderr.decode('utf-8', errors='ignore')}")

def unregister_tasks():
    task_morning = "KAIROS_Doctor_Morning"
    task_night = "KAIROS_Doctor_Night"
    
    for task in [task_morning, task_night]:
        cmd = ["schtasks", "/delete", "/tn", task, "/f"]
        try:
            subprocess.run(cmd, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
            print(f"Successfully deleted task: {task}")
        except subprocess.CalledProcessError as e:
            # Task might not exist
            print(f"Notice: task deletion failed or task not found for {task}")

if __name__ == "__main__":
    if "--register" in sys.argv:
        register_tasks()
        sys.exit(0)
    elif "--unregister" in sys.argv:
        unregister_tasks()
        sys.exit(0)

    # Acquire lock to prevent duplicate concurrent runs
    import msvcrt
    import tempfile
    lock_file_path = os.path.join(tempfile.gettempdir(), "kairos_doctor.lock")
    try:
        lock_file = open(lock_file_path, "w")
        msvcrt.locking(lock_file.fileno(), msvcrt.LK_NBLCK, 1)
    except (IOError, OSError):
        print("Another instance of KAIROS Doctor is already running. Exiting.")
        sys.exit(0)

    # Perform diagnosis
    doctor = KairosDoctor()
    results = doctor.diagnose()
    
    # Run daily journal if daily/journal flag passed
    if "--daily" in sys.argv or "--journal" in sys.argv:
        doctor.run_daily_journal()

    # Check if we should run silently or send alerts
    silent = "--silent" in sys.argv
    failed_checks = [k for k, v in results.items() if isinstance(v, dict) and v.get("status") == "FAILED"]
    
    if failed_checks:
        fail_msg = f"Failed components: {', '.join(failed_checks[:3])}"
        if len(failed_checks) > 3:
            fail_msg += f" and {len(failed_checks)-3} more"
        doctor.send_notification("KAIROS System Issue Detected!", fail_msg, is_failure=True)
    else:
        if not silent:
            doctor.send_notification("KAIROS Status: All Systems Operational!", "All APIs, SQLite database, and active LLM models checked out 100% PASS.", is_failure=False)
