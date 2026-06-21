import { motion } from 'framer-motion'
import { MessageSquarePlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SidebarNewChatProps {
  onClick: () => void
  className?: string
}

export function SidebarNewChat({ onClick, className }: SidebarNewChatProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: 0.05 }}
    >
      <Button
        variant="subtle"
        className={cn(
          'group relative w-full justify-start gap-2.5 overflow-hidden glass-border',
          'hover:border-kairos-accent/20 hover:bg-kairos-accent/[0.08]',
          className
        )}
        onClick={onClick}
      >
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
          style={{
            background:
              'linear-gradient(105deg, transparent 40%, hsl(var(--kairos-accent) / 0.06) 50%, transparent 60%)',
          }}
          aria-hidden
        />
        <MessageSquarePlus className="relative h-4 w-4 text-kairos-accent transition-transform group-hover:scale-110" />
        <span className="relative font-medium">New chat</span>
      </Button>
    </motion.div>
  )
}
