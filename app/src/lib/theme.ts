/**
 * KAIROS design tokens — CSS variable names and raw values.
 * Mirrors src/theme/tokens.ts for use in JS/TS (inline styles, canvas, etc.).
 */
export const kairosCssVars = {
  radius: '--radius',
  bg: '--kairos-bg',
  bgDeep: '--kairos-bg-deep',
  surface: '--kairos-surface',
  surfaceElevated: '--kairos-surface-elevated',
  border: '--kairos-border',
  accent: '--kairos-accent',
  accentMuted: '--kairos-accent-muted',
  glow: '--kairos-glow',
  text: '--kairos-text',
  textMuted: '--kairos-text-muted',
  orbCore: '--kairos-orb-core',
  orbShell: '--kairos-orb-shell',
  orbMicro: '--kairos-orb-micro',
} as const

/** HSL channel values (no hsl() wrapper) for use with hsl(var(--token)) */
export const kairosColors = {
  bg: '222 47% 4%',
  bgDeep: '222 50% 2%',
  surface: '222 40% 7%',
  surfaceElevated: '222 35% 10%',
  border: '215 30% 18%',
  accent: '210 100% 56%',
  accentMuted: '210 60% 40%',
  glow: '200 100% 70%',
  text: '210 40% 96%',
  textMuted: '215 20% 55%',
} as const

export const kairosLayout = {
  sidebarExpanded: 280,
  sidebarCollapsed: 64,
  titleBarHeight: 36,
  radius: '0.75rem',
} as const

export const kairosMotion = {
  fast: 0.18,
  normal: 0.28,
  slow: 0.45,
} as const

export type KairosCssVar = (typeof kairosCssVars)[keyof typeof kairosCssVars]
