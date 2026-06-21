import { motion } from 'framer-motion'
import { X, Cpu, Globe, Wrench, Mail, Play, Square } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useKairosStore } from '@/store/useKairosStore'
import { wsClient } from '@/lib/websocket'
import { kairosTokens } from '@/theme/tokens'

interface ToolsPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function ToolsPanel({ isOpen, onClose }: ToolsPanelProps) {
  const tools = useKairosStore((s) => s.tools)

  if (!isOpen) return null

  // Group tools: local services, gmail tools, other standard tools
  const localServices = tools.filter(
    (t) => t.id === 'ollama' || t.id === 'kimi' || t.id === 'windows_control' || t.id === 'mcpilot'
  )
  const gmailTools = tools.filter((t) => t.id.startsWith('GMAIL') || t.id.startsWith('gmail'))
  const standardTools = tools.filter(
    (t) =>
      t.id !== 'ollama' &&
      t.id !== 'kimi' &&
      t.id !== 'windows_control' &&
      t.id !== 'mcpilot' &&
      !t.id.startsWith('GMAIL') &&
      !t.id.startsWith('gmail')
  )

  const handleToggle = (service: string, isRunning: boolean) => {
    const action = isRunning ? 'stop' : 'start'
    wsClient.toggleService(service, action)
  }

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
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl glass-elevated p-6 text-kairos-text max-h-[85vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-kairos-border/20 pb-4 shrink-0">
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-kairos-accent" />
            <h2 className="text-lg font-semibold tracking-tight">Tools & MCP Manager</h2>
          </div>
          <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close panel">
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto py-6 pr-1 space-y-6">
          {/* Local Services Section */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-kairos-text-muted/85 flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5" />
              Local Services
            </h3>
            <div className="grid gap-3">
              {localServices.map((service) => {
                let Icon = Wrench
                if (service.id === 'ollama') Icon = Cpu
                if (service.id === 'kimi') Icon = Globe
                if (service.id === 'windows_control') Icon = Cpu
                if (service.id === 'mcpilot') Icon = Wrench
                return (
                  <div
                    key={service.id}
                    className="flex items-center justify-between rounded-xl border border-kairos-border/20 bg-kairos-surface-elevated/40 p-4 transition-colors hover:bg-kairos-surface-elevated/60"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 rounded-lg bg-kairos-border/20 p-2">
                        <Icon className="h-4 w-4 text-kairos-text" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-medium">{service.name}</h4>
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              service.enabled ? 'bg-emerald-400 animate-pulse' : 'bg-kairos-text-muted/30'
                            }`}
                          />
                        </div>
                        <p className="text-xs text-kairos-text-muted mt-0.5">{service.description}</p>
                      </div>
                    </div>
                    <Button
                      variant={service.enabled ? 'subtle' : 'default'}
                      size="sm"
                      onClick={() => handleToggle(service.id, service.enabled)}
                      className="gap-1.5 rounded-lg text-xs"
                    >
                      {service.enabled ? (
                        <>
                          <Square className="h-3 w-3 fill-current" />
                          Stop
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3 fill-current" />
                          Start
                        </>
                      )}
                    </Button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Available Tools (Registry) */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-kairos-text-muted/85 flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5" />
              Available Registry Tools
            </h3>

            {/* Standard Tools */}
            {standardTools.length > 0 && (
              <div className="grid gap-2">
                {standardTools.map((tool) => (
                  <div
                    key={tool.id}
                    className="flex items-start justify-between rounded-xl border border-kairos-border/10 bg-kairos-surface-elevated/10 p-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <Wrench className="h-3.5 w-3.5 text-kairos-text-muted mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-xs font-medium text-kairos-text">{tool.name}</h4>
                        <p className="text-[11px] text-kairos-text-muted mt-0.5">{tool.description}</p>
                      </div>
                    </div>
                     <span className={`h-1.5 w-1.5 rounded-full mt-1.5 shrink-0 ${tool.enabled ? 'bg-emerald-400/80' : 'bg-kairos-text-muted/30'}`} />
                  </div>
                ))}
              </div>
            )}

            {/* Gmail Tools Group */}
            {gmailTools.length > 0 && (
              <div className="mt-4 space-y-2">
                <h4 className="text-[11px] font-semibold text-kairos-text-muted flex items-center gap-1 pl-1">
                  <Mail className="h-3 w-3" />
                  Gmail Integration (Composio)
                </h4>
                <div className="grid gap-2">
                  {gmailTools.map((tool) => (
                    <div
                      key={tool.id}
                      className="flex items-start justify-between rounded-xl border border-kairos-border/10 bg-kairos-surface-elevated/10 p-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <Mail className="h-3.5 w-3.5 text-sky-400/70 mt-0.5 shrink-0" />
                        <div>
                          <h4 className="text-xs font-medium text-kairos-text">
                            {tool.name.replace('Gmail: ', '')}
                          </h4>
                          <p className="text-[11px] text-kairos-text-muted mt-0.5">{tool.description}</p>
                        </div>
                      </div>
                      <span className={`h-1.5 w-1.5 rounded-full mt-1.5 shrink-0 ${tool.enabled ? 'bg-emerald-400/80' : 'bg-kairos-text-muted/30'}`} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
