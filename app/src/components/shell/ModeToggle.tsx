import { motion, useReducedMotion } from 'framer-motion'
import { MessageSquare, Mic } from 'lucide-react'
import { cn } from '@/lib/utils'
import { kairosTokens } from '@/theme/tokens'
import type { AppMode } from '@/types'

interface ModeToggleProps {
  mode: AppMode
  onChange: (mode: AppMode) => void
}

const modes: { id: AppMode; label: string; icon: typeof MessageSquare }[] = [
  { id: 'chat', label: 'Chat', icon: MessageSquare },
  { id: 'voice', label: 'Voice', icon: Mic },
]

const indicatorSpring = { type: 'spring' as const, stiffness: 280, damping: 32, mass: 0.9 }

export function ModeToggle({ mode, onChange }: ModeToggleProps) {
  const reduced = useReducedMotion()
  const activeIndex = mode === 'chat' ? 0 : 1

  return (
    <div
      role="tablist"
      aria-label="Interaction mode"
      className="relative flex items-center rounded-2xl border border-kairos-border/50 bg-kairos-surface/60 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl"
    >
      <motion.div
        className="absolute inset-y-1 rounded-xl border border-kairos-accent/20 bg-gradient-to-b from-kairos-accent/18 to-kairos-accent/8 shadow-glow"
        layoutId="mode-indicator"
        transition={reduced ? { duration: 0 } : indicatorSpring}
        style={{
          width: 'calc(50% - 4px)',
          left: `calc(${activeIndex * 50}% + 4px)`,
        }}
      />

      {modes.map(({ id, label, icon: Icon }) => {
        const active = mode === id
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(id)}
            className={cn(
              'relative z-10 flex min-w-[100px] items-center justify-center gap-2 rounded-xl px-4 py-2.5',
              'transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
              active ? 'text-kairos-text' : 'text-kairos-text-muted hover:text-kairos-text/85'
            )}
          >
            <motion.span
              animate={active ? { scale: 1, opacity: 1 } : { scale: 0.94, opacity: 0.65 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.22, ease: kairosTokens.motion.ease.out }
              }
            >
              <Icon
                className={cn(
                  'h-4 w-4 transition-colors duration-200',
                  active ? 'text-kairos-accent' : 'text-kairos-text-muted/70'
                )}
              />
            </motion.span>
            <span className="text-sm font-medium tracking-tight">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
