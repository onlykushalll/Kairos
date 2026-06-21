import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { OrbDisplayState } from '@/components/voice/VoiceOrb'

interface VoiceStateIndicatorProps {
  state: OrbDisplayState
  isRecording: boolean
  audioLevel?: number
}

const stateConfig: Record<OrbDisplayState, { label: string; color: string; dot: string }> = {
  idle: { label: 'Ready', color: 'text-kairos-text-muted', dot: 'bg-slate-400/60' },
  listening: { label: 'Listening', color: 'text-kairos-accent', dot: 'bg-sky-400' },
  recording: { label: 'Recording', color: 'text-cyan-300', dot: 'bg-cyan-400' },
  thinking: { label: 'Thinking', color: 'text-indigo-300', dot: 'bg-indigo-400' },
  speaking: { label: 'Speaking', color: 'text-kairos-glow', dot: 'bg-sky-300' },
}

export function VoiceStateIndicator({
  state,
  isRecording,
  audioLevel = 0,
}: VoiceStateIndicatorProps) {
  const config = stateConfig[state]

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={state}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex flex-col items-center gap-3"
      >
        <div className="flex items-center gap-2">
          <motion.span
            className={cn('h-1.5 w-1.5 rounded-full', config.dot)}
            animate={
              isRecording
                ? { scale: [1, 1.4 + audioLevel * 0.6, 1], opacity: [0.7, 1, 0.7] }
                : state === 'thinking'
                  ? { scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }
                  : { scale: 1, opacity: 0.8 }
            }
            transition={{
              duration: isRecording ? 0.8 : 1.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <p className={cn('text-sm font-medium tracking-wide', config.color)}>
            {isRecording ? 'Hold to speak…' : config.label}
          </p>
        </div>

        {isRecording && (
          <div className="flex h-4 items-end gap-0.5" aria-hidden>
            {Array.from({ length: 12 }, (_, i) => {
              const phase = (i / 12) * Math.PI * 2
              const h = 3 + (0.4 + audioLevel * 0.6) * (5 + Math.sin(phase + Date.now() / 300) * 3)
              return (
                <div
                  key={i}
                  className="w-0.5 rounded-full bg-gradient-to-t from-cyan-500/40 to-cyan-300/90 transition-[height] duration-100 ease-out"
                  style={{ height: h }}
                />
              )
            })}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
