"""
services.py — Start/stop control for local services Jarvis depends on.

Only Ollama and Kimi webbridge are local processes that can be toggled.
Composio/cloud tools have no local server — their status is connection
status only, reported but not toggleable here.
"""

import subprocess
import logging
import os
import requests
import sys
import socket

logger = logging.getLogger(__name__)

KIMI_BIN = os.path.expanduser(r"~\.kimi-webbridge\bin\kimi-webbridge.exe")

import time

_status_cache = {}

def _get_cached_status(key: str, check_func, ttl: float = 5.0) -> bool:
    now = time.time()
    if key in _status_cache:
        val, ts = _status_cache[key]
        if now - ts < ttl:
            return val
    val = check_func()
    _status_cache[key] = (val, now)
    return val

def _invalidate_cache(key: str):
    if key in _status_cache:
        del _status_cache[key]


def ollama_status() -> bool:
    return _get_cached_status("ollama", _ollama_status_raw)


def _ollama_status_raw() -> bool:
    try:
        r = requests.get("http://localhost:11434/api/tags", timeout=2)
        return r.status_code == 200
    except Exception:
        return False


def ollama_start() -> str:
    if ollama_status():
        return "Ollama already running"
    try:
        subprocess.Popen(
            ["ollama", "serve"],
            creationflags=0x08000000
        )
        _invalidate_cache("ollama")
        return "Ollama starting..."
    except Exception as e:
        return f"Failed to start Ollama: {e}"


def ollama_stop() -> str:
    try:
        subprocess.run(
            ["taskkill", "/IM", "ollama.exe", "/F"],
            capture_output=True,
            creationflags=0x08000000
        )
        _invalidate_cache("ollama")
        return "Ollama stopped"
    except Exception as e:
        return f"Failed to stop Ollama: {e}"


def kimi_status() -> bool:
    return _get_cached_status("kimi", _kimi_status_raw)


def _kimi_status_raw() -> bool:
    try:
        result = subprocess.run(
            [KIMI_BIN, "status"],
            capture_output=True,
            text=True,
            timeout=5,
            creationflags=0x08000000
        )
        try:
            import json
            data = json.loads(result.stdout)
            # If the HTTP probe failed but PID file exists, the daemon is dead/stuck
            if "probe failed" in data.get("note", "").lower():
                logger.warning("[Services] Kimi WebBridge stuck state detected. Cleaning up stale PID file.")
                pid_file = os.path.expanduser(r"~\.kimi-webbridge\daemon.pid")
                if os.path.exists(pid_file):
                    try:
                        os.remove(pid_file)
                    except Exception as e:
                        logger.error(f"[Services] Failed to remove stuck Kimi PID file: {e}")
                return False

            return data.get("running") is True or data.get("online") is True
        except Exception:
            stdout_lower = result.stdout.lower()
            if '"running":false' in stdout_lower.replace(" ", ""):
                return False
            return "running" in stdout_lower or "online" in stdout_lower
    except Exception:
        return False


def kimi_start() -> str:
    if kimi_status():
        return "Kimi WebBridge already running"
    
    # Pre-flight PID file cleanup in case kimi_status didn't catch it
    pid_file = os.path.expanduser(r"~\.kimi-webbridge\daemon.pid")
    if os.path.exists(pid_file):
        try:
            os.remove(pid_file)
            logger.info("[Services] Removed stale daemon.pid file before starting")
        except Exception as e:
            logger.error(f"[Services] Failed to remove stale daemon.pid: {e}")

    try:
        subprocess.run(
            [KIMI_BIN, "start"],
            capture_output=True,
            timeout=10,
            creationflags=0x08000000
        )
        _invalidate_cache("kimi")
        return "Kimi WebBridge starting..."
    except Exception as e:
        return f"Failed to start Kimi: {e}"


def kimi_stop() -> str:
    try:
        subprocess.run(
            [KIMI_BIN, "stop"],
            capture_output=True,
            timeout=10,
            creationflags=0x08000000
        )
        _invalidate_cache("kimi")
        return "Kimi WebBridge stopped"
    except Exception as e:
        return f"Failed to stop Kimi: {e}"


_windows_control_enabled = False


def windows_control_status() -> bool:
    return _get_cached_status("windows_control", _windows_control_status_raw)


def _windows_control_status_raw() -> bool:
    global _windows_control_enabled
    return _windows_control_enabled


def windows_control_start() -> str:
    global _windows_control_enabled
    if _windows_control_enabled:
        return "Windows Control already enabled"
    _windows_control_enabled = True
    _invalidate_cache("windows_control")
    return "Windows Control enabled"


def windows_control_stop() -> str:
    global _windows_control_enabled
    if not _windows_control_enabled:
        return "Windows Control is not enabled"
    _windows_control_enabled = False
    _invalidate_cache("windows_control")
    return "Windows Control disabled"


def mcpilot_status() -> bool:
    return _get_cached_status("mcpilot", _mcpilot_status_raw)


def _mcpilot_status_raw() -> bool:
    try:
        import urllib.request
        import json
        with urllib.request.urlopen("http://127.0.0.1:7878/health", timeout=2) as r:
            if r.status == 200:
                data = json.loads(r.read().decode("utf-8"))
                return data.get("status") == "ok"
    except Exception:
        pass
    return False


def mcpilot_start() -> str:
    if mcpilot_status():
        return "MCPilot already running"
    try:
        vbs_path = os.path.expanduser(r"~\OneDrive\Documents\Utils~\StartMCPilot.vbs")
        if os.path.exists(vbs_path):
            subprocess.Popen(
                ["wscript.exe", vbs_path],
                creationflags=0x08000000
            )
            _invalidate_cache("mcpilot")
            return "MCPilot starting via VBScript..."
        else:
            mcp_dir = os.path.expanduser(r"~\OneDrive\Documents\Utils~\MCPilot")
            js_path = os.path.join(mcp_dir, "mcpilot-v2.cjs")
            if os.path.exists(js_path):
                env = os.environ.copy()
                env["MCPILOT_TOKEN"] = "mcpilot-secret-2024"
                subprocess.Popen(
                    ["node", js_path, "--http", "--port", "7878"],
                    env=env,
                    creationflags=0x08000000
                )
                _invalidate_cache("mcpilot")
                return "MCPilot starting via node fallback..."
            return "Failed to find MCPilot start scripts"
    except Exception as e:
        return f"Failed to start MCPilot: {e}"


def mcpilot_stop() -> str:
    try:
        cmd = ["powershell", "-NoProfile", "-Command",
               "Get-CimInstance Win32_Process -Filter \"CommandLine like '%mcpilot%' and Name <> 'powershell.exe' and Name <> 'pwsh.exe'\" | ForEach-Object { Stop-Process -Id `$_.ProcessId -Force }"]
        subprocess.run(cmd, creationflags=0x08000000)
        subprocess.run(["cmd", "/c", "taskkill", "/f", "/im", "ngrok.exe"], creationflags=0x08000000)
        _invalidate_cache("mcpilot")
        return "MCPilot stopped"
    except Exception as e:
        return f"Failed to stop MCPilot: {e}"


def get_all_service_status() -> dict:
    return {
        "ollama": {"running": ollama_status(), "toggleable": True},
        "kimi": {"running": kimi_status(), "toggleable": True},
        "windows_control": {"running": windows_control_status(), "toggleable": True},
        "mcpilot": {"running": mcpilot_status(), "toggleable": True},
    }
