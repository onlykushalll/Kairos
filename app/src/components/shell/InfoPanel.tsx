import { Info, Circle } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ConnectionStatus } from '@/types'

interface InfoPanelProps {
  collapsed: boolean
  connectionStatus: ConnectionStatus
}

const statusLabels: Record<ConnectionStatus, string> = {
  connected: 'Connected',
  connecting: 'Connecting…',
  disconnected: 'Offline',
  error: 'Error',
}

const statusColors: Record<ConnectionStatus, string> = {
  connected: 'bg-emerald-400',
  connecting: 'bg-amber-400 animate-pulse',
  disconnected: 'bg-kairos-text-muted/40',
  error: 'bg-red-400',
}

export function InfoPanel({ collapsed, connectionStatus }: InfoPanelProps) {
  if (collapsed) {
    return (
      <div className="flex justify-center pb-3">
        <Circle className={cn('h-2 w-2 fill-current', statusColors[connectionStatus].replace('bg-', 'text-'))} />
      </div>
    )
  }

  return (
    <div className="px-4 pb-3">
      <div className="flex items-center gap-2 rounded-lg bg-kairos-border/10 px-3 py-2.5 glass-border">
        <Info className="h-3.5 w-3.5 text-kairos-text-muted" />
        <div className="flex-1">
          <p className="text-xs text-kairos-text-muted">Backend</p>
          <p className="text-sm text-kairos-text">{statusLabels[connectionStatus]}</p>
        </div>
        <span className={cn('h-2 w-2 rounded-full', statusColors[connectionStatus])} />
      </div>
    </div>
  )
}
