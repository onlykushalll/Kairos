import { useEffect, useRef, useState, useCallback } from 'react'

interface UseHoldSpaceOptions {
  enabled?: boolean
  onStart?: () => void
  onEnd?: () => void
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable
}

export function useHoldSpace({ enabled = true, onStart, onEnd }: UseHoldSpaceOptions = {}) {
  const [isHolding, setIsHolding] = useState(false)
  const holdingRef = useRef(false)
  const sentRef = useRef(false)

  const handleStart = useCallback(() => {
    if (holdingRef.current || sentRef.current) return
    holdingRef.current = true
    setIsHolding(true)
    onStart?.()
  }, [onStart])

  const handleEnd = useCallback(() => {
    if (!holdingRef.current) return
    holdingRef.current = false
    setIsHolding(false)
    sentRef.current = true
    onEnd?.()
    setTimeout(() => {
      sentRef.current = false
    }, 300)
  }, [onEnd])

  useEffect(() => {
    if (!enabled) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return
      if (isTypingTarget(e.target)) return
      e.preventDefault()
      handleStart()
    }

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      if (isTypingTarget(e.target)) return
      e.preventDefault()
      handleEnd()
    }

    const onBlur = () => {
      if (holdingRef.current) handleEnd()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [enabled, handleStart, handleEnd])

  return { isHolding }
}
