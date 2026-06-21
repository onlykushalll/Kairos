import { Wrench, Settings, Globe, Terminal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useKairosStore } from '@/store/useKairosStore'
import { wsClient } from '@/lib/websocket'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  kimi: Globe,
  windows_control: Terminal,
  mcpilot: Wrench,
}

interface ToolsMcpPanelProps {
  collapsed: boolean
}

export function ToolsMcpPanel({ collapsed }: ToolsMcpPanelProps) {
  const tools = useKairosStore((s) => s.tools)
  const setToolsPanelOpen = useKairosStore((s) => s.setToolsPanelOpen)

  if (collapsed) return null

  const servicesList = [
    { id: 'kimi', name: 'Kimi Browser' },
    { id: 'windows_control', name: 'Windows Control' },
    { id: 'mcpilot', name: 'MCPilot Server' },
  ]

  return (
    <div className="px-2">
      <div className="mb-2 flex items-center justify-between px-2">
        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-kairos-text-muted/60">
          <Wrench className="h-3 w-3" />
          Tools / MCP
        </p>
        <button
          type="button"
          onClick={() => setToolsPanelOpen(true)}
          className="text-kairos-text-muted hover:text-kairos-text transition-colors focus:outline-none"
          aria-label="Manage tools"
        >
          <Settings className="h-3 w-3" />
        </button>
      </div>
      <div className="flex flex-col gap-0.5">
        {servicesList.map((service) => {
          const Icon = iconMap[service.id] ?? Wrench
          const storeTool = tools.find((t) => t.id === service.id)
          const isEnabled = storeTool ? storeTool.enabled : false

          return (
            <button
              key={service.id}
              type="button"
              onClick={() => {
                const action = isEnabled ? 'stop' : 'start'
                wsClient.toggleService(service.id, action)
              }}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs text-kairos-text-muted transition-colors hover:bg-kairos-border/20 hover:text-kairos-text focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-kairos-accent/40"
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-kairos-text-muted/60" />
              <span className="flex-1 truncate text-left">{service.name}</span>
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  isEnabled ? 'bg-emerald-400/85 animate-pulse' : 'bg-kairos-text-muted/30'
                )}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
