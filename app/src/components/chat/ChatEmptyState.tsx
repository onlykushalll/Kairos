import { motion, useReducedMotion } from 'framer-motion'
import { Clock, Sparkles, Wrench, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { kairosTokens } from '@/theme/tokens'

const DEFAULT_PROMPTS = [
  'Summarize my day',
  'Design a voice pipeline',
  'Review architecture',
] as const

const PROMPT_ICONS = [Clock, Zap, Wrench] as const

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
}

const item = {
  hidden: { opacity: 0, y: 10, filter: 'blur(3px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.38, ease: kairosTokens.motion.ease.out },
  },
}

export interface ChatEmptyStateProps {
  onSelectPrompt?: (prompt: string) => void
  prompts?: readonly string[]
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
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-kairos-accent/[0.06] blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-kairos-glow/[0.04] blur-2xl" />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.35]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="kairos-grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="0.6" fill="rgba(56,189,248,0.12)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#kairos-grid)" />
        </svg>
      </div>

      <motion.div variants={item} className="relative mb-8">
        <motion.div
          className="absolute inset-0 rounded-3xl bg-kairos-accent/20 blur-xl"
          animate={
            reduced
              ? { opacity: 0.35 }
              : { opacity: [0.22, 0.4, 0.22], scale: [0.97, 1.02, 0.97] }
          }
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
          }
        />
        <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-3xl border border-kairos-border/60 bg-kairos-surface-elevated/80 shadow-glow backdrop-blur-xl">
          <Sparkles className="h-8 w-8 text-kairos-accent" strokeWidth={1.5} />
        </div>
      </motion.div>

      <motion.h2
        variants={item}
        className="font-display text-[1.75rem] font-light tracking-tight text-kairos-text"
      >
        What shall we explore?
      </motion.h2>

      <motion.p
        variants={item}
        className="mt-3 max-w-md text-sm leading-relaxed text-kairos-text-muted"
      >
        KAIROS is your temporal intelligence layer — ask anything, switch to
        voice, or connect tools to extend capability.
      </motion.p>

      <motion.div
        variants={item}
        className="mt-10 flex w-full max-w-lg flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-center"
      >
        {prompts.map((prompt, index) => {
          const Icon = PROMPT_ICONS[index % PROMPT_ICONS.length]
          return (
            <motion.button
              key={prompt}
              type="button"
              whileHover={reduced ? undefined : { y: -1.5, transition: { duration: 0.18 } }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
              onClick={() => onSelectPrompt?.(prompt)}
              className="group flex items-center gap-2.5 rounded-xl border border-kairos-border/40 bg-kairos-border/10 px-4 py-3 text-left text-sm text-kairos-text-muted transition-colors hover:border-kairos-accent/25 hover:bg-kairos-accent/[0.04] hover:text-kairos-text focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-kairos-accent/40 sm:min-w-[200px]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-kairos-accent/10 text-kairos-accent transition-colors group-hover:bg-kairos-accent/15">
                <Icon className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
              <span className="leading-snug">{prompt}</span>
            </motion.button>
          )
        })}
      </motion.div>

      <motion.p
        variants={item}
        className="mt-8 text-[11px] font-medium text-kairos-text-muted/45"
      >
        Enter to send · Shift+Enter for newline
      </motion.p>
    </motion.div>
  )
}
