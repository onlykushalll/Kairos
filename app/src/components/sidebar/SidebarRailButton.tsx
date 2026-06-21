import type { ComponentType } from 'react'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

interface SidebarRailButtonProps {
  icon: ComponentType<{ className?: string }>
  label: string
  onClick?: () => void
  active?: boolean
  badge?: number
}

export function SidebarRailButton({
  icon: Icon,
  label,
  onClick,
  active = false,
  badge,
}: SidebarRailButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onClick}
          aria-label={label}
          className={cn(
            'relative text-kairos-text-muted transition-all hover:bg-kairos-border/20 hover:text-kairos-text',
            active && 'bg-kairos-accent/10 text-kairos-accent'
          )}
        >
          <Icon className="h-4 w-4" />
          {badge !== undefined && badge > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-kairos-accent/90 px-0.5 text-[9px] font-semibold text-white">
              {badge > 9 ? '9+' : badge}
            </span>
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right" className="text-xs">
        {label}
      </TooltipContent>
    </Tooltip>
  )
}
