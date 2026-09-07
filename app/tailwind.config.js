/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        kairos: {
          bg: 'hsl(var(--kairos-bg))',
          'bg-deep': 'hsl(var(--kairos-bg-deep))',
          surface: 'hsl(var(--kairos-surface))',
          'surface-elevated': 'hsl(var(--kairos-surface-elevated))',
          border: 'hsl(var(--kairos-border))',
          accent: 'hsl(var(--kairos-accent))',
          'accent-muted': 'hsl(var(--kairos-accent-muted))',
          glow: 'hsl(var(--kairos-glow))',
          text: 'hsl(var(--kairos-text))',
          'text-muted': 'hsl(var(--kairos-text-muted))',
        },
      },
      fontFamily: {
        display: ['Bricolage Grotesque', 'system-ui', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'breathe': 'breathe 4s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.03)' },
        },
      },
      boxShadow: {
        glow: '0 0 40px hsl(var(--kairos-glow) / 0.3)',
        'glow-lg': '0 0 80px hsl(var(--kairos-glow) / 0.4)',
      },
    },
  },
  plugins: [],
}
