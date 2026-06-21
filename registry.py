"""
registry.py — Single source of truth for all tool definitions.

To add a new tool:
  1. Add its definition to TOOLS dict below
  2. Register its executor handler in executor.py

Tool format follows OpenAI/MCP standard JSON schema.
"""

# ─── Tool Definitions ────────────────────────────────────────────────────────

TOOLS: dict[str, dict] = {

    # ── Messaging ──────────────────────────────────────────────────────────
    "send_message": {
        "type": "function",
        "function": {
            "name": "send_message",
            "description": "Send a text message to a contact by name or phone number.",
            "parameters": {
                "type": "object",
                "properties": {
                    "contact": {
                        "type": "string",
                        "description": "Name or phone number of the recipient (e.g. 'Mom', '+91XXXXXXXXXX')"
                    },
                    "message": {
                        "type": "string",
                        "description": "The message content to send"
                    }
                },
                "required": ["contact", "message"]
            }
        }
    },

    "read_messages": {
        "type": "function",
        "function": {
            "name": "read_messages",
            "description": "Read recent messages from a contact.",
            "parameters": {
                "type": "object",
                "properties": {
                    "contact": {
                        "type": "string",
                        "description": "Name or phone number of the contact"
                    },
                    "limit": {
                        "type": "integer",
                        "description": "Number of recent messages to retrieve. Default 5.",
                        "default": 5
                    }
                },
                "required": ["contact"]
            }
        }
    },

    # ── File System ─────────────────────────────────────────────────────────
    "read_file": {
        "type": "function",
        "function": {
            "name": "read_file",
            "description": "Read the contents of a file on the local system.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {
                        "type": "string",
                        "description": "Absolute or relative path to the file"
                    }
                },
                "required": ["path"]
            }
        }
    },

    "write_file": {
        "type": "function",
        "function": {
            "name": "write_file",
            "description": "Write or overwrite content to a file.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {
                        "type": "string",
                        "description": "Path to the file to write"
                    },
                    "content": {
                        "type": "string",
                        "description": "Content to write to the file"
                    }
                },
                "required": ["path", "content"]
            }
        }
    },

    "list_files": {
        "type": "function",
        "function": {
            "name": "list_files",
            "description": "List files and folders in a directory.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {
                        "type": "string",
                        "description": "Directory path to list. Defaults to current directory.",
                        "default": "."
                    }
                },
                "required": []
            }
        }
    },

    # ── System / Windows ────────────────────────────────────────────────────
    "run_command": {
        "type": "function",
        "function": {
            "name": "run_command",
            "description": "Run a shell command on the Windows system and return output.",
            "parameters": {
                "type": "object",
                "properties": {
                    "command": {
                        "type": "string",
                        "description": "The shell command to execute"
                    }
                },
                "required": ["command"]
            }
        }
    },

    "open_application": {
        "type": "function",
        "function": {
            "name": "open_application",
            "description": "Open an application on Windows by name.",
            "parameters": {
                "type": "object",
                "properties": {
                    "app_name": {
                        "type": "string",
                        "description": "Name of the application to open (e.g. 'Chrome', 'Notepad', 'Spotify')"
                    }
                },
                "required": ["app_name"]
            }
        }
    },

    # ── Web ─────────────────────────────────────────────────────────────────
    "web_search": {
        "type": "function",
        "function": {
            "name": "web_search",
            "description": "Search the web and return results.",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {
                        "type": "string",
                        "description": "The search query"
                    },
                    "num_results": {
                        "type": "integer",
                        "description": "Number of results to return. Default 5.",
                        "default": 5
                    }
                },
                "required": ["query"]
            }
        }
    },

    "scrape_web_page": {
        "type": "function",
        "function": {
            "name": "scrape_web_page",
            "description": "Extract the complete clean main text content (Markdown format) from a webpage URL.",
            "parameters": {
                "type": "object",
                "properties": {
                    "url": {
                        "type": "string",
                        "description": "The absolute HTTP or HTTPS URL of the webpage to scrape"
                    }
                },
                "required": ["url"]
            }
        }
    },

    "open_url": {
        "type": "function",
        "function": {
            "name": "open_url",
            "description": "Open a URL in the default web browser.",
            "parameters": {
                "type": "object",
                "properties": {
                    "url": {
                        "type": "string",
                        "description": "The URL to open"
                    }
                },
                "required": ["url"]
            }
        }
    },

    # ── Calendar / Reminders ────────────────────────────────────────────────
    "set_reminder": {
        "type": "function",
        "function": {
            "name": "set_reminder",
            "description": "Set a reminder for a specific time.",
            "parameters": {
                "type": "object",
                "properties": {
                    "title": {
                        "type": "string",
                        "description": "What to be reminded about"
                    },
                    "time": {
                        "type": "string",
                        "description": "When to remind (e.g. '3pm today', '2026-06-05 15:00')"
                    }
                },
                "required": ["title", "time"]
            }
        }
    },

    "get_clipboard": {
        "type": "function",
        "function": {
            "name": "get_clipboard",
            "description": "Read the current contents of the Windows clipboard.",
            "parameters": {"type": "object", "properties": {}, "required": []}
        }
    },

    "set_clipboard": {
        "type": "function",
        "function": {
            "name": "set_clipboard",
            "description": "Write text to the Windows clipboard.",
            "parameters": {
                "type": "object",
                "properties": {
                    "content": {"type": "string", "description": "Text to copy to clipboard"}
                },
                "required": ["content"]
            }
        }
    },

    # ── Kimi WebBridge Browser Control ──────────────────────────────────────
    "kimi_navigate": {
        "type": "function",
        "function": {
            "name": "kimi_navigate",
            "description": "Navigate the user's real browser to a specified URL.",
            "parameters": {
                "type": "object",
                "properties": {
                    "url": {
                        "type": "string",
                        "description": "The URL to open/navigate to (e.g., 'https://www.google.com')"
                    },
                    "new_tab": {
                        "type": "boolean",
                        "description": "Whether to open the URL in a new tab. Default is true.",
                        "default": True
                    }
                },
                "required": ["url"]
            }
        }
    },

    "kimi_snapshot": {
        "type": "function",
        "function": {
            "name": "kimi_snapshot",
            "description": "Take a semantic text snapshot of the active page's accessibility tree, allowing the model to read what is currently displayed on the browser page.",
            "parameters": {
                "type": "object",
                "properties": {},
                "required": []
            }
        }
    },

    "kimi_click": {
        "type": "function",
        "function": {
            "name": "kimi_click",
            "description": "Click an interactive element (button, link, input) on the active browser page.",
            "parameters": {
                "type": "object",
                "properties": {
                    "selector": {
                        "type": "string",
                        "description": "The accessibility reference (e.g., '@e12') or CSS selector to click"
                    }
                },
                "required": ["selector"]
            }
        }
    },

    "kimi_fill": {
        "type": "function",
        "function": {
            "name": "kimi_fill",
            "description": "Type text into an input, textarea, or search field on the active browser page.",
            "parameters": {
                "type": "object",
                "properties": {
                    "selector": {
                        "type": "string",
                        "description": "The accessibility reference (e.g., '@e12') or CSS selector of the input field"
                    },
                    "value": {
                        "type": "string",
                        "description": "The text value to type/fill into the field"
                    }
                },
                "required": ["selector", "value"]
            }
        }
    },

    # ── Gmail Tools ──────────────────────────────────────────────────────────
    "send_email": {
        "type": "function",
        "function": {
            "name": "send_email",
            "description": "Send an email via Gmail.",
            "parameters": {
                "type": "object",
                "properties": {
                    "to":      {"type": "string", "description": "Recipient email address"},
                    "subject": {"type": "string", "description": "Email subject line"},
                    "body":    {"type": "string", "description": "Email body content"}
                },
                "required": ["to", "subject", "body"]
            }
        }
    },

    "read_emails": {
        "type": "function",
        "function": {
            "name": "read_emails",
            "description": "Fetch recent emails from Gmail inbox.",
            "parameters": {
                "type": "object",
                "properties": {
                    "limit": {"type": "integer", "description": "Number of emails to fetch. Default 5.", "default": 5},
                    "label": {"type": "string", "description": "Gmail label to read from. Default INBOX.", "default": "INBOX"}
                },
                "required": []
            }
        }
    },

    "search_emails": {
        "type": "function",
        "function": {
            "name": "search_emails",
            "description": "Search Gmail using a query string (e.g. 'from:boss subject:meeting').",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "description": "Gmail search query"}
                },
                "required": ["query"]
            }
        }
    },

    "reply_email": {
        "type": "function",
        "function": {
            "name": "reply_email",
            "description": "Reply to an existing Gmail email thread.",
            "parameters": {
                "type": "object",
                "properties": {
                    "thread_id": {"type": "string", "description": "Gmail thread ID to reply to"},
                    "body":      {"type": "string", "description": "Reply message body"}
                },
                "required": ["thread_id", "body"]
            }
        }
    },

    # ── Kimi Web browsing ───────────────────────────────────────────────────
    "browse_web": {
        "type": "function",
        "function": {
            "name": "browse_web",
            "description": "Open a URL or perform a web browsing task using Kimi browser.",
            "parameters": {
                "type": "object",
                "properties": {
                    "url":  {"type": "string", "description": "URL to open (optional if task given)"},
                    "task": {"type": "string", "description": "Web task description e.g. 'search for latest AI news'"}
                },
                "required": []
            }
        }
    },

    # ── Windows Control MCP ────────────────────────────────────────────────
    "windows_control_list_windows": {
        "type": "function",
        "function": {
            "name": "windows_control_list_windows",
            "description": "List the titles and process IDs (PIDs) of all currently visible open windows on the system.",
            "parameters": {
                "type": "object",
                "properties": {},
                "required": []
            }
        }
    },

    "windows_control_focus_window": {
        "type": "function",
        "function": {
            "name": "windows_control_focus_window",
            "description": "Bring a specific window to the foreground by its HWND or window title.",
            "parameters": {
                "type": "object",
                "properties": {
                    "hwnd": {
                        "type": "integer",
                        "description": "The window handle (HWND) integer (optional if title is provided)"
                    },
                    "title": {
                        "type": "string",
                        "description": "The window title or a partial match substring (optional if hwnd is provided)"
                    }
                },
                "required": []
            }
        }
    },

    "windows_control_screenshot": {
        "type": "function",
        "function": {
            "name": "windows_control_screenshot",
            "description": "Take a screenshot of the main screen and save it to the user's screenshots folder.",
            "parameters": {
                "type": "object",
                "properties": {},
                "required": []
            }
        }
    },

    "windows_control_click": {
        "type": "function",
        "function": {
            "name": "windows_control_click",
            "description": "Perform a mouse click at specific screen coordinates (x, y).",
            "parameters": {
                "type": "object",
                "properties": {
                    "x": {
                        "type": "integer",
                        "description": "The horizontal screen pixel coordinate"
                    },
                    "y": {
                        "type": "integer",
                        "description": "The vertical screen pixel coordinate"
                    }
                },
                "required": ["x", "y"]
            }
        }
    },

    "windows_control_type": {
        "type": "function",
        "function": {
            "name": "windows_control_type",
            "description": "Type text on the keyboard at the current cursor position.",
            "parameters": {
                "type": "object",
                "properties": {
                    "text": {
                        "type": "string",
                        "description": "The text string to type"
                    }
                },
                "required": ["text"]
            }
        }
    },

    "windows_control_kill_process": {
        "type": "function",
        "function": {
            "name": "windows_control_kill_process",
            "description": "Forcefully terminate a process by its PID or process name.",
            "parameters": {
                "type": "object",
                "properties": {
                    "pid": {
                        "type": "integer",
                        "description": "The process ID (PID) to terminate (optional if process_name is provided)"
                    },
                    "process_name": {
                        "type": "string",
                        "description": "The process executable name, e.g. 'notepad.exe' (optional if pid is provided)"
                    }
                },
                "required": []
            }
        }
    },

    "windows_control_describe_screen": {
        "type": "function",
        "function": {
            "name": "windows_control_describe_screen",
            "description": "Take a screenshot and use AI vision to describe everything visible on screen — windows, buttons, text, UI elements.",
            "parameters": {
                "type": "object",
                "properties": {
                    "question": {"type": "string", "description": "What to look for or describe. Default: describe everything visible."}
                },
                "required": []
            }
        }
    },

}

MCPILOT_TOOLS: set[str] = {
    "read_file", "read_files", "write_file", "create_directory", "list_directory",
    "move_file", "copy_file", "delete_file", "get_file_info", "edit_block", "search_files",
    "start_process", "read_process_output", "interact_with_process", "force_terminate",
    "list_sessions", "list_processes", "kill_process", "system_info", "network_info",
    "clipboard_read", "clipboard_write", "open_url", "open_file", "notification",
    "screenshot", "git_status", "git_log", "zip_create", "zip_extract", "http_request",
    "download_file", "ping", "count_lines", "find_functions", "extract_imports",
    "get_dependencies", "app_control", "window_management", "keyboard", "mouse",
    "ui_tree", "ui_find", "ui_click", "ui_read", "registry_get", "registry_set",
    "registry_delete", "service_list", "service_start", "service_stop", "env_get",
    "env_set", "scheduled_task_list", "scheduled_task_create", "installed_apps",
    "battery_info", "audio_control", "display_info", "network_connections", "wifi_list",
    "bluetooth_list", "process_detailed", "taskbar_control", "desktop_icons",
    "shell_execute", "startup_items", "event_log", "powershell_run", "base64_encode",
    "base64_decode", "json_format", "uuid_generate", "regex_test", "port_scan", "kill_port"
}

_MCPILOT_NEW_DEFS = {
    "read_files": {
        "type": "function",
        "function": {
            "name": "read_files",
            "description": "Read multiple files in batch parallel.",
            "parameters": {
                "type": "object",
                "properties": {
                    "paths": {"type": "array", "items": {"type": "string"}, "description": "List of file paths"},
                    "maxLines": {"type": "integer", "description": "Max lines to read per file"}
                },
                "required": ["paths"]
            }
        }
    },
    "edit_block": {
        "type": "function",
        "function": {
            "name": "edit_block",
            "description": "Find and replace a specific block of text in a file.",
            "parameters": {
                "type": "object",
                "properties": {
                    "file_path": {"type": "string", "description": "Path to the file to edit"},
                    "old_string": {"type": "string", "description": "Exact text block to replace"},
                    "new_string": {"type": "string", "description": "Text block to replace with"},
                    "expected_replacements": {"type": "integer", "description": "Expected number of replacements"}
                },
                "required": ["file_path", "old_string", "new_string"]
            }
        }
    },
    "create_directory": {
        "type": "function",
        "function": {
            "name": "create_directory",
            "description": "Create a directory on the local system.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Directory path to create"}
                },
                "required": ["path"]
            }
        }
    },
    "list_directory": {
        "type": "function",
        "function": {
            "name": "list_directory",
            "description": "List directory contents up to a specified depth.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Directory path to list"},
                    "depth": {"type": "integer", "description": "Max subdirectory depth to scan. Default 1."}
                },
                "required": ["path"]
            }
        }
    },
    "move_file": {
        "type": "function",
        "function": {
            "name": "move_file",
            "description": "Move or rename a file or directory.",
            "parameters": {
                "type": "object",
                "properties": {
                    "source": {"type": "string", "description": "Source path"},
                    "destination": {"type": "string", "description": "Destination path"}
                },
                "required": ["source", "destination"]
            }
        }
    },
    "copy_file": {
        "type": "function",
        "function": {
            "name": "copy_file",
            "description": "Copy a file from source to destination.",
            "parameters": {
                "type": "object",
                "properties": {
                    "source": {"type": "string", "description": "Source file path"},
                    "destination": {"type": "string", "description": "Destination file path"}
                },
                "required": ["source", "destination"]
            }
        }
    },
    "delete_file": {
        "type": "function",
        "function": {
            "name": "delete_file",
            "description": "Delete a file or directory.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Path to delete"},
                    "recursive": {"type": "boolean", "description": "Recursive deletion for directories"}
                },
                "required": ["path"]
            }
        }
    },
    "get_file_info": {
        "type": "function",
        "function": {
            "name": "get_file_info",
            "description": "Get size, dates, and metadata of a file.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "File path"}
                },
                "required": ["path"]
            }
        }
    },
    "search_files": {
        "type": "function",
        "function": {
            "name": "search_files",
            "description": "Search files by name pattern or content regex.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Base directory to start search"},
                    "pattern": {"type": "string", "description": "Regex pattern to match"},
                    "searchType": {"type": "string", "description": "Search type: 'files' or 'content'"},
                    "ignoreCase": {"type": "boolean", "description": "Ignore case during search"},
                    "maxResults": {"type": "integer", "description": "Max results to return"}
                },
                "required": ["path", "pattern"]
            }
        }
    },
    "start_process": {
        "type": "function",
        "function": {
            "name": "start_process",
            "description": "Start a command line process in background.",
            "parameters": {
                "type": "object",
                "properties": {
                    "command": {"type": "string", "description": "Command string to run"},
                    "cwd": {"type": "string", "description": "Working directory"},
                    "timeout_ms": {"type": "integer", "description": "Warmup wait time in ms"}
                },
                "required": ["command"]
            }
        }
    },
    "read_process_output": {
        "type": "function",
        "function": {
            "name": "read_process_output",
            "description": "Read accumulated stdout/stderr output of a background PID.",
            "parameters": {
                "type": "object",
                "properties": {
                    "pid": {"type": "integer", "description": "Process ID"},
                    "timeout_ms": {"type": "integer", "description": "Wait timeout in ms"}
                },
                "required": ["pid"]
            }
        }
    },
    "interact_with_process": {
        "type": "function",
        "function": {
            "name": "interact_with_process",
            "description": "Send stdin input string to a running background process.",
            "parameters": {
                "type": "object",
                "properties": {
                    "pid": {"type": "integer", "description": "Process ID"},
                    "input": {"type": "string", "description": "Input line to send"},
                    "timeout_ms": {"type": "integer", "description": "Wait response timeout in ms"}
                },
                "required": ["pid", "input"]
            }
        }
    },
    "force_terminate": {
        "type": "function",
        "function": {
            "name": "force_terminate",
            "description": "Force terminate/kill a managed background process.",
            "parameters": {
                "type": "object",
                "properties": {
                    "pid": {"type": "integer", "description": "Process ID"}
                },
                "required": ["pid"]
            }
        }
    },
    "list_sessions": {
        "type": "function",
        "function": {
            "name": "list_sessions",
            "description": "List all active managed background sessions/PIDs.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "list_processes": {
        "type": "function",
        "function": {
            "name": "list_processes",
            "description": "List running OS processes.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "kill_process": {
        "type": "function",
        "function": {
            "name": "kill_process",
            "description": "Kill an OS process by PID.",
            "parameters": {
                "type": "object",
                "properties": {
                    "pid": {"type": "integer", "description": "Process ID"}
                },
                "required": ["pid"]
            }
        }
    },
    "system_info": {
        "type": "function",
        "function": {
            "name": "system_info",
            "description": "Get detailed system hardware and OS specs.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "network_info": {
        "type": "function",
        "function": {
            "name": "network_info",
            "description": "Get network interfaces and addresses configuration.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "clipboard_read": {
        "type": "function",
        "function": {
            "name": "clipboard_read",
            "description": "Read text content from Windows clipboard.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "clipboard_write": {
        "type": "function",
        "function": {
            "name": "clipboard_write",
            "description": "Write text content to Windows clipboard.",
            "parameters": {
                "type": "object",
                "properties": {
                    "text": {"type": "string", "description": "Text to set"}
                },
                "required": ["text"]
            }
        }
    },
    "open_file": {
        "type": "function",
        "function": {
            "name": "open_file",
            "description": "Open a local file in its default system app.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "File path to open"}
                },
                "required": ["path"]
            }
        }
    },
    "notification": {
        "type": "function",
        "function": {
            "name": "notification",
            "description": "Show OS message box or notification.",
            "parameters": {
                "type": "object",
                "properties": {
                    "title": {"type": "string", "description": "Message title"},
                    "message": {"type": "string", "description": "Message text"}
                },
                "required": ["title", "message"]
            }
        }
    },
    "screenshot": {
        "type": "function",
        "function": {
            "name": "screenshot",
            "description": "Capture screen grab and save to disk.",
            "parameters": {
                "type": "object",
                "properties": {
                    "output_path": {"type": "string", "description": "Output file path (optional)"}
                }
            }
        }
    },
    "git_status": {
        "type": "function",
        "function": {
            "name": "git_status",
            "description": "Run git status at a target path.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Git repository path"}
                },
                "required": ["path"]
            }
        }
    },
    "git_log": {
        "type": "function",
        "function": {
            "name": "git_log",
            "description": "Get git commit log history.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Git repository path"},
                    "limit": {"type": "integer", "description": "Number of commits to fetch"}
                },
                "required": ["path"]
            }
        }
    },
    "zip_create": {
        "type": "function",
        "function": {
            "name": "zip_create",
            "description": "Compress directory folder into a ZIP archive.",
            "parameters": {
                "type": "object",
                "properties": {
                    "source": {"type": "string", "description": "Source folder"},
                    "destination": {"type": "string", "description": "Destination ZIP path"}
                },
                "required": ["source", "destination"]
            }
        }
    },
    "zip_extract": {
        "type": "function",
        "function": {
            "name": "zip_extract",
            "description": "Extract a ZIP archive folder.",
            "parameters": {
                "type": "object",
                "properties": {
                    "source": {"type": "string", "description": "ZIP file path"},
                    "destination": {"type": "string", "description": "Target folder"}
                },
                "required": ["source", "destination"]
            }
        }
    },
    "http_request": {
        "type": "function",
        "function": {
            "name": "http_request",
            "description": "Make HTTP request to remote server.",
            "parameters": {
                "type": "object",
                "properties": {
                    "url": {"type": "string", "description": "Request URL"},
                    "method": {"type": "string", "description": "HTTP Method"},
                    "headers": {"type": "object", "description": "Headers dictionary"},
                    "body": {"type": "string", "description": "Body string"},
                    "timeout_ms": {"type": "integer", "description": "Timeout limit"}
                },
                "required": ["url"]
            }
        }
    },
    "download_file": {
        "type": "function",
        "function": {
            "name": "download_file",
            "description": "Download remote URL resource to local file.",
            "parameters": {
                "type": "object",
                "properties": {
                    "url": {"type": "string", "description": "URL to download"},
                    "destination": {"type": "string", "description": "Target local path"},
                    "timeout_ms": {"type": "integer", "description": "Download timeout"}
                },
                "required": ["url", "destination"]
            }
        }
    },
    "ping": {
        "type": "function",
        "function": {
            "name": "ping",
            "description": "Simple pong health check endpoint.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "count_lines": {
        "type": "function",
        "function": {
            "name": "count_lines",
            "description": "Count LOC in file or directory recursively.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Target path"}
                },
                "required": ["path"]
            }
        }
    },
    "find_functions": {
        "type": "function",
        "function": {
            "name": "find_functions",
            "description": "Find function declarations in source files.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Source file path"}
                },
                "required": ["path"]
            }
        }
    },
    "extract_imports": {
        "type": "function",
        "function": {
            "name": "extract_imports",
            "description": "Extract imports from code file.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Source file path"}
                },
                "required": ["path"]
            }
        }
    },
    "get_dependencies": {
        "type": "function",
        "function": {
            "name": "get_dependencies",
            "description": "Get package/module dependencies of target folder.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Project path"}
                },
                "required": ["path"]
            }
        }
    },
    "app_control": {
        "type": "function",
        "function": {
            "name": "app_control",
            "description": "Launch, list, focus, or close system applications.",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {"type": "string", "description": "Action: 'launch', 'list', 'focus', 'close'"},
                    "path": {"type": "string", "description": "Executable path (for launch)"},
                    "title": {"type": "string", "description": "Window title match (for focus/close)"}
                }
            }
        }
    },
    "window_management": {
        "type": "function",
        "function": {
            "name": "window_management",
            "description": "List, focus, minimize, maximize, or close active GUI windows.",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {"type": "string", "description": "Action: 'list', 'focus', 'minimize', 'maximize', 'close'"},
                    "title": {"type": "string", "description": "Fuzzy window title match"}
                }
            }
        }
    },
    "keyboard": {
        "type": "function",
        "function": {
            "name": "keyboard",
            "description": "Send keyboard inputs, type text, key combos, or hold modifiers.",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {"type": "string", "description": "Action: 'type', 'press', 'hold', 'release'"},
                    "text": {"type": "string", "description": "Text to type"},
                    "keys": {"type": "string", "description": "Keys combo or key to hold (e.g. CTRL+C, ALT)"}
                }
            }
        }
    },
    "mouse": {
        "type": "function",
        "function": {
            "name": "mouse",
            "description": "Mouse controls: click, double click, move, drag, scroll at coordinates.",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {"type": "string", "description": "Action: 'click', 'double_click', 'right_click', 'move', 'drag', 'scroll'"},
                    "x": {"type": "integer", "description": "Horizontal pixel coordinate"},
                    "y": {"type": "integer", "description": "Vertical pixel coordinate"},
                    "button": {"type": "string", "description": "Button: 'left', 'right', 'middle'"},
                    "x2": {"type": "integer", "description": "Target X for drag operation"},
                    "y2": {"type": "integer", "description": "Target Y for drag operation"},
                    "amount": {"type": "integer", "description": "Scroll ticks (negative for down)"}
                }
            }
        }
    },
    "ui_tree": {
        "type": "function",
        "function": {
            "name": "ui_tree",
            "description": "Scrapes and lists UI element tree nodes from target window (UI Automation).",
            "parameters": {
                "type": "object",
                "properties": {
                    "window_title": {"type": "string", "description": "Window title to inspect"},
                    "max_elements": {"type": "integer", "description": "Max elements to scrape"}
                },
                "required": ["window_title"]
            }
        }
    },
    "ui_find": {
        "type": "function",
        "function": {
            "name": "ui_find",
            "description": "Search target window DOM for matching name/type UI elements.",
            "parameters": {
                "type": "object",
                "properties": {
                    "window_title": {"type": "string", "description": "Window title"},
                    "name": {"type": "string", "description": "Element name regex/match"},
                    "control_type": {"type": "string", "description": "Control type class (e.g. Button)"}
                },
                "required": ["window_title"]
            }
        }
    },
    "ui_click": {
        "type": "function",
        "function": {
            "name": "ui_click",
            "description": "Click target window UI element by its accessibility name/type.",
            "parameters": {
                "type": "object",
                "properties": {
                    "window_title": {"type": "string", "description": "Window title"},
                    "name": {"type": "string", "description": "Element name match"},
                    "control_type": {"type": "string", "description": "Control type class (e.g. Button)"}
                },
                "required": ["window_title", "name"]
            }
        }
    },
    "ui_read": {
        "type": "function",
        "function": {
            "name": "ui_read",
            "description": "Read text values from elements inside active window UI.",
            "parameters": {
                "type": "object",
                "properties": {
                    "window_title": {"type": "string", "description": "Window title"},
                    "max_elements": {"type": "integer", "description": "Max elements to read"}
                },
                "required": ["window_title"]
            }
        }
    },
    "registry_get": {
        "type": "function",
        "function": {
            "name": "registry_get",
            "description": "Get properties under Windows Registry key path.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Registry path (e.g. HKLM:\\Software\\...)"}
                },
                "required": ["path"]
            }
        }
    },
    "registry_set": {
        "type": "function",
        "function": {
            "name": "registry_set",
            "description": "Write properties value under Windows Registry key path.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Registry path"},
                    "name": {"type": "string", "description": "Property name"},
                    "value": {"type": "string", "description": "Value to set"},
                    "type": {"type": "string", "description": "Value type (e.g. String, DWord)"}
                },
                "required": ["path", "name", "value"]
            }
        }
    },
    "registry_delete": {
        "type": "function",
        "function": {
            "name": "registry_delete",
            "description": "Delete property value from Registry key path.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Registry path"},
                    "name": {"type": "string", "description": "Property name"}
                },
                "required": ["path", "name"]
            }
        }
    },
    "service_list": {
        "type": "function",
        "function": {
            "name": "service_list",
            "description": "List Windows services and statuses.",
            "parameters": {
                "type": "object",
                "properties": {
                    "name": {"type": "string", "description": "Service name filter (optional)"}
                }
            }
        }
    },
    "service_start": {
        "type": "function",
        "function": {
            "name": "service_start",
            "description": "Start a Windows service by name.",
            "parameters": {
                "type": "object",
                "properties": {
                    "name": {"type": "string", "description": "Service name"}
                },
                "required": ["name"]
            }
        }
    },
    "service_stop": {
        "type": "function",
        "function": {
            "name": "service_stop",
            "description": "Stop a Windows service by name.",
            "parameters": {
                "type": "object",
                "properties": {
                    "name": {"type": "string", "description": "Service name"}
                },
                "required": ["name"]
            }
        }
    },
    "env_get": {
        "type": "function",
        "function": {
            "name": "env_get",
            "description": "Get environment variables in Windows.",
            "parameters": {
                "type": "object",
                "properties": {
                    "name": {"type": "string", "description": "Variable name filter (optional)"},
                    "scope": {"type": "string", "description": "Scope: 'User', 'Machine', 'Process'"}
                }
            }
        }
    },
    "env_set": {
        "type": "function",
        "function": {
            "name": "env_set",
            "description": "Set environment variable in Windows.",
            "parameters": {
                "type": "object",
                "properties": {
                    "name": {"type": "string", "description": "Variable name"},
                    "value": {"type": "string", "description": "Value to set"},
                    "scope": {"type": "string", "description": "Scope: 'User', 'Machine', 'Process'"}
                },
                "required": ["name", "value"]
            }
        }
    },
    "scheduled_task_list": {
        "type": "function",
        "function": {
            "name": "scheduled_task_list",
            "description": "List Windows Task Scheduler jobs.",
            "parameters": {
                "type": "object",
                "properties": {
                    "task_name": {"type": "string", "description": "Fuzzy task name filter"}
                }
            }
        }
    },
    "scheduled_task_create": {
        "type": "function",
        "function": {
            "name": "scheduled_task_create",
            "description": "Create a new task in Windows Task Scheduler.",
            "parameters": {
                "type": "object",
                "properties": {
                    "name": {"type": "string", "description": "Task name"},
                    "command": {"type": "string", "description": "Command line execution path"},
                    "trigger": {"type": "string", "description": "Trigger e.g. -AtLogon, -Daily"}
                },
                "required": ["name", "command"]
            }
        }
    },
    "installed_apps": {
        "type": "function",
        "function": {
            "name": "installed_apps",
            "description": "List all installed programs in the Windows system.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "battery_info": {
        "type": "function",
        "function": {
            "name": "battery_info",
            "description": "Check current battery level and power status.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "audio_control": {
        "type": "function",
        "function": {
            "name": "audio_control",
            "description": "Manage system volume: mute, unmute, get, or set level.",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {"type": "string", "description": "Action: 'get', 'set', 'mute', 'unmute'"},
                    "volume": {"type": "integer", "description": "Volume percentage level (0-100)"}
                }
            }
        }
    },
    "display_info": {
        "type": "function",
        "function": {
            "name": "display_info",
            "description": "Get connected display resolutions and alignment parameters.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "network_connections": {
        "type": "function",
        "function": {
            "name": "network_connections",
            "description": "Get active established TCP connections.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "wifi_list": {
        "type": "function",
        "function": {
            "name": "wifi_list",
            "description": "Scan and list available WiFi networks/SSIDs.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "bluetooth_list": {
        "type": "function",
        "function": {
            "name": "bluetooth_list",
            "description": "List paired Bluetooth devices.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "process_detailed": {
        "type": "function",
        "function": {
            "name": "process_detailed",
            "description": "List processes with detailed memory and CPU utilization metrics.",
            "parameters": {
                "type": "object",
                "properties": {
                    "name": {"type": "string", "description": "Fuzzy process name match"},
                    "count": {"type": "integer", "description": "First N tasks to print. Default 30."}
                }
            }
        }
    },
    "taskbar_control": {
        "type": "function",
        "function": {
            "name": "taskbar_control",
            "description": "Show or hide Windows taskbar elements.",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {"type": "string", "description": "Action: 'show', 'hide'"}
                }
            }
        }
    },
    "desktop_icons": {
        "type": "function",
        "function": {
            "name": "desktop_icons",
            "description": "List file names sitting on user's desktop path.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "shell_execute": {
        "type": "function",
        "function": {
            "name": "shell_execute",
            "description": "Run shell process commands with elevation support.",
            "parameters": {
                "type": "object",
                "properties": {
                    "command": {"type": "string", "description": "Executable path to execute"},
                    "args": {"type": "string", "description": "Argument string to pass"},
                    "elevated": {"type": "boolean", "description": "Elevated admin privilege requested"}
                },
                "required": ["command"]
            }
        }
    },
    "disk_usage": {
        "type": "function",
        "function": {
            "name": "disk_usage",
            "description": "Show used, free, and total disk storage capacity of target drive.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Directory path to check"},
                    "drive": {"type": "string", "description": "Drive letter name"}
                }
            }
        }
    },
    "startup_items": {
        "type": "function",
        "function": {
            "name": "startup_items",
            "description": "List Windows startup commands from system registries.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "event_log": {
        "type": "function",
        "function": {
            "name": "event_log",
            "description": "Read recent event log lines from Windows system.",
            "parameters": {
                "type": "object",
                "properties": {
                    "log_name": {"type": "string", "description": "Log category name (e.g., Application)"},
                    "max_events": {"type": "integer", "description": "Max events to list"}
                }
            }
        }
    },
    "powershell_run": {
        "type": "function",
        "function": {
            "name": "powershell_run",
            "description": "Execute raw powershell command statement.",
            "parameters": {
                "type": "object",
                "properties": {
                    "command": {"type": "string", "description": "PowerShell command string"},
                    "timeout_ms": {"type": "integer", "description": "Execution timeout limit"}
                },
                "required": ["command"]
            }
        }
    },
    "base64_encode": {
        "type": "function",
        "function": {
            "name": "base64_encode",
            "description": "Base64 encode a text string.",
            "parameters": {
                "type": "object",
                "properties": {
                    "text": {"type": "string", "description": "Plain text"}
                },
                "required": ["text"]
            }
        }
    },
    "base64_decode": {
        "type": "function",
        "function": {
            "name": "base64_decode",
            "description": "Base64 decode a text string.",
            "parameters": {
                "type": "object",
                "properties": {
                    "text": {"type": "string", "description": "Encoded base64 text"}
                },
                "required": ["text"]
            }
        }
    },
    "json_format": {
        "type": "function",
        "function": {
            "name": "json_format",
            "description": "Format and pretty-print JSON string content.",
            "parameters": {
                "type": "object",
                "properties": {
                    "text": {"type": "string", "description": "Raw JSON string"}
                },
                "required": ["text"]
            }
        }
    },
    "uuid_generate": {
        "type": "function",
        "function": {
            "name": "uuid_generate",
            "description": "Generate a unique UUID v4 identifier.",
            "parameters": {
                "type": "object",
                "properties": {}
            }
        }
    },
    "regex_test": {
        "type": "function",
        "function": {
            "name": "regex_test",
            "description": "Test regular expressions against a source string.",
            "parameters": {
                "type": "object",
                "properties": {
                    "pattern": {"type": "string", "description": "Regex pattern"},
                    "text": {"type": "string", "description": "Text to match against"},
                    "flags": {"type": "string", "description": "Regex flags (e.g. i, g, m)"}
                },
                "required": ["pattern", "text"]
            }
        }
    },
    "port_scan": {
        "type": "function",
        "function": {
            "name": "port_scan",
            "description": "Scan TCP ports status on target host.",
            "parameters": {
                "type": "object",
                "properties": {
                    "host": {"type": "string", "description": "Host domain/IP"},
                    "ports": {"type": "array", "items": {"type": "integer"}, "description": "List of ports to scan"}
                }
            }
        }
    },
    "kill_port": {
        "type": "function",
        "function": {
            "name": "kill_port",
            "description": "Terminate task listening on specified port.",
            "parameters": {
                "type": "object",
                "properties": {
                    "port": {"type": "integer", "description": "Port number"}
                },
                "required": ["port"]
            }
        }
    }
}

TOOLS.update(_MCPILOT_NEW_DEFS)


# ─── Registry Access Functions ───────────────────────────────────────────────

def get_all_tools() -> list[dict]:
    """Return all registered tool definitions."""
    return list(TOOLS.values())


def get_tools_by_names(names: list[str]) -> list[dict]:
    """Return tool definitions for given names. Silently skips unknown names."""
    return [TOOLS[n] for n in names if n in TOOLS]


def get_tool_names() -> list[str]:
    """Return all registered tool names."""
    return list(TOOLS.keys())


def tool_exists(name: str) -> bool:
    return name in TOOLS

