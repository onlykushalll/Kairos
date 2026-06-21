import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { VoiceOrb } from '@/components/voice/VoiceOrb'
import { VoiceStateIndicator } from '@/components/voice/VoiceStateIndicator'
import { kairosTokens } from '@/theme/tokens'
import { useKairosStore } from '@/store/useKairosStore'
import { useHoldSpace } from '@/hooks/useHoldSpace'

export function VoiceView() {
  const reduced = useReducedMotion()
  const theme = useKairosStore((s) => s.theme)
  const voiceState = useKairosStore((s) => s.voiceState)
  const isRecording = useKairosStore((s) => s.isRecording)
  const audioLevel = useKairosStore((s) => s.audioLevel)
  const startRecording = useKairosStore((s) => s.startRecording)
  const stopRecording = useKairosStore((s) => s.stopRecording)
  const setAudioLevel = useKairosStore((s) => s.setAudioLevel)

  const { isHolding } = useHoldSpace({
    enabled: true,
    onStart: startRecording,
    onEnd: stopRecording,
  })

  useEffect(() => {
    if (!isRecording && !isHolding) {
      setAudioLevel(0)
      return
    }

    let active = true
    let stream: MediaStream | null = null
    let audioCtx: AudioContext | null = null
    let frame = 0

    const startMic = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        if (!active) {
          stream.getTracks().forEach((t) => t.stop())
          return
        }
        audioCtx = new AudioContext()
        const source = audioCtx.createMediaStreamSource(stream)
        const analyser = audioCtx.createAnalyser()
        analyser.fftSize = 256
        source.connect(analyser)
        const data = new Uint8Array(analyser.frequencyBinCount)

        const tick = () => {
          if (!active) return
          if (audioCtx && audioCtx.state === 'closed') return
          analyser.getByteFrequencyData(data)
          const avg = data.reduce((a, b) => a + b, 0) / data.length / 255
          if (!isNaN(avg)) {
            setAudioLevel(avg)
          }
          frame = requestAnimationFrame(tick)
        }
        tick()
      } catch {
        const tick = () => {
          if (!active) return
          setAudioLevel(0.3 + Math.sin(Date.now() / 200) * 0.15)
          frame = requestAnimationFrame(tick)
        }
        tick()
      }
    }

    startMic()

    return () => {
      active = false
      cancelAnimationFrame(frame)
      stream?.getTracks().forEach((t) => t.stop())
      audioCtx?.close()
    }
  }, [isRecording, isHolding, setAudioLevel])

  const displayState = isHolding || isRecording ? 'recording' : voiceState
  const bgIntensity =
    displayState === 'recording' || displayState === 'listening'
      ? 0.14
      : displayState === 'speaking'
        ? 0.11
        : displayState === 'thinking'
          ? 0.07
          : 0.035

  const bgTransition = reduced
    ? { duration: 0 }
    : { duration: 0.55, ease: kairosTokens.motion.ease.out }

  const isDark = theme === 'dark'
  const glowColor1 = isDark ? '56, 189, 248' : '37, 99, 235'
  const glowColor2 = isDark ? '99, 102, 241' : '29, 78, 216'


  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden px-8">
      {/* Vignette frame */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 42%, transparent 40%, hsl(var(--kairos-bg) / 0.55) 100%)',
        }}
        aria-hidden
      />

      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          background: `radial-gradient(ellipse 55% 48% at 50% 42%, rgba(${glowColor1},${bgIntensity}) 0%, rgba(${glowColor2},${bgIntensity * 0.45}) 38%, transparent 68%)`,
        }}
        transition={bgTransition}
      />



      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduced ? { duration: 0 } : kairosTokens.motion.mode}
      >
        <div className="-mt-6 mb-10 flex flex-col items-center gap-10">
          <VoiceOrb
            state={displayState}
            isRecording={isHolding || isRecording}
            audioLevel={audioLevel}
            size={360}
          />
          <VoiceStateIndicator state={displayState} isRecording={isHolding || isRecording} />
        </div>
      </motion.div>

      <motion.p
        className="absolute bottom-14 text-[11px] tracking-[0.22em] text-kairos-text-muted/45 uppercase"
        initial={reduced ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduced ? 0 : 0.2, ...kairosTokens.motion.fade }}
      >
        Hold{' '}
        <kbd className="mx-0.5 rounded-md border border-kairos-border/60 bg-kairos-border/15 px-2 py-0.5 font-mono text-[10px] normal-case tracking-normal text-kairos-text/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          Space
        </kbd>{' '}
        to speak
      </motion.p>
    </div>
  )
}
