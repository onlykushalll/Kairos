import { motion } from 'framer-motion'

interface SidebarBrandProps {
  compact?: boolean
  onClick?: () => void
}

export function SidebarBrand({ compact = false, onClick }: SidebarBrandProps) {
  if (compact) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="group relative flex h-9 w-9 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kairos-accent/50"
        aria-label="KAIROS — expand sidebar"
      >
        <span
          className="absolute inset-0 rounded-xl bg-kairos-accent/10 transition-colors group-hover:bg-kairos-accent/20"
          aria-hidden
        />
        <span
          className="absolute inset-0 rounded-xl opacity-0 blur-md transition-opacity group-hover:opacity-100"
          style={{ background: 'radial-gradient(circle, hsl(var(--kairos-accent) / 0.35), transparent 70%)' }}
          aria-hidden
        />
        <span className="relative font-display text-sm font-semibold tracking-tight text-kairos-accent">
          K
        </span>
      </motion.button>
    )
  }

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="relative shrink-0">
        <div
          className="absolute -inset-1 rounded-xl opacity-40 blur-md"
          style={{ background: 'radial-gradient(circle, hsl(var(--kairos-accent) / 0.45), transparent 70%)' }}
          aria-hidden
        />
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-kairos-accent/20 bg-kairos-accent/10">
          <span className="font-display text-sm font-semibold tracking-tight text-kairos-accent">K</span>
        </div>
      </div>
      <div className="min-w-0">
        <h1 className="font-display text-[15px] font-semibold tracking-[0.12em] text-kairos-text">
          KAIROS
        </h1>
        <p className="truncate text-[10px] font-medium tracking-wide text-kairos-text-muted/70">
          Temporal Intelligence
        </p>
      </div>
    </div>
  )
}
