import { useEffect, useState } from 'react'
import { useKairosStore } from '@/store/useKairosStore'
import { wsClient } from '@/lib/websocket'
import { ShieldAlert, ShieldCheck, XOctagon, Zap } from 'lucide-react'

export function McpControlOverlay() {
  const mcpConsentRequest = useKairosStore((s) => s.mcpConsentRequest)
  const mcpGlowActive = useKairosStore((s) => s.mcpGlowActive)
  const mcpGlowTool = useKairosStore((s) => s.mcpGlowTool)
  const approveMcpConsent = useKairosStore((s) => s.approveMcpConsent)
  const rejectMcpConsent = useKairosStore((s) => s.rejectMcpConsent)

  // Countdown timer state for consent toast
  const [secondsLeft, setSecondsLeft] = useState(3)

  // Reset countdown whenever a new request arrives
  useEffect(() => {
    if (mcpConsentRequest) {
      setSecondsLeft(3)
    }
  }, [mcpConsentRequest])

  // Countdown tick logic
  useEffect(() => {
    if (!mcpConsentRequest) return

    if (secondsLeft <= 0) {
      // Auto-approve when timer reaches 0
      approveMcpConsent()
      return
    }

    const timer = setTimeout(() => {
      setSecondsLeft((s) => s - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [mcpConsentRequest, secondsLeft, approveMcpConsent])

  const handleStopExecution = () => {
    // Abort both main and side-chat pipelines and processes
    wsClient.cancelMessage()
    wsClient.cancelBtwMessage()
    
    // Reset local consent/glow states in store just in case
    useKairosStore.setState({
      mcpConsentRequest: null,
      mcpGlowActive: false,
      mcpGlowTool: null,
      isStreaming: false,
      btwStreaming: false
    })
  }

  return (
    <>
      {/* 1. MCP CONSENT TOAST NOTIFICATION */}
      {mcpConsentRequest && (
        <div className="fixed bottom-6 right-6 z-[9999] flex w-[360px] animate-slide-in flex-col gap-3 rounded-lg border border-yellow-500/30 bg-[#0c121e]/95 p-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] backdrop-blur-md">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-500">
              <ShieldAlert className="h-5 w-5 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-yellow-500">
                PC Control Request
              </h4>
              <p className="mt-1 text-xs text-kairos-text-muted leading-relaxed">
                Kairos is requesting execution of OS tool:{' '}
                <span className="font-mono text-yellow-500/90 font-medium">
                  {mcpConsentRequest.tool_name}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-kairos-border/20 pt-3 mt-1">
            <span className="text-[10px] font-medium text-yellow-500/70">
              Auto-approving in <span className="text-xs font-bold font-mono">{secondsLeft}</span>s...
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={rejectMcpConsent}
                className="rounded px-2.5 py-1 text-xs font-semibold border border-red-500/30 text-red-400 hover:bg-red-500/10 transition duration-150"
              >
                No
              </button>
              <button
                onClick={approveMcpConsent}
                className="rounded bg-yellow-500 px-3 py-1 text-xs font-bold text-[#060a12] hover:bg-yellow-400 active:scale-95 transition duration-150 flex items-center gap-1 shadow-md shadow-yellow-500/20"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. GLOWING BORDERS & USER CONTROL LOCK OVERLAY */}
      {mcpGlowActive && (
        <div className="pointer-events-auto fixed inset-0 z-[9990] flex flex-col items-center justify-start bg-black/10 backdrop-blur-[0.5px]">
          {/* Glowing screen borders */}
          <div className="pointer-events-none absolute inset-0 border-[3px] border-yellow-500/80 shadow-[inset_0_0_30px_rgba(234,179,8,0.35),0_0_20px_rgba(234,179,8,0.2)] animate-pulse" />

          {/* Controls paused header warning & failsafe stop button */}
          <div className="mt-8 flex items-center gap-3.5 rounded-full border border-yellow-500/30 bg-[#0c121e]/90 px-5 py-2.5 shadow-2xl backdrop-blur-md animate-fade-in">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-500">
              <Zap className="h-3.5 w-3.5 animate-bounce" />
            </div>
            <span className="text-xs font-semibold tracking-wide text-yellow-500/90">
              OS Control Locked: executing <span className="font-mono text-yellow-400">{mcpGlowTool || 'OS Tool'}</span>...
            </span>
            <button
              onClick={handleStopExecution}
              className="flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase hover:bg-red-500 active:scale-95 transition duration-150 shadow-lg shadow-red-600/30"
            >
              <XOctagon className="h-3.5 w-3.5" />
              Stop
            </button>
          </div>
        </div>
      )}
    </>
  )
}
