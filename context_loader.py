import os
import logging
import platform
import shutil
import json
from dotenv import load_dotenv

# Try importing psutil
try:
    import psutil
    PSUTIL_AVAILABLE = True
except ImportError:
    PSUTIL_AVAILABLE = False

load_dotenv()
logger = logging.getLogger(__name__)

def get_system_info() -> str:
    """Retrieve OS, CPU, RAM, and storage configuration info."""
    try:
        # OS info
        os_name = platform.system()
        os_release = platform.release()
        os_version = platform.version()
        os_str = f"{os_name} {os_release} (Version {os_version})"

        # CPU info
        cpu_name = platform.processor() or "Unknown"
        if PSUTIL_AVAILABLE:
            cpu_phys = psutil.cpu_count(logical=False) or 0
            cpu_logic = psutil.cpu_count(logical=True) or 0
            cpu_str = f"{cpu_name} ({cpu_phys} physical cores, {cpu_logic} logical cores)"
        else:
            cpu_str = f"{cpu_name} (Physical core info requires psutil)"

        # Memory info
        if PSUTIL_AVAILABLE:
            mem = psutil.virtual_memory()
            total_ram_gb = mem.total / (1024 ** 3)
            avail_ram_gb = mem.available / (1024 ** 3)
            ram_str = f"{total_ram_gb:.2f} GB (Available: {avail_ram_gb:.2f} GB)"
        else:
            total_ram_gb = 8.0 # Fallback default
            avail_ram_gb = 4.0
            ram_str = "Unavailable (requires psutil)"

        # Storage info
        usage = shutil.disk_usage("C:\\")
        total_disk_gb = usage.total / (1024 ** 3)
        free_disk_gb = usage.free / (1024 ** 3)
        disk_str = f"C:\\ drive (Total: {total_disk_gb:.1f} GB, Free: {free_disk_gb:.1f} GB)"

        sys_ctx = (
            "\n\n## 🖥️ SYSTEM HARDWARE & CONFIGURATION\n"
            f"- **OS:** {os_str}\n"
            f"- **CPU:** {cpu_str}\n"
            f"- **Total RAM:** {ram_str}\n"
            f"- **Disk Storage:** {disk_str}\n"
        )

        # Safety warnings for low memory
        if PSUTIL_AVAILABLE:
            if total_ram_gb < 8.0:
                sys_ctx += (
                    "\n> [!WARNING]\n"
                    "> **Low System RAM Alert:** The host system has less than 8GB of total RAM. "
                    "Limit complex subagent chains and parallel processes to prevent Out-Of-Memory paging slows.\n"
                )
            elif avail_ram_gb < 1.0:
                sys_ctx += (
                    "\n> [!WARNING]\n"
                    "> **Low Available Memory Alert:** The available system RAM is critically low (< 1GB). "
                    "Ensure lightweight executions and close unnecessary background applications.\n"
                )

        return sys_ctx
    except Exception as e:
        logger.error(f"[ContextLoader] Error gathering system info: {e}")
        return "\n\n## 🖥️ SYSTEM HARDWARE & CONFIGURATION\n- Error retrieving hardware metrics.\n"

def get_mcp_config_status() -> str:
    """Read the mcp_config.json file to list configured MCP servers and active command targets."""
    mcp_ctx = "\n\n## 🔌 ACTIVE IDE MCP SERVERS & SERVICES\n"
    
    # 1. Parse mcp_config.json
    try:
        home_dir = os.path.expanduser("~")
        mcp_config_path = os.path.join(home_dir, ".gemini", "antigravity-ide", "mcp_config.json")
        
        if os.path.exists(mcp_config_path):
            with open(mcp_config_path, "r", encoding="utf-8") as f:
                config_data = json.load(f)
            
            servers = config_data.get("mcpServers", {})
            if servers:
                mcp_ctx += "The following Model Context Protocol (MCP) servers are currently configured in your IDE environment:\n"
                for s_name, s_conf in servers.items():
                    cmd = s_conf.get("command")
                    args = s_conf.get("args", [])
                    url = s_conf.get("serverUrl")
                    
                    if cmd:
                        args_str = f" {' '.join(args)}" if args else ""
                        exists_str = " (Verified on disk)" if os.path.exists(cmd) else " (Executable not found on disk)"
                        mcp_ctx += f"- **{s_name}**: Command line execution `\"{cmd}\"{args_str}`{exists_str}\n"
                    elif url:
                        mcp_ctx += f"- **{s_name}**: HTTP SSE Server connection at `{url}`\n"
                    else:
                        mcp_ctx += f"- **{s_name}**: Unknown connection scheme\n"
            else:
                mcp_ctx += "No external MCP servers declared in `mcp_config.json`.\n"
        else:
            mcp_ctx += f"MCP configuration file not found at `{mcp_config_path}`.\n"
    except Exception as e:
        logger.error(f"[ContextLoader] Error parsing mcp_config.json: {e}")
        mcp_ctx += "Failed to query IDE mcp_config.json.\n"
        
    # 2. Query dynamic status of KAIROS local toggleable services
    try:
        import services
        status = services.get_all_service_status()
        mcp_ctx += "\nLocal toggleable helper service integrations:\n"
        for s_id, s_info in status.items():
            run_str = "RUNNING" if s_info.get("running") else "OFFLINE"
            mcp_ctx += f"- **{s_info.get('name', s_id)}** (Status: {run_str})\n"
    except Exception as e:
        logger.error(f"[ContextLoader] Error listing local services: {e}")
        
    return mcp_ctx

def load_context() -> str:
    """
    Load personal context from context.md in the workspace,
    and dynamically append currently connected hardware, MCP servers, and Composio connectors.
    """
    # 1. Read context.md
    cwd_path = os.path.join(os.getcwd(), "context.md")
    dir_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "context.md")
    path = cwd_path if os.path.exists(cwd_path) else dir_path
    
    base_context = ""
    if os.path.exists(path):
        try:
            with open(path, "r", encoding="utf-8") as f:
                base_context = f.read().strip()
        except Exception as e:
            logger.error(f"[ContextLoader] Error reading context file: {e}")
            
    # Load custom instructions if configured
    try:
        custom_instructions = load_custom_instructions()
        if custom_instructions:
            base_context += f"\n\n## 📋 USER CUSTOM INSTRUCTIONS\n{custom_instructions}\n"
    except Exception as e:
        logger.error(f"[ContextLoader] Error loading custom instructions: {e}")
            
    # 2. Query Composio for active connectors
    composio_key = os.environ.get("COMPOSIO_API_KEY", "")
    dynamic_status = "\n\n## 🛠️ DYNAMICALLY CONNECTED COMPOSIO CONNECTORS (RUNTIME STATUS)\n"
    
    if composio_key:
        try:
            from composio import Composio
            client = Composio(api_key=composio_key)
            accounts = client.connected_accounts.list()
            active_toolkits = list({a.toolkit.slug for a in accounts.items if a.status in ("ACTIVE", "active") and a.toolkit and a.toolkit.slug})
            
            if active_toolkits:
                dynamic_status += "The following connectors are currently active and their tools are fully loaded and usable:\n"
                for tk in active_toolkits:
                    dynamic_status += f"- **{tk}** (Active)\n"
            else:
                dynamic_status += "No active connectors authorized yet. Go to your dashboard or console to connect apps like Gmail, Slack, etc.\n"
        except Exception as e:
            logger.warning(f"[ContextLoader] Failed to query connected accounts: {e}")
            dynamic_status += "Composio is configured, but failed to retrieve active connectors at runtime.\n"
    else:
        dynamic_status += "Composio API key is not configured in `.env`. Cloud connectors are unavailable.\n"
        
    # 3. Append hardware details and MCP configuration specifications
    hardware_status = get_system_info()
    mcp_status = get_mcp_config_status()
        
    return base_context + dynamic_status + hardware_status + mcp_status

CONTEXT_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "context.md")
CUSTOM_INSTRUCTIONS_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "custom_instructions.md")

def load_custom_instructions() -> str:
    """Load user-editable custom instructions (settings panel)."""
    try:
        with open(CUSTOM_INSTRUCTIONS_FILE, "r", encoding="utf-8") as f:
            return f.read().strip()
    except FileNotFoundError:
        return ""

def save_custom_instructions(content: str):
    """Save custom instructions from settings panel."""
    with open(CUSTOM_INSTRUCTIONS_FILE, "w", encoding="utf-8") as f:
        f.write(content)

def save_context(content: str):
    """Save edited context.md from settings panel."""
    with open(CONTEXT_FILE, "w", encoding="utf-8") as f:
        f.write(content)


