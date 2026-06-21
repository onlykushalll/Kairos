import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { kairosTokens } from '@/theme/tokens'
import { localScienceFacts } from '@/lib/scienceFacts'

export interface StreamingIndicatorProps {
  className?: string
  /** inline = dots only; bubble = wrapped in assistant-style shell */
  variant?: 'inline' | 'bubble'
}

const dotTransition = (delay: number, reduced: boolean) =>
  reduced
    ? { duration: 0 }
    : {
        duration: 1.1,
        repeat: Infinity,
        delay,
        ease: [0.45, 0, 0.55, 1] as const,
      }

// Module-level global Set to track shown science facts across the entire app lifetime (preventing duplicates completely)
const globalShownFactIndices = new Set<number>()

export function StreamingIndicator({
  className,
  variant = 'inline',
}: StreamingIndicatorProps) {
  const reduced = useReducedMotion()
  const [factText, setFactText] = useState('')
  const [factCategory, setFactCategory] = useState('')

  useEffect(() => {
    if (variant !== 'bubble') return

    const fetchNextFact = () => {
      if (globalShownFactIndices.size >= localScienceFacts.length) {
        setFactCategory('Database Status')
        setFactText('Facts depleted. Please upload a new batch of facts to the database.')
        return
      }

      let idx = Math.floor(Math.random() * localScienceFacts.length)
      while (globalShownFactIndices.has(idx) && globalShownFactIndices.size < localScienceFacts.length) {
        idx = Math.floor(Math.random() * localScienceFacts.length)
      }

      globalShownFactIndices.add(idx)
      const fact = localScienceFacts[idx]
      setFactCategory(fact.category)
      setFactText(fact.text)
    }

    // Load first fact immediately
    fetchNextFact()

    // Update fact every 10 seconds
    const interval = setInterval(fetchNextFact, 10000)
    return () => clearInterval(interval)
  }, [variant])

  const dots = (
    <div className="flex items-center gap-1.5" aria-label="Assistant is thinking" role="status">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-[5px] w-[5px] rounded-full bg-kairos-accent/90"
          animate={
            reduced
              ? { opacity: 0.6 }
              : {
                  opacity: [0.3, 0.95, 0.3],
                  y: [0, -2.5, 0],
                }
          }
          transition={dotTransition(i * 0.16, Boolean(reduced))}
        />
      ))}
    </div>
  )

  if (variant === 'bubble') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduced ? { duration: 0 } : kairosTokens.motion.message}
        className={cn('flex w-full justify-start', className)}
      >
        <div className="rounded-2xl rounded-bl-md border border-kairos-border/40 bg-kairos-border/10 p-5 glass-border max-w-[450px] shadow-lg flex flex-col gap-4">
          <div className="flex items-center gap-3">
            {dots}
            <span className="text-[11px] font-semibold text-kairos-accent animate-pulse">
              Thinking...
            </span>
          </div>
          
          <AnimatePresence mode="wait">
            {factText && (
              <motion.div
                key={factText}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-1.5 border-t border-kairos-border/30 pt-3 relative overflow-hidden pb-1"
              >
                <div className="flex items-center justify-between text-[10px] font-semibold">
                  <div className="flex items-center gap-1.5 text-kairos-text-muted/70">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-kairos-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-kairos-accent"></span>
                    </span>
                    <span>Live Science Feed</span>
                    <span>•</span>
                    <span className="text-kairos-accent/90">{factCategory}</span>
                  </div>
                </div>
                <p className="text-xs text-kairos-text/90 italic leading-relaxed font-medium pr-1">
                  "{factText}"
                </p>
                {/* 5-second progress bar */}
                <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-kairos-border/10">
                  <motion.div
                    key={`bar-${factText}`}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 10, ease: 'linear' }}
                    className="h-full bg-gradient-to-r from-kairos-accent/40 to-kairos-accent/90"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    )
  }

  return <div className={cn('px-1 py-1', className)}>{dots}</div>
}

