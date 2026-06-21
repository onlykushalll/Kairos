import { motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarSearchProps {
  value: string
  onChange: (value: string) => void
  className?: string
}

export function SidebarSearch({ value, onChange, className }: SidebarSearchProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: 0.08 }}
      className={cn('relative', className)}
    >
      <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-kairos-text-muted/45" />
      <input
        type="search"
        placeholder="Search chats…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'w-full rounded-lg border border-kairos-border/40 bg-kairos-border/10 py-2 pl-8 pr-8',
          'text-xs text-kairos-text placeholder:text-kairos-text-muted/40',
          'transition-all focus:border-kairos-accent/25 focus:bg-kairos-border/20',
          'focus:outline-none focus:ring-1 focus:ring-kairos-accent/30'
        )}
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-kairos-text-muted/50 transition-colors hover:text-kairos-text"
          aria-label="Clear search"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </motion.div>
  )
}
