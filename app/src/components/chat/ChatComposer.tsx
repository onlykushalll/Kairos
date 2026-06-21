import { useRef, useState, useCallback, useEffect } from 'react'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { ArrowUp, Wrench, Square, Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { kairosTokens } from '@/theme/tokens'
import { useKairosStore } from '@/store/useKairosStore'
import { wsClient } from '@/lib/websocket'

export interface ChatComposerProps {
  /** Override store send — receives trimmed message text */
  onSend?: (text: string) => void
  /** Override streaming lock from store */
  isStreaming?: boolean
  disabled?: boolean
  placeholder?: string
  onTools?: () => void
  className?: string
}

export function ChatComposer({
  onSend,
  isStreaming: isStreamingProp,
  disabled = false,
  placeholder = 'Message KAIROS…',
  onTools,
  className,
}: ChatComposerProps) {
  const reduced = useReducedMotion()
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const SLASH_COMMANDS = [
    { name: '/fast', description: 'Bypasses Kimi & Council; runs sub-second response on Groq' },
    { name: '/bypass', description: 'Equivalent to /fast mode routing' },
    { name: '/briefing', description: 'Manually generates morning briefing report' },
    { name: '/clear', description: 'Clears all session databases, facts, and local memory journals' },
    { name: '/clear confirm', description: 'Permanently deletes all data without prompt verification' },
  ]

  const filteredCommands = SLASH_COMMANDS.filter((cmd) =>
    cmd.name.toLowerCase().startsWith(value.toLowerCase())
  )

  const selectCommand = useCallback((commandName: string) => {
    setValue(commandName + ' ')
    setShowSuggestions(false)
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus()
      }
    }, 0)
  }, [])

  const storeSend = useKairosStore((s) => s.sendUserMessage)
  const storeStreaming = useKairosStore((s) => s.isStreaming)

  const composerError = useKairosStore((s) => s.composerError)
  const btwOpen = useKairosStore((s) => s.btwOpen)
  const setBtwOpen = useKairosStore((s) => s.setBtwOpen)

  const theme = useKairosStore((s) => s.theme)
  const isStreaming = isStreamingProp ?? storeStreaming

  const len = value.length
  const showCount = len > 2000
  const isWarning = len >= 8000 && len < 16000
  const isTooLong = len >= 16000
  const canSend = Boolean(value.trim()) && !isStreaming && !disabled && !isTooLong

  const idleBorderColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.08)'
  const focusBorderColor = theme === 'dark' ? 'hsla(210, 100%, 56%, 0.22)' : 'hsla(210, 100%, 45%, 0.25)'
  const idleShadow = theme === 'dark' ? '0 4px 24px -12px rgba(0, 0, 0, 0.4)' : '0 4px 24px -12px rgba(0, 0, 0, 0.08)'
  const focusShadow = theme === 'dark'
    ? '0 0 0 1px hsla(210, 100%, 56%, 0.12), 0 4px 12px -4px hsla(210, 100%, 56%, 0.22)'
    : '0 0 0 1px hsla(210, 100%, 45%, 0.15), 0 4px 12px -4px hsla(210, 100%, 45%, 0.15)'

  useEffect(() => {
    if (!isStreaming) {
      setIsCancelling(false)
    }
  }, [isStreaming])

  const handleSend = useCallback(() => {
    const trimmed = value.trim()
    if (!trimmed || disabled || isTooLong) return

    // Otherwise block sending standard messages if main assistant is busy
    if (isStreaming) return

    if (onSend) {
      onSend(trimmed)
    } else {
      storeSend(trimmed)
    }

    setValue('')
    const el = textareaRef.current
    if (el) el.style.height = 'auto'
  }, [value, isStreaming, disabled, isTooLong, onSend, storeSend])

  const handleStop = () => {
    setIsCancelling(true)
    wsClient.cancelMessage()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (showSuggestions && filteredCommands.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length)
        return
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length)
        return
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        selectCommand(filteredCommands[selectedIndex].name)
        return
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        setShowSuggestions(false)
        return
      }
    }

    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }

  const onChangeText = (text: string) => {
    setValue(text)
    if (useKairosStore.getState().composerError) {
      useKairosStore.setState({ composerError: null })
    }
    if (text.startsWith('/')) {
      setShowSuggestions(true)
      setSelectedIndex(0)
    } else {
      setShowSuggestions(false)
    }
  }

  return (
    <TooltipProvider delayDuration={400}>
      <div
        className={cn(
          'border-t border-kairos-border/30 bg-kairos-bg/80 px-6 pb-6 pt-4 backdrop-blur-xl',
          className
        )}
      >
        <div className="mx-auto max-w-3xl relative">
          <AnimatePresence>
            {showSuggestions && filteredCommands.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="absolute bottom-full left-0 right-0 z-30 mb-2 max-h-60 overflow-y-auto rounded-xl border border-kairos-border/40 bg-kairos-surface-elevated/95 p-1.5 shadow-2xl backdrop-blur-xl"
              >
                <div className="px-3 py-1.5 text-[11px] font-semibold text-kairos-accent/80 border-b border-kairos-border/20 mb-1">
                  Available Commands
                </div>
                {filteredCommands.map((cmd, idx) => {
                  const isSelected = idx === selectedIndex
                  return (
                    <button
                      key={cmd.name}
                      type="button"
                      onClick={() => selectCommand(cmd.name)}
                      className={cn(
                        "w-full text-left flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-all",
                        isSelected
                          ? "bg-kairos-accent/12 text-kairos-text border-l-2 border-kairos-accent pl-2.5 font-medium"
                          : "text-kairos-text/80 hover:bg-kairos-border/10 hover:text-kairos-text"
                      )}
                    >
                      <span className="font-mono text-kairos-accent font-semibold">{cmd.name}</span>
                      <span className="text-[12px] text-kairos-text-muted/70 truncate ml-4 max-w-[65%]">
                        {cmd.description}
                      </span>
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            animate={{
              borderColor: focused ? focusBorderColor : idleBorderColor,
              boxShadow: focused ? focusShadow : idleShadow,
            }}
            transition={reduced ? { duration: 0 } : { duration: 0.22, ease: kairosTokens.motion.ease.out }}
            className="relative rounded-2xl border bg-kairos-surface-elevated/80 backdrop-blur-xl"
          >
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChangeText(e.target.value)}
              onKeyDown={handleKeyDown}
              onInput={handleInput}
              onFocus={() => {
                setFocused(true)
                if (value.startsWith('/')) {
                  setShowSuggestions(true)
                }
              }}
              onBlur={() => {
                setFocused(false)
                setTimeout(() => {
                  setShowSuggestions(false)
                }, 200)
              }}
              placeholder={placeholder}
              rows={1}
              disabled={disabled}
              className="w-full resize-none bg-transparent px-4 pt-4 pb-12 text-[15px] text-kairos-text placeholder:text-kairos-text-muted/45 outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
            />

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="text-kairos-text-muted hover:text-kairos-text"
                      aria-label="Tools"
                      onClick={() => {
                        if (onTools) {
                          onTools()
                        } else {
                          const open = useKairosStore.getState().toolsPanelOpen
                          useKairosStore.getState().setToolsPanelOpen(!open)
                        }
                      }}
                      disabled={disabled}
                    >
                      <Wrench className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top">Tools & MCP</TooltipContent>
                </Tooltip>



                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className={cn(
                        "text-kairos-text-muted hover:text-kairos-text",
                        btwOpen && "text-kairos-accent hover:text-kairos-accent/80 bg-kairos-accent/10"
                      )}
                      aria-label="Assistant AI"
                      onClick={() => setBtwOpen(!btwOpen)}
                      disabled={disabled}
                    >
                      <Sparkles className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top">Assistant AI</TooltipContent>
                </Tooltip>
              </div>

              <div className="flex items-center gap-3">
                {showCount && (
                  <span className={cn('text-[11px] font-mono transition-colors duration-200', isTooLong ? 'text-red-500 font-semibold' : 'text-kairos-text-muted/50')}>
                    {len.toLocaleString()} / {isTooLong ? '16,000' : '8,000'}
                  </span>
                )}
                {isWarning && (
                  <span className="text-[11px] text-yellow-500/80 max-w-[220px] truncate">
                    Message is long — quality may decrease
                  </span>
                )}
                {isTooLong && (
                  <span className="text-[11px] text-red-500 font-semibold">
                    Message too long
                  </span>
                )}

                <motion.div whileTap={reduced ? undefined : { scale: 0.96 }}>
                  {isStreaming ? (
                    <Button
                      size="icon-sm"
                      onClick={handleStop}
                      className={cn(
                        'rounded-full transition-all duration-200 bg-red-500 text-white shadow-glow hover:bg-red-500/90',
                        isCancelling && 'animate-pulse cursor-not-allowed opacity-80'
                      )}
                      aria-label="Stop generation"
                      disabled={isCancelling}
                    >
                      {isCancelling ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Square className="h-3 w-3 fill-current" />
                      )}
                    </Button>
                  ) : (
                    <Button
                      size="icon-sm"
                      onClick={handleSend}
                      disabled={!canSend}
                      className={cn(
                        'rounded-full transition-all duration-200',
                        canSend
                          ? 'bg-kairos-accent text-white shadow-glow hover:bg-kairos-accent/90'
                          : 'bg-kairos-border/15 text-kairos-text-muted'
                      )}
                      aria-label="Send message"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                  )}
                </motion.div>
              </div>
            </div>
          </motion.div>

          {composerError && (
            <p className="mt-2 text-center text-xs text-red-400 font-medium">
              {composerError}
            </p>
          )}

          <p className="mt-2 text-center text-[11px] text-kairos-text-muted/45">
            Enter to send · Shift+Enter for newline
          </p>
        </div>
      </div>
    </TooltipProvider>
  )
}
