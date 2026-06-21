export const kairosTokens = {
  colors: {
    bg: '#0a0e1a',
    bgDeep: '#060a12',
    surface: 'hsl(222 40% 7%)',
    surfaceElevated: 'hsl(222 35% 10%)',
    border: 'rgba(255, 255, 255, 0.06)',
    accent: 'hsl(210 100% 56%)',
    accentMuted: 'hsl(210 60% 40%)',
    glow: 'hsl(200 100% 70%)',
    orbCore: '#7dd3fc',
    orbShell: '#6366f1',
    orbMicro: '#38bdf8',
    text: 'hsl(210 40% 96%)',
    textMuted: 'hsl(215 20% 55%)',
  },
  motion: {
    ease: {
      out: [0.22, 1, 0.36, 1] as const,
      inOut: [0.45, 0, 0.55, 1] as const,
      cinematic: [0.16, 1, 0.3, 1] as const,
    },
    duration: {
      fast: 0.18,
      normal: 0.28,
      slow: 0.38,
      startup: 0.55,
    },
    sidebar: { type: 'spring' as const, stiffness: 300, damping: 34, mass: 0.85 },
    mode: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
    message: { duration: 0.26, ease: [0.22, 1, 0.36, 1] as const },
    fade: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
    stagger: 0.04,
  },
  layout: {
    sidebarExpanded: 280,
    sidebarCollapsed: 64,
    titleBarHeight: 36,
  },
  orb: {
    particleCount: 180,
    microCount: 40,
    baseRadius: 120,
  },
} as const

export type KairosTokens = typeof kairosTokens
