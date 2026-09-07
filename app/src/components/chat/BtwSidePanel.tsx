import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Trash2,
  Send,
  Square,
  Sparkles,
  FileText,
  Cpu,
} from 'lucide-react'
import { useKairosStore } from '@/store/useKairosStore'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { StreamingIndicator } from '@/components/chat/StreamingIndicator'

export function BtwSidePanel() {
  const btwOpen = useKairosStore((s) => s.btwOpen)
  const activeConversationId = useKairosStore((s) => s.activeConversationId)
  const btwMessagesRecord = useKairosStore((s) => s.btwMessages)
  const btwMessages = btwMessagesRecord[activeConversationId ?? 'default'] ?? []
  const btwStreaming = useKairosStore((s) => s.btwStreaming)
  const btwIncludeContext = useKairosStore((s) => s.btwIncludeContext)
  const btwModel = useKairosStore((s) => s.btwModel)
  const setBtwOpen = useKairosStore((s) => s.setBtwOpen)
  const setBtwIncludeContext = useKairosStore((s) => s.setBtwIncludeContext)
  const setBtwModel = useKairosStore((s) => s.setBtwModel)
  const sendBtwMessage = useKairosStore((s) => s.sendBtwMessage)
  const cancelBtwMessage = useKairosStore((s) => s.cancelBtwMessage)
  const clearBtwChat = useKairosStore((s) => s.clearBtwChat)

  const [inputVal, setInputVal] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll when messages stream or are added
  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector(
        '[data-radix-scroll-area-viewport]'
      )
      if (scrollContainer) {
        scrollContainer.scrollTo({
          top: scrollContainer.scrollHeight,
          behavior: 'smooth',
        })
      }
    }
  }, [btwMessages.length, btwStreaming, btwMessages[btwMessages.length - 1]?.content])

  const handleSend = () => {
    const text = inputVal.trim()
    if (!text || btwStreaming) return
    sendBtwMessage(text)
    setInputVal('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }

  return (
    <AnimatePresence mode="wait">
      {btwOpen && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 420, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 220 }}
          className="h-full border-l border-kairos-border/30 bg-kairos-bg-deep/85 backdrop-blur-xl flex flex-col z-20 shrink-0 relative overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-kairos-border/30 px-4 py-3 bg-kairos-surface-elevated/40">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-kairos-accent animate-pulse" />
              <span className="font-semibold text-sm tracking-wide text-kairos-accent">
                Assistant AI
              </span>
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={clearBtwChat}
                title="Clear Chat"
                className="tap-target-44 text-kairos-text-muted hover:text-red-400 hover:bg-red-500/10"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setBtwOpen(false)}
                title="Close Side Panel"
                className="tap-target-44 text-kairos-text-muted hover:text-kairos-text"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Context Reference Option */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-kairos-border/20 bg-kairos-surface/25 text-xs text-kairos-text-muted">
            <div className="flex items-center gap-1.5 font-medium">
              <FileText className="h-3.5 w-3.5 text-kairos-accent-muted" />
              <span>Reference Active Main Chat</span>
            </div>
            <button
              onClick={() => setBtwIncludeContext(!btwIncludeContext)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-1 focus:ring-kairos-accent/50 ${
                btwIncludeContext ? 'bg-kairos-accent' : 'bg-kairos-border/60'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  btwIncludeContext ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
          
          {/* Model Selection Option */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-kairos-border/20 bg-kairos-surface/25 text-xs text-kairos-text-muted">
            <div className="flex items-center gap-1.5 font-medium">
              <Cpu className="h-3.5 w-3.5 text-kairos-accent-muted" />
              <span>Model Selection</span>
            </div>
            <select
              value={btwModel}
              onChange={(e) => setBtwModel(e.target.value)}
              className="bg-kairos-bg-deep/80 text-kairos-text border border-kairos-border/40 rounded px-2 py-1 text-xs focus:outline-none focus:border-kairos-accent/50 cursor-pointer max-w-[150px]"
              style={{ backgroundColor: '#020617', color: '#f1f5f9' }}
            >
              <option value="auto" style={{ backgroundColor: '#020617', color: '#f1f5f9' }} className="bg-kairos-bg-deep text-kairos-text">Auto-Select</option>
              <option value="zai-glm-4.7" style={{ backgroundColor: '#020617', color: '#f1f5f9' }} className="bg-kairos-bg-deep text-kairos-text">GLM 4.7</option>
              <option value="openai/gpt-oss-120b" style={{ backgroundColor: '#020617', color: '#f1f5f9' }} className="bg-kairos-bg-deep text-kairos-text">GPT-OSS 120B</option>
              <option value="mistral-large-latest" style={{ backgroundColor: '#020617', color: '#f1f5f9' }} className="bg-kairos-bg-deep text-kairos-text">Mistral Large</option>
              <option value="nvidia/nemotron-3-super-120b-a12b:free" style={{ backgroundColor: '#020617', color: '#f1f5f9' }} className="bg-kairos-bg-deep text-kairos-text">Nemotron 3 Super (Free)</option>
              <option value="nvidia/nemotron-3-ultra-550b-a55b" style={{ backgroundColor: '#020617', color: '#f1f5f9' }} className="bg-kairos-bg-deep text-kairos-text">Nemotron 3 Ultra</option>
              <option value="poolside/laguna-xs.2:free" style={{ backgroundColor: '#020617', color: '#f1f5f9' }} className="bg-kairos-bg-deep text-kairos-text">Laguna XS (Free)</option>
              <option value="poolside/laguna-xs.2" style={{ backgroundColor: '#020617', color: '#f1f5f9' }} className="bg-kairos-bg-deep text-kairos-text">Laguna XS</option>
              <option value="poolside/laguna-m.1:free" style={{ backgroundColor: '#020617', color: '#f1f5f9' }} className="bg-kairos-bg-deep text-kairos-text">Laguna M.1 (Free)</option>
              <option value="poolside/laguna-m.1" style={{ backgroundColor: '#020617', color: '#f1f5f9' }} className="bg-kairos-bg-deep text-kairos-text">Laguna M.1</option>
            </select>
          </div>

          {/* Messages List */}
          <div className="flex-1 min-h-0 relative" ref={scrollRef}>
            <ScrollArea className="h-full px-4 py-4">
              {btwMessages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 mt-12">
                  <div className="h-10 w-10 rounded-full border border-kairos-border bg-kairos-surface flex items-center justify-center mb-3">
                    <Sparkles className="h-5 w-5 text-kairos-text-muted/60" />
                  </div>
                  <h3 className="text-sm font-medium text-kairos-text">
                    Assistant AI Composer
                  </h3>
                  <p className="text-xs text-kairos-text-muted mt-1.5 max-w-[240px] leading-relaxed">
                    Ask side questions and request background tasks without disrupting your main planning session.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {btwMessages.map((msg, index) => {
                    const isUser = msg.role === 'user'
                    const awaitingFirstToken =
                      msg.role === 'assistant' &&
                      msg.status === 'streaming' &&
                      !msg.content?.trim()

                    return (
                      <div
                        key={index}
                        className={`flex flex-col w-full ${
                          isUser ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`max-w-[88%] text-[13.5px] leading-relaxed rounded-xl px-3 py-2 border ${
                            isUser
                              ? 'rounded-tr-none border-kairos-accent/20 bg-gradient-to-br from-kairos-accent/16 to-kairos-accent/[0.04] text-kairos-text shadow-sm'
                              : 'rounded-tl-none border-kairos-border/30 bg-kairos-border/10 text-kairos-text/92 backdrop-blur-md'
                          }`}
                        >
                          {!isUser && (
                            <p className="mb-0.5 text-[10px] font-semibold text-kairos-accent/75">
                              Assistant AI
                            </p>
                          )}
                          <p className="whitespace-pre-wrap break-words">
                            {msg.content}
                          </p>
                          {awaitingFirstToken && (
                            <StreamingIndicator
                              variant="bubble"
                              className="scale-75 origin-left mt-1"
                            />
                          )}
                        </div>
                        {msg.status === 'failed' && (
                          <span className="text-[10px] text-red-400 mt-1 pl-1">
                            Generation failed or stopped.
                          </span>
                        )}
                        {msg.timestamp && (
                          <span
                            className={`mt-1 text-[9px] tracking-wide text-kairos-text-muted/40 ${
                              isUser ? 'mr-1 text-right' : 'ml-1 text-left'
                            }`}
                          >
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </ScrollArea>
          </div>

          {/* Composer Input */}
          <div className="border-t border-kairos-border/30 p-3 bg-kairos-surface-elevated/40 backdrop-blur-md">
            <div className="relative flex items-end gap-1.5 border border-kairos-border/50 rounded-xl bg-kairos-bg-deep/70 px-3 py-2 focus-within:border-kairos-accent/40 focus-within:ring-1 focus-within:ring-kairos-accent/20 transition-all">
              <textarea
                ref={textareaRef}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                onInput={handleInput}
                placeholder="Ask Assistant... (/council for debate mode)"
                rows={1}
                disabled={btwStreaming}
                className="flex-1 max-h-[120px] resize-none bg-transparent py-1 text-xs text-kairos-text placeholder:text-kairos-text-muted/50 outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
              />

              <div className="flex items-center">
                {btwStreaming ? (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={cancelBtwMessage}
                    title="Stop Generating"
                    className="h-7 w-7 rounded-lg text-kairos-text-muted hover:text-red-400 hover:bg-red-500/10"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleSend}
                    disabled={!inputVal.trim()}
                    className="h-7 w-7 rounded-lg text-kairos-accent hover:bg-kairos-accent/10 disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
