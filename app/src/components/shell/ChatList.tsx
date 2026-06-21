import { motion } from 'framer-motion'
import { MessageSquare } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Conversation } from '@/types'

interface ChatListProps {
  conversations: Conversation[]
  activeId: string | null
  collapsed: boolean
  onSelect: (id: string) => void
}

export function ChatList({ conversations, activeId, collapsed, onSelect }: ChatListProps) {
  if (collapsed) return null

  return (
    <div className="flex flex-col gap-0.5 px-2">
      <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-kairos-text-muted/60">
        Recent
      </p>
      {conversations.map((conv, i) => (
        <motion.button
          key={conv.id}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.04 }}
          onClick={() => onSelect(conv.id)}
          className={cn(
            'group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-all',
            activeId === conv.id
              ? 'bg-kairos-accent/10 text-kairos-text'
              : 'text-kairos-text-muted hover:bg-kairos-border/20 hover:text-kairos-text'
          )}
        >
          <MessageSquare
            className={cn(
              'h-3.5 w-3.5 shrink-0',
              activeId === conv.id ? 'text-kairos-accent' : 'text-kairos-text-muted/50'
            )}
          />
          <span className="truncate">{conv.title}</span>
        </motion.button>
      ))}
    </div>
  )
}
