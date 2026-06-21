import { useReducedMotion } from 'framer-motion'
import { kairosTokens } from '@/theme/tokens'

/** Shared motion helpers — respects prefers-reduced-motion */
export function useKairosMotion() {
  const reduced = useReducedMotion()

  const instant = { duration: 0 as const }

  return {
    reduced: Boolean(reduced),
    sidebar: reduced ? instant : kairosTokens.motion.sidebar,
    fade: reduced ? instant : kairosTokens.motion.fade,
    mode: reduced ? instant : kairosTokens.motion.mode,
    message: reduced ? instant : kairosTokens.motion.message,
    spring: reduced
      ? instant
      : { type: 'spring' as const, stiffness: 380, damping: 32 },
  }
}

export function withReducedMotion<T extends { duration?: number }>(
  reduced: boolean,
  transition: T
): T | { duration: 0 } {
  return reduced ? { duration: 0 } : transition
}
