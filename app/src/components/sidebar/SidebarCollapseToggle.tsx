import { motion } from 'framer-motion'
import { PanelLeft, PanelLeftClose } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SidebarCollapseToggleProps {
  collapsed: boolean
  onToggle: () => void
  className?: string
}

export function SidebarCollapseToggle({
  collapsed,
  onToggle,
  className,
}: SidebarCollapseToggleProps) {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={onToggle}
      aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      aria-expanded={!collapsed}
      className={cn(
        'text-kairos-text-muted transition-colors hover:bg-kairos-border/20 hover:text-kairos-text',
        className
      )}
    >
      <motion.span
        key={collapsed ? 'expand' : 'collapse'}
        initial={{ opacity: 0, rotate: collapsed ? -8 : 8 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center"
      >
        {collapsed ? (
          <PanelLeft className="h-4 w-4" />
        ) : (
          <PanelLeftClose className="h-4 w-4" />
        )}
      </motion.span>
    </Button>
  )
}
