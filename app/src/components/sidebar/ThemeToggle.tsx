import { Sun, Moon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useKairosStore } from '@/store/useKairosStore'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
  className?: string
  compact?: boolean
}

export function ThemeToggle({ className, compact = false }: ThemeToggleProps) {
  const theme = useKairosStore((s) => s.theme)
  const toggleTheme = useKairosStore((s) => s.toggleTheme)

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn(
        'tap-target-44 relative flex h-8 w-8 items-center justify-center rounded-lg text-kairos-text-muted transition-colors hover:text-kairos-text hover:bg-kairos-border/20',
        compact ? 'h-9 w-9' : '',
        className
      )}
      onClick={toggleTheme}
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'dark' ? (
          <motion.div
            key="moon"
            initial={{ scale: 0.6, rotate: 90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.6, rotate: -90, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Moon className="h-[18px] w-[18px] text-kairos-accent" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ scale: 0.6, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.6, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Sun className="h-[18px] w-[18px] text-amber-500" />
          </motion.div>
        )}
      </AnimatePresence>
    </Button>
  )
}
