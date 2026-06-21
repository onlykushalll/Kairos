import { motion, AnimatePresence } from 'framer-motion'
import { X, Sun, Moon, Sparkles, Monitor, Key } from 'lucide-react'
import { useKairosStore } from '@/store/useKairosStore'
import { useKairosMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function SettingsModal() {
  const settingsOpen = useKairosStore((s) => s.settingsOpen)
  const setSettingsOpen = useKairosStore((s) => s.setSettingsOpen)
  const theme = useKairosStore((s) => s.theme)
  const setTheme = useKairosStore((s) => s.setTheme)
  const motionProps = useKairosMotion()

  return (
    <AnimatePresence>
      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={motionProps.fade}
            className="absolute inset-0 bg-black/45 backdrop-blur-md"
            onClick={() => setSettingsOpen(false)}
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={motionProps.spring}
            className={cn(
              "relative z-10 w-full max-w-md overflow-hidden rounded-2xl border bg-kairos-surface/85 p-6 shadow-glow backdrop-blur-2xl transition-colors duration-300",
              "border-kairos-border/80"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-kairos-border/60">
              <h2 className="text-lg font-semibold tracking-tight text-kairos-text flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-kairos-accent" />
                Settings
              </h2>
              <button
                onClick={() => setSettingsOpen(false)}
                className="rounded-lg p-1.5 text-kairos-text-muted hover:bg-kairos-text/[0.06] hover:text-kairos-text transition-colors"
                aria-label="Close settings"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="py-6 space-y-6">
              {/* Appearance / Theme Selector */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-sm font-medium text-kairos-text">Appearance</h3>
                  <p className="text-xs text-kairos-text-muted">Customize the interface theme</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setTheme('light')}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium transition-all duration-200",
                      theme === 'light'
                        ? "border-kairos-accent/30 bg-kairos-accent/10 text-kairos-accent shadow-sm"
                        : "border-kairos-border/60 bg-kairos-text/[0.02] text-kairos-text-muted hover:text-kairos-text hover:bg-kairos-text/[0.04]"
                    )}
                  >
                    <Sun className="h-4 w-4" />
                    Light
                  </button>
                  <button
                    onClick={() => setTheme('dark')}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium transition-all duration-200",
                      theme === 'dark'
                        ? "border-kairos-accent/30 bg-kairos-accent/10 text-kairos-accent shadow-sm"
                        : "border-kairos-border/60 bg-kairos-text/[0.02] text-kairos-text-muted hover:text-kairos-text hover:bg-kairos-text/[0.04]"
                    )}
                  >
                    <Moon className="h-4 w-4" />
                    Dark
                  </button>
                </div>
              </div>

              {/* Other System Settings (Mocked/Clean look) */}
              <div className="space-y-4 pt-4 border-t border-kairos-border/40">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Key className="h-4 w-4 text-kairos-text-muted" />
                    <span className="text-sm font-medium text-kairos-text">API Credentials</span>
                  </div>
                  <span className="text-xs font-mono text-kairos-text-muted/60">Configured</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Monitor className="h-4 w-4 text-kairos-text-muted" />
                    <span className="text-sm font-medium text-kairos-text">Hardware Acceleration</span>
                  </div>
                  <span className="text-xs text-emerald-500 font-medium">Enabled</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end pt-4 border-t border-kairos-border/60">
              <button
                onClick={() => setSettingsOpen(false)}
                className="rounded-xl bg-kairos-text text-kairos-bg px-4 py-2 text-sm font-semibold hover:bg-kairos-text/90 transition-colors"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
