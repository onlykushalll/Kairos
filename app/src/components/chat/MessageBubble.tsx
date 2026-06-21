import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { kairosTokens } from '@/theme/tokens'
import type { Message } from '@/types'
import { useKairosStore } from '@/store/useKairosStore'

export interface MessageBubbleProps {
  message: Message
  showLabel?: boolean
  index?: number
}

export function MessageBubble({ message, showLabel = true, index = 0 }: MessageBubbleProps) {
  const reduced = useReducedMotion()
  const isUser = message.role === 'user'
  const isAssistant = message.role === 'assistant'
  const hasContent = Boolean(message.content?.trim())
  const retryMessage = useKairosStore((s) => s.retryMessage)

  return (
    <div className={cn('flex flex-col w-full', isUser ? 'items-end' : 'items-start')}>
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 8, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{
          ...kairosTokens.motion.message,
          delay: reduced ? 0 : Math.min(index * kairosTokens.motion.stagger, 0.12),
        }}
        className={cn('flex w-full gap-3', isUser ? 'justify-end' : 'justify-start')}
      >
        {isAssistant && (
          <div
            className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-kairos-accent/20 bg-kairos-accent/10"
            aria-hidden
          >
            <Sparkles className="h-3.5 w-3.5 text-kairos-accent" strokeWidth={2} />
          </div>
        )}

        <div
          className={cn(
            'max-w-[min(680px,82%)] text-[15px] leading-[1.65]',
            isUser
              ? 'rounded-2xl rounded-br-md border border-kairos-accent/20 bg-gradient-to-br from-kairos-accent/16 to-kairos-accent/[0.05] px-4 py-3 text-kairos-text shadow-[0_2px_8px_-2px_hsl(var(--kairos-accent)/0.18)]'
              : 'rounded-2xl rounded-bl-md border border-kairos-border/40 bg-kairos-border/10 px-4 py-3 text-kairos-text/92 glass-border'
          )}
        >
          {isAssistant && showLabel && (
            <p className="mb-1.5 text-[11px] font-semibold text-kairos-accent/75">
              Kairos
            </p>
          )}
          {hasContent ? (
            <p className="whitespace-pre-wrap break-words">{message.content}</p>
          ) : message.streaming ? null : (
            <p className="text-kairos-text-muted/55">…</p>
          )}
        </div>
      </motion.div>

      {message.status === 'failed' && (
        <div className="mt-1.5 text-xs text-kairos-text-muted/70 pr-4">
          Failed to send.
          <button
            onClick={() => retryMessage?.(message.id)}
            className="tap-target-44 text-kairos-accent hover:text-kairos-accent/80 font-medium transition-colors ml-1.5"
          >
            Retry
          </button>
        </div>
      )}

      {message.timestamp && (
        <span
          className={cn(
            'mt-1 text-[10px] tracking-wide text-kairos-text-muted/50 transition-opacity duration-300',
            isUser ? 'mr-1 text-right' : 'ml-10 text-left'
          )}
        >
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      )}
    </div>
  )
}
