import { useEffect, useCallback } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppShell } from '@/components/shell/AppShell'
import { StartupLoadingScreen } from '@/components/loading/StartupLoadingScreen'
import { KeyboardShortcutHandler } from '@/components/KeyboardShortcutHandler'
import { kairosTokens } from '@/theme/tokens'
import { useKairosStore } from '@/store/useKairosStore'

export default function App() {
  const reduced = useReducedMotion()
  const loadingComplete = useKairosStore((s) => s.loadingComplete)
  const setLoadingComplete = useKairosStore((s) => s.setLoadingComplete)
  const initBackend = useKairosStore((s) => s.initBackend)

  const handleLoadingComplete = useCallback(() => {
    setLoadingComplete(true)
  }, [setLoadingComplete])

  useEffect(() => {
    const cleanup = initBackend()
    return cleanup
  }, [initBackend])

  return (
    <TooltipProvider>
      <AnimatePresence mode="wait">
        {!loadingComplete ? (
          <StartupLoadingScreen key="loading" onComplete={handleLoadingComplete} />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduced ? { duration: 0 } : kairosTokens.motion.fade}
            className="h-full w-full"
          >
            <KeyboardShortcutHandler />
            <AppShell />
          </motion.div>
        )}
      </AnimatePresence>
    </TooltipProvider>
  )
}
