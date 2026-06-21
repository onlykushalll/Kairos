import { Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SidebarSettingsProps {
  onClick?: () => void
  className?: string
}

export function SidebarSettings({ onClick, className }: SidebarSettingsProps) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className={cn(
        'tap-target-44 w-full justify-start gap-2 text-kairos-text-muted transition-colors hover:text-kairos-text',
        className
      )}
      onClick={onClick}
    >
      <Settings className="h-4 w-4" />
      Settings
    </Button>
  )
}
