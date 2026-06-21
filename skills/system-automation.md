# SKILL: system-automation
# Trigger: Tasks involving Windows GUI control, process management, shell commands, or file system operations.

## THE MCP-FIRST RULE
You must prioritize registered semantic MCP tools (Windows Control MCP, Browser Control MCP, Terminal MCP) over writing raw custom PowerShell or CMD scripts. Only fall back to writing raw PowerShell scripts if no high-level semantic tool supports the required action.

---

## WINDOWS GUI & UIA HANDLING
1. **Accessibility Tree Scan:** Always search active windows and listed panes first. If the target element is visible, interact with it directly.
2. **Center-Point Click Calculation:** Accessibility boundaries report top-left coordinates. Never click the top-left boundary. Calculate the true center:
   $$x_{center} = x + \frac{width}{2}, \quad y_{center} = y + \frac{height}{2}$$
   If dimensions are not provided, apply a standard safe offset (e.g., $x+50, y+20$ depending on element size) to ensure the click falls inside the element interior.
3. **State Verification:** Verify window focus and state transitions after every mouse click or key press.

---

## SAFE SHELL EXECUTION
1. **Dynamic Path Resolution:** Never hardcode paths to global binaries (like `adb.exe`, `python.exe`, or `curl.exe`). Resolve them dynamically using environment queries first.
2. **Command Validation:** Ensure all shell inputs are sanitized and properly escaped to prevent parsing errors on Windows terminals.
3. **Non-Blocking Run:** Avoid executing interactive commands that require prompt responses unless they are run inside a non-blocking background thread.
