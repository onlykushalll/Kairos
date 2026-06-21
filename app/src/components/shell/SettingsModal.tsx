import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Sun, Moon, User, FileText, Database, Settings, Wrench, Globe, Terminal, Mail, Play, Square, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useKairosStore } from '@/store/useKairosStore'
import { wsClient } from '@/lib/websocket'
import { kairosTokens } from '@/theme/tokens'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const theme = useKairosStore((s) => s.theme)
  const setTheme = useKairosStore((s) => s.setTheme)
  const settingsData = useKairosStore((s) => s.settingsData)
  const memoryStats = useKairosStore((s) => s.memoryStats)
  const memoryFacts = useKairosStore((s) => s.memoryFacts)
  
  const activeTab = useKairosStore((s) => s.settingsActiveTab)
  const setActiveTab = useKairosStore((s) => s.setSettingsActiveTab)
  const tools = useKairosStore((s) => s.tools)

  const [context, setContext] = useState('')
  const [customInstructions, setCustomInstructions] = useState('')
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>(null)

  // Query settings and memory stats on mount/open
  useEffect(() => {
    if (isOpen) {
      useKairosStore.getState().getSettings()
      useKairosStore.getState().getMemoryStats()
    }
  }, [isOpen])

  // Sync inputs with store data when retrieved
  useEffect(() => {
    if (settingsData) {
      setContext(settingsData.context)
      setCustomInstructions(settingsData.customInstructions)
    }
  }, [settingsData])

  const handleSave = () => {
    useKairosStore.getState().saveSettings({
      context,
      customInstructions,
    })
    onClose()
  }

  const handleToggleService = (serviceId: string, isEnabled: boolean) => {
    const action = isEnabled ? 'stop' : 'start'
    wsClient.toggleService(serviceId, action)
  }

  const renderMcpAccordion = (
    id: string,
    name: string,
    Icon: React.ComponentType<{ className?: string }>,
    description: string,
    readOnly = false
  ) => {
    const isExpanded = expandedAccordion === id
    const serviceTool = tools.find((t) => t.id === id)
    const isEnabled = serviceTool ? serviceTool.enabled : (id === 'system' || id === 'gmail')
    
    let groupTools: any[] = []
    if (id === 'kimi') {
      groupTools = tools.filter((t) => t.id.startsWith('kimi') || t.id === 'browse_web')
    } else if (id === 'windows_control') {
      groupTools = tools.filter((t) => t.id.startsWith('windows_control_'))
    } else if (id === 'mcpilot') {
      const subToolIds = serviceTool?.tools || []
      groupTools = tools.filter((t) => subToolIds.includes(t.id))
    } else if (id === 'system') {
      const mcpilotService = tools.find((t) => t.id === 'mcpilot')
      const mcpilotToolIds = mcpilotService?.tools || []
      groupTools = tools.filter(
        (t) =>
          !t.id.startsWith('kimi') &&
          !t.id.startsWith('windows_control_') &&
          !mcpilotToolIds.includes(t.id) &&
          !t.id.startsWith('GMAIL') &&
          !t.id.startsWith('gmail') &&
          t.id !== 'kimi' &&
          t.id !== 'windows_control' &&
          t.id !== 'mcpilot' &&
          t.id !== 'browse_web'
      )
    } else if (id === 'gmail') {
      groupTools = tools.filter((t) => t.id.startsWith('GMAIL') || t.id.startsWith('gmail'))
    }

    return (
      <div className="rounded-xl border border-kairos-border/20 bg-kairos-surface-elevated/20 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-3.5 hover:bg-kairos-border/5 transition-colors">
          <button
            type="button"
            onClick={() => setExpandedAccordion(isExpanded ? null : id)}
            className="flex flex-1 items-start gap-3 text-left focus:outline-none"
          >
            <div className="rounded-lg bg-kairos-border/20 p-2 mt-0.5">
              <Icon className="h-4 w-4 text-kairos-text" />
            </div>
            <div className="flex-1 min-w-0 pr-2">
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-semibold text-kairos-text tracking-wide">{name}</h4>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-kairos-text-muted/30'
                  }`}
                />
              </div>
              <p className="text-[11px] text-kairos-text-muted mt-0.5 truncate leading-relaxed">
                {description}
              </p>
            </div>
          </button>
          
          <div className="flex items-center gap-3">
            {readOnly ? (
              <span className="text-[10px] uppercase font-semibold text-kairos-text-muted/65 pr-1 select-none">
                Always Active
              </span>
            ) : (
              <Button
                variant={isEnabled ? 'subtle' : 'default'}
                size="sm"
                onClick={() => handleToggleService(id, isEnabled)}
                className="gap-1.5 rounded-lg text-[10px] font-semibold h-7 px-2.5"
              >
                {isEnabled ? (
                  <>
                    <Square className="h-2.5 w-2.5 fill-current" />
                    Disable
                  </>
                ) : (
                  <>
                    <Play className="h-2.5 w-2.5 fill-current" />
                    Enable
                  </>
                )}
              </Button>
            )}
            
            {groupTools.length > 0 && (
              <button
                type="button"
                onClick={() => setExpandedAccordion(isExpanded ? null : id)}
                className="text-kairos-text-muted hover:text-kairos-text p-1 transition-colors"
              >
                {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>

        {/* Dropdown Tools list */}
        {isExpanded && groupTools.length > 0 && (
          <div className="border-t border-kairos-border/10 bg-kairos-bg/15 p-3.5 space-y-2">
            <h5 className="text-[10px] font-semibold text-kairos-text-muted/80 pl-1 mb-2">
              Exposed MCP Tools
            </h5>
            <div className="grid gap-2">
              {groupTools.map((tool) => (
                <div
                  key={tool.id}
                  className="flex items-start justify-between rounded-lg border border-kairos-border/10 bg-kairos-surface-elevated/10 p-2.5 hover:bg-kairos-surface-elevated/20 transition-colors"
                >
                  <div className="flex items-start gap-2">
                    <Wrench className="h-3 w-3 text-kairos-text-muted mt-0.5 shrink-0" />
                    <div>
                      <span className="text-[11px] font-semibold font-mono text-kairos-accent bg-kairos-accent/5 px-1.5 py-0.5 rounded">
                        {tool.id}
                      </span>
                      <p className="text-[10px] text-kairos-text-muted mt-1 leading-relaxed pl-0.5">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 mt-1.5 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={kairosTokens.motion.fade}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl glass-elevated p-6 text-kairos-text max-h-[85vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-kairos-border/20 pb-4 shrink-0">
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-kairos-accent" />
            <h2 className="text-lg font-semibold tracking-tight">System Settings</h2>
          </div>
          <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close settings">
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 border-b border-kairos-border/10 py-2 shrink-0 overflow-x-auto">
          {[
            { id: 'profile', label: 'About Me', icon: User },
            { id: 'instructions', label: 'Instructions', icon: FileText },
            { id: 'memory', label: 'Memory Center', icon: Database },
            { id: 'tools', label: 'Tools & MCP', icon: Wrench },
            { id: 'appearance', label: 'Appearance', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-kairos-accent/15 text-kairos-text'
                    : 'text-kairos-text-muted hover:bg-kairos-border/10 hover:text-kairos-text'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto py-5 space-y-4 min-h-0">
          {activeTab === 'profile' && (
            <div className="flex flex-col h-full gap-2">
              <div>
                <h3 className="text-sm font-medium">Personal Context (context.md)</h3>
                <p className="text-xs text-kairos-text-muted">
                  Configure your hardware specifications, contact phone numbers, and profile traits.
                </p>
              </div>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="Loading context file..."
                className="flex-1 min-h-[200px] w-full resize-none rounded-xl border border-kairos-border/20 bg-kairos-surface-elevated/40 p-4 text-sm font-mono text-kairos-text focus:border-kairos-accent/50 focus:outline-none"
              />
            </div>
          )}

          {activeTab === 'instructions' && (
            <div className="flex flex-col h-full gap-2">
              <div>
                <h3 className="text-sm font-medium">Custom Instructions (custom_instructions.md)</h3>
                <p className="text-xs text-kairos-text-muted">
                  Add instructions to inject at the end of every request (e.g. "always answer concisely", "never output markdown block tags").
                </p>
              </div>
              <textarea
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                placeholder="Type persistent guidelines for Kairos here..."
                className="flex-1 min-h-[200px] w-full resize-none rounded-xl border border-kairos-border/20 bg-kairos-surface-elevated/40 p-4 text-sm font-mono text-kairos-text focus:border-kairos-accent/50 focus:outline-none"
              />
            </div>
          )}

          {activeTab === 'memory' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium">SQLite Database Core</h3>
                <p className="text-xs text-kairos-text-muted">
                  Monitor stored items, turns, and facts generated over past interactions.
                </p>
              </div>

              {memoryStats ? (
                <div className="grid grid-cols-2 gap-3 shrink-0">
                  {[
                    { label: 'Total Sessions', value: memoryStats.total_sessions },
                    { label: 'Total Turns', value: memoryStats.total_turns },
                    { label: 'Tool Executions', value: memoryStats.total_tool_executions },
                    { label: 'Learned Facts', value: memoryStats.learned_facts },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-kairos-border/10 bg-kairos-surface-elevated/25 p-3 text-center"
                    >
                      <span className="text-[11px] font-medium text-kairos-text-muted/75">
                        {stat.label}
                      </span>
                      <p className="text-2xl font-bold text-kairos-text mt-1">{stat.value}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-kairos-text-muted animate-pulse">Loading SQLite stats...</div>
              )}

              {memoryFacts ? (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-kairos-text-muted pl-1">
                    Extracted Fact Index
                  </h4>
                  <div className="max-h-[160px] overflow-y-auto rounded-xl border border-kairos-border/20 bg-kairos-surface-elevated/40 p-3 text-xs font-mono text-kairos-text whitespace-pre-wrap">
                    {memoryFacts}
                  </div>
                </div>
              ) : (
                <div className="text-xs text-kairos-text-muted italic pl-1">No learned facts recorded yet.</div>
              )}
            </div>
          )}

          {activeTab === 'tools' && (
            <div className="space-y-4 pr-1">
              <div>
                <h3 className="text-sm font-medium">Tools & MCP Servers</h3>
                <p className="text-xs text-kairos-text-muted">
                  Configure local integrations and toggle active Model Context Protocol (MCP) servers.
                </p>
              </div>

              <div className="space-y-3">
                {renderMcpAccordion('kimi', 'Kimi Browser WebBridge', Globe, 'Automated chromium web search and scraping agent.')}
                {renderMcpAccordion('windows_control', 'Windows Control MCP', Terminal, 'Native OS control of desktop windows, keyboard/mouse actions, and screenshots.')}
                {renderMcpAccordion('mcpilot', 'MCPilot Server', Wrench, 'Exposes local terminal, execution, and filesystem capabilities.')}
                {renderMcpAccordion('gmail', 'Gmail Integration (Composio)', Mail, 'Secure email reading, searching, and sending integrations via Composio.', true)}
                {renderMcpAccordion('system', 'Standard System Tools', Wrench, 'Core tools for file reads/writes, command execution, and reminder alerts.', true)}
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium">Theme</h3>
                <p className="text-xs text-kairos-text-muted">Customize the interface appearance</p>
              </div>
              <div className="flex gap-2 bg-kairos-border/20 p-1 rounded-xl">
                <Button
                  variant={theme === 'light' ? 'subtle' : 'ghost'}
                  size="sm"
                  onClick={() => setTheme('light')}
                  className="gap-2 rounded-lg"
                >
                  <Sun className="h-4 w-4" />
                  Light
                </Button>
                <Button
                  variant={theme === 'dark' ? 'subtle' : 'ghost'}
                  size="sm"
                  onClick={() => setTheme('dark')}
                  className="gap-2 rounded-lg"
                >
                  <Moon className="h-4 w-4" />
                  Dark
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Footer (Save Action for text edits) */}
        <div className="border-t border-kairos-border/20 pt-4 flex justify-end gap-2 shrink-0">
          <Button variant="ghost" onClick={onClose} className="rounded-lg">
            Cancel
          </Button>
          {(activeTab === 'profile' || activeTab === 'instructions') && (
            <Button onClick={handleSave} className="rounded-lg bg-kairos-accent text-white hover:bg-kairos-accent/90">
              Save changes
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  )
}
