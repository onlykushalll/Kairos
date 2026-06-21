import { motion } from 'framer-motion'
import { useEffect } from 'react'

interface StartupLoadingScreenProps {
  onComplete: () => void
}

export function StartupLoadingScreen({ onComplete }: StartupLoadingScreenProps) {
  // Safety timeout fallback: if video fails to play/end, proceed after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      console.warn('[KAIROS] Video play timed out, forcing load completion')
      onComplete()
    }, 5000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#000000] overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(12px)' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <video
        src="/loading.mp4"
        autoPlay
        playsInline
        onEnded={onComplete}
        className="w-full h-full object-cover"
        style={{ filter: 'brightness(1.02) contrast(1.02)' }}
      />
    </motion.div>
  )
}
