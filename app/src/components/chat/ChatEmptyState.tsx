import { motion, useReducedMotion } from 'framer-motion'
import { Mail, Bell, Monitor, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { kairosTokens } from '@/theme/tokens'

const DEFAULT_PROMPTS = [
  { text: 'Check my emails from today', icon: Mail },
  { text: 'Remind me at 6pm to review PRs', icon: Bell },
  { text: 'Search web for latest AI releases', icon: Search },
  { text: 'Screenshot my screen and describe it', icon: Monitor },
] as const

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: kairosTokens.motion.ease.out },
  },
}

export interface ChatEmptyStateProps {
  onSelectPrompt?: (prompt: string) => void
  prompts?: readonly { text: string; icon: React.ElementType }[]
  className?: string
}

export function ChatEmptyState({
  onSelectPrompt,
  prompts = DEFAULT_PROMPTS,
  className,
}: ChatEmptyStateProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      variants={reduced ? undefined : container}
      initial={reduced ? false : 'hidden'}
      animate={reduced ? undefined : 'show'}
      className={cn(
        'relative flex flex-1 flex-col items-center justify-center px-6 py-20 text-center',
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-kairos-accent/[0.04] blur-3xl" />
      </div>

      <motion.div variants={item} className="relative mb-6">
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-kairos-accent/60">
          KAIROS
        </p>
      </motion.div>

      <motion.h2
        variants={item}
        className="font-display text-[2rem] font-light tracking-tight text-kairos-text"
      >
        Ask anything.<br />
        <span className="text-kairos-text-muted">Control everything.</span>
      </motion.h2>

      <motion.div
        variants={item}
        className="mt-10 grid w-full max-w-lg grid-cols-2 gap-2"
      >
        {prompts.map((prompt) => {
          const Icon = prompt.icon
          return (
            <motion.button
              key={prompt.text}
              type="button"
              whileHover={reduced ? undefined : { y: -1, transition: { duration: 0.15 } }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              onClick={() => onSelectPrompt?.(prompt.text)}
              className="group flex items-start gap-3 rounded-xl border border-kairos-border/30 bg-kairos-surface/40 px-4 py-3 text-left text-[13px] text-kairos-text-muted transition-all hover:border-kairos-accent/20 hover:bg-kairos-accent/[0.04] hover:text-kairos-text focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-kairos-accent/40"
            >
              <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-kairos-accent/60 transition-colors group-hover:text-kairos-accent/90" strokeWidth={1.5} />
              <span className="leading-snug">{prompt.text}</span>
            </motion.button>
          )
        })}
      </motion.div>

      <motion.p
        variants={item}
        className="mt-8 font-mono text-[10px] tracking-wider text-kairos-text-muted/35"
      >
        Enter to send · Shift+Enter for newline
      </motion.p>
    </motion.div>
  )
}
