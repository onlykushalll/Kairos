import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Sidebar } from '@/components/shell/Sidebar'
import { ModeToggle } from '@/components/shell/ModeToggle'
import { ChatView, ChatComposer, BtwSidePanel } from '@/components/chat'
import { VoiceView } from '@/components/voice/VoiceView'
import { kairosTokens } from '@/theme/tokens'
import { useKairosStore } from '@/store/useKairosStore'
import { SettingsModal } from '@/components/shell/SettingsModal'
import { McpControlOverlay } from '@/components/shell/McpControlOverlay'

export function AppShell() {
  const reduced = useReducedMotion()
  const mode = useKairosStore((s) => s.mode)
  const setMode = useKairosStore((s) => s.setMode)

  const settingsOpen = useKairosStore((s) => s.settingsOpen)
  const setSettingsOpen = useKairosStore((s) => s.setSettingsOpen)

  const modeTransition = reduced
    ? { duration: 0 }
    : kairosTokens.motion.mode

  return (
    <div className="relative flex h-full w-full overflow-hidden bg-kairos-bg">
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(56,189,248,0.05),transparent)]"
        aria-hidden
      />


      <div className="relative z-10 flex h-full w-full">
        <Sidebar />

        <main className="relative flex min-w-0 flex-1 flex-col">
          <header
            className="app-drag-region flex shrink-0 items-center justify-center border-b border-kairos-border/30 bg-kairos-bg/30 px-6 py-3 backdrop-blur-md"
            style={{ paddingTop: 'max(12px, env(titlebar-area-height, 36px))' }}
          >
            <div className="app-no-drag">
              <ModeToggle mode={mode} onChange={setMode} />
            </div>
          </header>

          <div className="relative min-h-0 flex-1 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              {mode === 'chat' ? (
                <motion.div
                  key="chat"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={modeTransition}
                  className="absolute inset-0 flex flex-row"
                >
                  <div className="flex flex-col flex-1 min-w-0 h-full relative">
                    <ChatView />
                    <ChatComposer />
                  </div>
                  <BtwSidePanel />
                </motion.div>
              ) : (
                <motion.div
                  key="voice"
                  initial={{ opacity: 0, scale: 0.992 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.006 }}
                  transition={modeTransition}
                  className="absolute inset-0"
                >
                  <VoiceView />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <McpControlOverlay />
    </div>
  )
}
