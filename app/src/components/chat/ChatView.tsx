import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useActiveConversation, useKairosStore } from '@/store/useKairosStore'
import { ChatEmptyState } from '@/components/chat/ChatEmptyState'
import { MessageBubble } from '@/components/chat/MessageBubble'
import { StreamingIndicator } from '@/components/chat/StreamingIndicator'
import { ConnectionBanner } from '@/components/chat/ConnectionBanner'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import type { Message } from '@/types'

export interface ChatViewProps {
  /** Override store send for empty-state prompts and external wiring */
  onSendMessage?: (text: string) => void
  messages?: Message[]
  isStreaming?: boolean
  className?: string
}

export function ChatView({
  onSendMessage,
  messages: messagesProp,
  isStreaming: isStreamingProp,
  className,
}: ChatViewProps) {
  const conversation = useActiveConversation()
  const storeStreaming = useKairosStore((s) => s.isStreaming)
  const storeSend = useKairosStore((s) => s.sendUserMessage)
  const status = useKairosStore((s) => s.connectionStatus)
  const toast = useKairosStore((s) => s.toast)

  const messages = messagesProp ?? conversation?.messages ?? []
  const isStreaming = isStreamingProp ?? storeStreaming
  const sendMessage = onSendMessage ?? storeSend

  const bottomRef = useRef<HTMLDivElement>(null)
  const isEmpty = messages.length === 0

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, isStreaming, messages[messages.length - 1]?.content])

  const lastMessage = messages[messages.length - 1]
  const showTrailingIndicator =
    isStreaming &&
    lastMessage?.role === 'assistant' &&
    lastMessage.streaming &&
    Boolean(lastMessage.content)

  return (
    <div className={cn('flex min-h-0 flex-1 flex-col relative', className)}>
      <AnimatePresence>
        {status !== 'connected' && <ConnectionBanner />}
      </AnimatePresence>

      <ScrollArea className="flex-1 px-6">
        <div className="mx-auto flex min-h-full max-w-3xl flex-col py-8">
          {isEmpty ? (
            <ChatEmptyState onSelectPrompt={sendMessage} />
          ) : (
            <div className="flex flex-col gap-6">
              {messages.map((msg, index) => {
                if (msg.role === 'system') {
                  return (
                    <div key={msg.id} className="flex justify-center my-2">
                      <span className="text-[11px] text-kairos-text-muted/65 bg-kairos-border/10 rounded-full px-3 py-1.5 border border-kairos-border/20 backdrop-blur-md">
                        {msg.content}
                      </span>
                    </div>
                  )
                }

                const awaitingFirstToken =
                  msg.role === 'assistant' &&
                  msg.streaming &&
                  !msg.content?.trim()

                return (
                  <div key={msg.id} className="flex flex-col gap-1">
                    <MessageBubble message={msg} index={index} />
                    {awaitingFirstToken && (
                      <StreamingIndicator variant="bubble" className="pl-10" />
                    )}
                  </div>
                )
              })}
              {showTrailingIndicator && (
                <StreamingIndicator variant="inline" className="pl-10" />
              )}
            </div>
          )}
          <div ref={bottomRef} aria-hidden />
        </div>
      </ScrollArea>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="absolute bottom-6 right-6 z-50 rounded-xl border border-kairos-border/60 bg-kairos-surface-elevated/90 px-4 py-2.5 shadow-2xl backdrop-blur-xl max-w-sm"
          >
            <div className="flex items-center gap-2 text-sm text-kairos-text">
              <span className="h-2 w-2 rounded-full bg-kairos-accent" />
              <span>{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
