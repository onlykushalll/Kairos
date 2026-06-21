import { useEffect, useRef } from 'react'
import { useKairosStore } from '@/store/useKairosStore'

function isTypingTarget(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable
}

export function KeyboardShortcutHandler() {
  const mode = useKairosStore((s) => s.mode)
  const toggleSidebar = useKairosStore((s) => s.toggleSidebar)
  const setMode = useKairosStore((s) => s.setMode)
  const startRecording = useKairosStore((s) => s.startRecording)
  const stopRecording = useKairosStore((s) => s.stopRecording)

  const holdingSpaceRef = useRef(false)
  const releaseCooldownRef = useRef(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey) {
        if (e.key === 'b') {
          e.preventDefault()
          toggleSidebar()
        }
        if (e.key === '1') {
          e.preventDefault()
          setMode('chat')
        }
        if (e.key === '2') {
          e.preventDefault()
          setMode('voice')
        }
        return
      }

      if (e.code !== 'Space' || e.repeat) return
      if (isTypingTarget(e.target)) return
      if (holdingSpaceRef.current || releaseCooldownRef.current) return

      e.preventDefault()
      holdingSpaceRef.current = true
      if (mode !== 'voice') {
        setMode('voice')
      }
      startRecording()
    }

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      if (!holdingSpaceRef.current) return
      if (isTypingTarget(e.target)) return

      e.preventDefault()
      holdingSpaceRef.current = false
      releaseCooldownRef.current = true
      stopRecording()
      window.setTimeout(() => {
        releaseCooldownRef.current = false
      }, 320)
    }

    const onBlur = () => {
      if (!holdingSpaceRef.current) return
      holdingSpaceRef.current = false
      releaseCooldownRef.current = true
      stopRecording()
      window.setTimeout(() => {
        releaseCooldownRef.current = false
      }, 320)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [mode, toggleSidebar, setMode, startRecording, stopRecording])

  return null
}
