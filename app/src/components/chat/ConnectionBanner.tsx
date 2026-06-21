import { motion } from 'framer-motion'
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react'
import { useKairosStore } from '@/store/useKairosStore'
import { wsClient } from '@/lib/websocket'

export function ConnectionBanner() {
  const status = useKairosStore((s) => s.connectionStatus)

  if (status === 'connected') return null

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      className="w-full overflow-hidden bg-kairos-bg"
    >
      <div className="mx-auto max-w-3xl px-6 pt-4">
        {status === 'connecting' ? (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/10 px-4 py-2.5 text-sm text-yellow-500 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Reconnecting to Kairos...</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-sm text-red-500 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              <span>Connection lost. Retrying...</span>
            </div>
            <button
              onClick={() => wsClient.connect()}
              className="flex items-center gap-1.5 rounded-lg bg-red-500/15 px-3 py-1 text-xs font-medium hover:bg-red-500/25 transition-colors"
            >
              <RefreshCw className="h-3 w-3" />
              Retry now
            </button>
          </div>
        )}
      </div>
    </motion.div>
  )
}
