import { useRef, useEffect, useCallback } from 'react'
import { useKairosStore } from '@/store/useKairosStore'
import type { VoiceState } from '@/types'

export type OrbDisplayState = VoiceState | 'recording'

interface VoiceOrbProps {
  state: OrbDisplayState
  isRecording: boolean
  audioLevel?: number
  size?: number
}

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

// Organic float & distortion params based on assistant state
interface StateParams {
  distort: number
  breatheSpeed: number
  breatheAmp: number
  floatSpeed: number
  floatAmp: number
  rotateSpeed: number
  scale: number
}

const STATE_CONFIGS: Record<OrbDisplayState, StateParams> = {
  idle: {
    distort: 0.20,
    breatheSpeed: 1.2,
    breatheAmp: 0.035,
    floatSpeed: 1.0,
    floatAmp: 8,
    rotateSpeed: 0.35,
    scale: 0.95,
  },
  listening: {
    distort: 0.38,
    breatheSpeed: 2.2,
    breatheAmp: 0.065,
    floatSpeed: 1.6,
    floatAmp: 12,
    rotateSpeed: 0.70,
    scale: 1.02,
  },
  recording: {
    distort: 0.45,
    breatheSpeed: 2.8,
    breatheAmp: 0.08,
    floatSpeed: 2.0,
    floatAmp: 14,
    rotateSpeed: 0.90,
    scale: 1.05,
  },
  thinking: {
    distort: 0.28,
    breatheSpeed: 3.5,
    breatheAmp: 0.02,
    floatSpeed: 2.8,
    floatAmp: 6,
    rotateSpeed: 2.2,
    scale: 0.92,
  },
  speaking: {
    distort: 0.55,
    breatheSpeed: 2.5,
    breatheAmp: 0.09,
    floatSpeed: 1.8,
    floatAmp: 11,
    rotateSpeed: 1.1,
    scale: 1.08,
  },
}

const ORB_PALETTES = {
  dark: {
    ambientGlow: 'rgba(99, 102, 241, 0.05)',
    innerBlob: ['rgb(192, 224, 248)', 'rgba(124, 92, 252, 0.4)'] as const,
    midBlob: ['rgb(212, 200, 248)', 'rgba(92, 184, 252, 0.35)'] as const,
    outerBlob: ['rgb(248, 246, 255)', 'rgba(124, 92, 252, 0.12)'] as const,
    ring: 'rgba(124, 92, 252, 0.4)' as const,
    ringSecondary: 'rgba(92, 184, 252, 0.15)' as const,
    ringTertiary: 'rgba(255, 255, 255, 0.45)' as const,
  },
  light: {
    ambientGlow: 'rgba(37, 99, 235, 0.06)',
    innerBlob: ['rgb(59, 130, 246)', 'rgba(79, 70, 229, 0.72)'] as const,
    midBlob: ['rgba(147, 197, 253, 0.75)', 'rgba(29, 78, 216, 0.48)'] as const,
    outerBlob: ['rgba(191, 219, 254, 0.55)', 'rgba(37, 99, 235, 0.18)'] as const,
    ring: 'rgba(37, 99, 235, 0.6)' as const,
    ringSecondary: 'rgba(29, 78, 216, 0.22)' as const,
    ringTertiary: 'rgba(37, 99, 235, 0.75)' as const,
  },
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function VoiceOrb({ state, isRecording, audioLevel = 0, size = 360 }: VoiceOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const timeRef = useRef(0)
  const frameRef = useRef(0)
  
  // State params lerping target
  const currentParamsRef = useRef<StateParams>({ ...STATE_CONFIGS.idle })
  
  // Mouse position tracking
  const mouseRef = useRef({ x: 0, y: 0 })
  const targetMouseRef = useRef({ x: 0, y: 0 })
  
  // Stars for background digital dust
  const starsRef = useRef<Star[]>([])
  
  const theme = useKairosStore((s) => s.theme)

  // ── Hot value refs — avoids rebuilding draw() on every audioLevel tick ──
  const stateRef = useRef(state)
  const isRecordingRef = useRef(isRecording)
  const audioLevelRef = useRef(audioLevel)
  const themeRef = useRef(theme)

  useEffect(() => { stateRef.current = state }, [state])
  useEffect(() => { isRecordingRef.current = isRecording }, [isRecording])
  useEffect(() => { audioLevelRef.current = audioLevel }, [audioLevel])
  useEffect(() => { themeRef.current = theme }, [theme])

  // Initialize stars once
  useEffect(() => {
    const list: Star[] = []
    for (let i = 0; i < 16; i++) {
      list.push({
        x: Math.random() * size,
        y: Math.random() * size,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        size: 0.6 + Math.random() * 0.9,
        alpha: 0.15 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
      })
    }
    starsRef.current = list
  }, [size])

  // Mouse move listener
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const mx = e.clientX - (rect.left + rect.width / 2)
      const my = e.clientY - (rect.top + rect.height / 2)
      // Cap at normalized range [-1, 1]
      targetMouseRef.current = {
        x: Math.max(-1, Math.min(1, mx / (rect.width / 2))),
        y: Math.max(-1, Math.min(1, my / (rect.height / 2))),
      }
    }

    const handleMouseLeave = () => {
      targetMouseRef.current = { x: 0, y: 0 }
    }

    window.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  // Draw a liquid organic blob path
  const drawBlob = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      radius: number,
      t: number,
      distort: number,
      colors: readonly [string, string],
      opacity: number,
      seed: number,
      rotateSpeed: number
    ) => {
      ctx.save()
      ctx.globalAlpha = opacity
      ctx.beginPath()

      const segments = 100
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2
        
        // Simulating 3D vertex noise inside 2D canvas using stacked sine/cosine wave equations
        const n1 = Math.sin(angle * 3 - t * 2.1 * rotateSpeed + seed) * 0.09
        const n2 = Math.cos(angle * 5 + t * 1.5 * rotateSpeed - seed * 1.4) * 0.05
        const n3 = Math.sin(angle * 7 + t * 0.9 + seed * 2.2) * 0.02
        
        const totalNoise = (n1 + n2 + n3) * distort
        const r = radius * (1 + totalNoise)
        
        const x = cx + Math.cos(angle) * r
        const y = cy + Math.sin(angle) * r

        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.closePath()

      // Radial gradient centered slightly to the top-left to simulate light refraction
      const grad = ctx.createRadialGradient(
        cx - radius * 0.22,
        cy - radius * 0.22,
        0,
        cx,
        cy,
        radius * 1.15
      )
      grad.addColorStop(0, colors[0])
      grad.addColorStop(0.72, colors[1])
      grad.addColorStop(1, 'rgba(255,255,255,0)')

      ctx.fillStyle = grad
      ctx.fill()
      ctx.restore()
    },
    []
  )

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, dt: number) => {
      // Read hot values from refs — no stale closures, no re-renders on audioLevel tick
      const state = stateRef.current
      const isRecording = isRecordingRef.current
      const audioLevel = audioLevelRef.current
      const theme = themeRef.current

      const cx = w / 2
      const cy = h / 2
      const baseRadius = Math.min(w, h) * 0.26

      const target = STATE_CONFIGS[state] || STATE_CONFIGS.idle
      const current = currentParamsRef.current

      // Lerping parameters for buttery smooth state updates
      const f = 1 - Math.exp(-3.2 * dt)
      current.distort = lerp(current.distort, target.distort, f)
      current.breatheSpeed = lerp(current.breatheSpeed, target.breatheSpeed, f)
      current.breatheAmp = lerp(current.breatheAmp, target.breatheAmp, f)
      current.floatSpeed = lerp(current.floatSpeed, target.floatSpeed, f)
      current.floatAmp = lerp(current.floatAmp, target.floatAmp, f)
      current.rotateSpeed = lerp(current.rotateSpeed, target.rotateSpeed, f)
      current.scale = lerp(current.scale, target.scale, f)

      const palette = ORB_PALETTES[theme]

      ctx.clearRect(0, 0, w, h)

      // 1. Draw Star Background digital dust (floating stars)
      ctx.save()
      const stars = starsRef.current
      for (const s of stars) {
        s.x += s.vx * dt
        s.y += s.vy * dt
        if (s.x < 0) s.x = w
        if (s.x > w) s.x = 0
        if (s.y < 0) s.y = h
        if (s.y > h) s.y = 0

        const glow = 0.5 + Math.sin(t * 1.5 + s.phase) * 0.5
        ctx.globalAlpha = s.alpha * glow
        ctx.fillStyle = theme === 'dark' ? '#f8f6ff' : '#2563eb'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()

      // Lerp mouse coordinates for dynamic look-at camera effect, defending against NaN
      const targetMouseX = isNaN(targetMouseRef.current.x) ? 0 : targetMouseRef.current.x
      const targetMouseY = isNaN(targetMouseRef.current.y) ? 0 : targetMouseRef.current.y
      
      mouseRef.current.x = lerp(
        isNaN(mouseRef.current.x) ? 0 : mouseRef.current.x,
        targetMouseX,
        1 - Math.exp(-3.5 * dt)
      )
      mouseRef.current.y = lerp(
        isNaN(mouseRef.current.y) ? 0 : mouseRef.current.y,
        targetMouseY,
        1 - Math.exp(-3.5 * dt)
      )

      // Float offset
      const floatOffset = Math.sin(t * current.floatSpeed) * current.floatAmp
      
      // Shift center based on mouse & float
      const safeMouseX = isNaN(mouseRef.current.x) ? 0 : mouseRef.current.x
      const safeMouseY = isNaN(mouseRef.current.y) ? 0 : mouseRef.current.y
      const mx = cx + safeMouseX * 14
      const my = cy + safeMouseY * 14 + floatOffset

      // Apply state scale + dynamic breathing
      const breathe = 1 + Math.sin(t * current.breatheSpeed) * current.breatheAmp
      const safeAudio = typeof audioLevel === 'number' && !isNaN(audioLevel) ? audioLevel : 0
      const audioBoost = isRecording ? safeAudio * 0.15 : 0
      const activeRadius = baseRadius * current.scale * breathe * (1 + audioBoost)

      // 2. Ambient background glow
      const ambient = ctx.createRadialGradient(mx, my, 0, mx, my, activeRadius * 1.8)
      ambient.addColorStop(0, palette.ambientGlow)
      ambient.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = ambient
      ctx.beginPath()
      ctx.arc(mx, my, activeRadius * 1.8, 0, Math.PI * 2)
      ctx.fill()

      // Draw concentric liquid glass blobs (3 layers matching WebGL scale 0.45, 0.7, 1.0)
      const dynamicDistort = current.distort + (isRecording ? safeAudio * 0.35 : 0)

      // Layer 3 (Inner core - scale 0.45)
      drawBlob(ctx, mx, my, activeRadius * 0.46, t, dynamicDistort * 0.8, palette.innerBlob, 0.72, 12, current.rotateSpeed * 1.3)

      // Layer 2 (Middle shell - scale 0.7)
      drawBlob(ctx, mx, my, activeRadius * 0.72, t, dynamicDistort * 0.95, palette.midBlob, 0.50, 48, current.rotateSpeed * 1.0)

      // Layer 1 (Outer shell - scale 1.0)
      drawBlob(ctx, mx, my, activeRadius, t, dynamicDistort, palette.outerBlob, 0.65, 80, current.rotateSpeed * 0.7)

      // 3. Specular highlights & reflections (Glassmorphic shine)
      // Top-Left gloss dome
      ctx.save()
      const glossCx = mx - activeRadius * 0.28 + safeMouseX * 4
      const glossCy = my - activeRadius * 0.28 + safeMouseY * 4
      const glossR = activeRadius * 0.26
      const glossGrad = ctx.createRadialGradient(glossCx, glossCy, 0, glossCx, glossCy, glossR)
      glossGrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)')
      glossGrad.addColorStop(0.4, 'rgba(255, 255, 255, 0.32)')
      glossGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = glossGrad
      ctx.beginPath()
      ctx.arc(glossCx, glossCy, glossR, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // Bottom-right rim crescent reflection
      ctx.save()
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.20)'
      ctx.lineWidth = 1.8
      ctx.beginPath()
      ctx.arc(mx, my, activeRadius * 0.9, 0.08 * Math.PI, 0.42 * Math.PI)
      ctx.stroke()
      ctx.restore()

      // 4. Voice-Responsive Rings (Only when recording)
      if (isRecording) {
        const ringBase = activeRadius * 1.32
        const segments = 72
        const level = 0.3 + safeAudio * 0.7

        ctx.save()
        ctx.beginPath()
        for (let i = 0; i <= segments; i++) {
          const angle = (i / segments) * Math.PI * 2
          const wave =
            Math.sin(angle * 8 + t * 5.5) * 4 * level +
            Math.cos(angle * 4 - t * 3.8) * 3 * level +
            Math.sin(t * 11) * 2 * safeAudio
          
          const rr = ringBase + wave
          const px = mx + Math.cos(angle) * rr
          const py = my + Math.sin(angle) * rr
          
          if (i === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.closePath()
        ctx.strokeStyle = palette.ring
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Outer secondary thin ring
        ctx.beginPath()
        ctx.arc(mx, my, ringBase + 8 + Math.sin(t * 4.5) * 2.5, 0, Math.PI * 2)
        ctx.strokeStyle = palette.ringSecondary
        ctx.lineWidth = 0.5
        ctx.stroke()

        // Active round pointer sweep
        const arcStart = -Math.PI / 2
        const arcSweep = Math.PI * 2 * (0.12 + safeAudio * 0.12)
        ctx.beginPath()
        ctx.arc(mx, my, ringBase - 5, arcStart, arcStart + arcSweep)
        ctx.strokeStyle = palette.ringTertiary
        ctx.lineWidth = 2.2
        ctx.lineCap = 'round'
        ctx.stroke()
        ctx.restore()
      }
    },
    // draw() only rebuilds when drawBlob changes (essentially never)
    // state/isRecording/audioLevel/theme are read from refs — zero re-render cost
    [drawBlob]
  )

  const drawRef = useRef(draw)
  useEffect(() => {
    drawRef.current = draw
  }, [draw])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const setupSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const px = Math.round(size * dpr)
      canvas.width = px
      canvas.height = px
      canvas.style.width = `${size}px`
      canvas.style.height = `${size}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    setupSize()

    let lastTime = performance.now()
    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      timeRef.current += dt
      drawRef.current(ctx, size, size, timeRef.current, dt)
      frameRef.current = requestAnimationFrame(animate)
    }

    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [size])

  return (
    <div className="relative flex items-center justify-center">
      <canvas ref={canvasRef} className="pointer-events-none" aria-hidden />
    </div>
  )
}
