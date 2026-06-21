import { motion } from 'framer-motion'
import { ChatList } from '@/components/shell/ChatList'
import { ToolsMcpPanel } from '@/components/shell/ToolsMcpPanel'
import { InfoPanel } from '@/components/shell/InfoPanel'
import { SidebarCollapsedRail } from '@/components/shell/SidebarCollapsedRail'
import {
  SidebarBrand,
  SidebarCollapseToggle,
  SidebarNewChat,
  SidebarSearch,
  SidebarSettings,
  ThemeToggle,
} from '@/components/sidebar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useKairosMotion } from '@/lib/motion'
import { kairosTokens } from '@/theme/tokens'
import { useFilteredConversations, useKairosStore } from '@/store/useKairosStore'

const contentVariants = {
  expanded: {
    opacity: 1,
    x: 0,
    transition: { staggerChildren: 0.035, delayChildren: 0.04 },
  },
  collapsed: {
    opacity: 0,
    x: -10,
    transition: { duration: 0.16, ease: kairosTokens.motion.ease.out },
  },
}

const itemVariants = {
  expanded: { opacity: 1, x: 0, transition: { duration: 0.22, ease: kairosTokens.motion.ease.out } },
  collapsed: { opacity: 0, x: -6 },
}

export function Sidebar() {
  const { sidebar: sidebarTransition } = useKairosMotion()
  const collapsed = useKairosStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useKairosStore((s) => s.toggleSidebar)
  const createConversation = useKairosStore((s) => s.createConversation)
  const setActiveConversation = useKairosStore((s) => s.setActiveConversation)
  const activeConversationId = useKairosStore((s) => s.activeConversationId)
  const connectionStatus = useKairosStore((s) => s.connectionStatus)
  const chatSearch = useKairosStore((s) => s.chatSearch)
  const setChatSearch = useKairosStore((s) => s.setChatSearch)
  const setSettingsOpen = useKairosStore((s) => s.setSettingsOpen)
  const conversations = useFilteredConversations()

  return (
    <motion.aside
      initial={false}
      animate={{
        width: collapsed
          ? kairosTokens.layout.sidebarCollapsed
          : kairosTokens.layout.sidebarExpanded,
      }}
      transition={sidebarTransition}
      className="relative z-20 flex h-full shrink-0 flex-col overflow-hidden border-r border-kairos-border/50 bg-kairos-surface/50 backdrop-blur-2xl"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          background:
            'linear-gradient(180deg, hsl(var(--kairos-accent) / 0.04) 0%, transparent 28%, transparent 100%)',
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-kairos-accent/15 to-transparent"
        aria-hidden
      />

      <div className="relative h-full w-full">
        {/* Expanded — crossfades with rail instead of wait-swap */}
        <motion.div
          className="absolute inset-0 flex min-w-0 flex-col"
          variants={contentVariants}
          initial={false}
          animate={collapsed ? 'collapsed' : 'expanded'}
          style={{ pointerEvents: collapsed ? 'none' : 'auto' }}
          aria-hidden={collapsed}
        >
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-between px-4 pb-3 pt-5"
            style={{ paddingTop: 'max(20px, env(titlebar-area-height, 36px))' }}
          >
            <SidebarBrand />
            <SidebarCollapseToggle collapsed={collapsed} onToggle={toggleSidebar} />
          </motion.div>

          <motion.div variants={itemVariants} className="px-3 pb-3">
            <SidebarNewChat onClick={createConversation} />
          </motion.div>

          <motion.div variants={itemVariants} className="px-3 pb-3">
            <SidebarSearch value={chatSearch} onChange={setChatSearch} />
          </motion.div>

          <ScrollArea className="min-h-0 flex-1">
            <motion.div variants={itemVariants}>
              <ChatList
                conversations={conversations}
                activeId={activeConversationId}
                collapsed={false}
                onSelect={setActiveConversation}
              />
            </motion.div>
          </ScrollArea>

          <motion.div
            variants={itemVariants}
            className="mt-auto space-y-3 border-t border-kairos-border/40 bg-kairos-bg/20 py-3 backdrop-blur-sm"
          >
            <ToolsMcpPanel collapsed={false} />
            <InfoPanel collapsed={false} connectionStatus={connectionStatus} />
            <div className="flex items-center justify-between px-3">
              <SidebarSettings className="w-auto" onClick={() => setSettingsOpen(true)} />
              <ThemeToggle />
            </div>
          </motion.div>
        </motion.div>

        {/* Collapsed rail — fades in as width settles */}
        <motion.div
          className="absolute inset-0 flex flex-col"
          initial={false}
          animate={{
            opacity: collapsed ? 1 : 0,
            x: collapsed ? 0 : -6,
          }}
          transition={{
            opacity: { duration: 0.2, delay: collapsed ? 0.06 : 0, ease: kairosTokens.motion.ease.out },
            x: { duration: 0.22, ease: kairosTokens.motion.ease.out },
          }}
          style={{ pointerEvents: collapsed ? 'auto' : 'none' }}
          aria-hidden={!collapsed}
        >
          <SidebarCollapsedRail
            onExpand={toggleSidebar}
            onNewChat={createConversation}
            conversationCount={conversations.length}
            connectionStatus={connectionStatus}
          />
        </motion.div>
      </div>
    </motion.aside>
  )
}
