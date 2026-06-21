import { History, MessageSquarePlus, PanelLeft, Search, Settings, Wrench } from 'lucide-react'
import { SidebarBrand, SidebarRailButton, ThemeToggle } from '@/components/sidebar'
import { cn } from '@/lib/utils'
import type { ConnectionStatus } from '@/types'

interface SidebarCollapsedRailProps {
  onExpand: () => void
  onNewChat: () => void
  onSettings?: () => void
  conversationCount: number
  connectionStatus: ConnectionStatus
}

const statusDot: Record<ConnectionStatus, string> = {
  connected: 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]',
  connecting: 'bg-amber-400 animate-pulse',
  disconnected: 'bg-kairos-text-muted/35',
  error: 'bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.5)]',
}

export function SidebarCollapsedRail({
  onExpand,
  onNewChat,
  onSettings,
  conversationCount,
  connectionStatus,
}: SidebarCollapsedRailProps) {
  return (
    <div
      className="flex h-full flex-col items-center py-4"
      style={{ paddingTop: 'max(16px, env(titlebar-area-height, 36px))' }}
    >
      <div className="mb-5">
        <SidebarBrand compact onClick={onExpand} />
      </div>

      <div className="flex flex-1 flex-col items-center gap-1">
        <SidebarRailButton
          icon={MessageSquarePlus}
          label="New chat"
          onClick={onNewChat}
        />
        <SidebarRailButton
          icon={Search}
          label="Search chats"
          onClick={onExpand}
        />
        {conversationCount > 0 && (
          <SidebarRailButton
            icon={History}
            label={`${conversationCount} conversation${conversationCount === 1 ? '' : 's'}`}
            onClick={onExpand}
            badge={conversationCount}
          />
        )}
      </div>

      <div className="flex flex-col items-center gap-2 pb-1">
        <SidebarRailButton icon={Wrench} label="Tools / MCP" onClick={onExpand} />
        <div className="flex flex-col items-center gap-1.5 py-1">
          <span
            className={cn('h-2 w-2 rounded-full', statusDot[connectionStatus])}
            title={connectionStatus}
          />
        </div>
        <ThemeToggle compact />
        <SidebarRailButton icon={PanelLeft} label="Expand sidebar" onClick={onExpand} />
        <SidebarRailButton icon={Settings} label="Settings" onClick={onSettings ?? onExpand} />
      </div>
    </div>
  )
}

/** @deprecated Use SidebarCollapseToggle from @/components/sidebar */
export { SidebarCollapseToggle as SidebarCollapseButton } from '@/components/sidebar'
