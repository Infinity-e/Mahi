import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

interface FlipCard3DProps {
  front: React.ReactNode
  back: React.ReactNode
  className?: string
  onFlip?: (flipped: boolean) => void
  'aria-label'?: string
  autoFlip?: boolean
  flipInterval?: number
}

export function FlipCard3D({
  front,
  back,
  className = '',
  onFlip,
  'aria-label': ariaLabel,
  autoFlip = false,
  flipInterval = 5000,
}: FlipCard3DProps) {
  const [flipped, setFlipped] = useState(false)
  const [mounted, setMounted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    if (autoFlip) {
      const interval = setInterval(() => {
        setFlipped((prev) => !prev)
      }, flipInterval)
      return () => clearInterval(interval)
    }
  }, [autoFlip, flipInterval])

  useEffect(() => {
    onFlip?.(flipped)
  }, [flipped, onFlip])

  const handleClick = () => {
    if (!autoFlip) setFlipped((prev) => !prev)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleClick()
    }
  }

  if (!mounted) {
    return <div className={`flip-card-3d ${className}`} style={{ minHeight: 200 }} />
  }

  return (
    <motion.div
      ref={ref}
      className={`flip-card-3d ${className} ${flipped ? 'flipped' : ''}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-pressed={flipped}
      style={{ perspective: '1000px' }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flip-card-inner" style={{ transformStyle: 'preserve-3d', transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }}>
        <div className="flip-card-face front" style={{ backfaceVisibility: 'hidden', position: 'absolute', inset: 0 }}>
          {front}
        </div>
        <div
          className="flip-card-face back"
          style={{
            backfaceVisibility: 'hidden',
            position: 'absolute',
            inset: 0,
            transform: 'rotateY(180deg)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '24px',
          }}
        >
          {back}
        </div>
      </div>
      <AnimatePresence>
        {flipped && (
          <motion.div
            className="flip-indicator"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: 'var(--ink-soft)', pointerEvents: 'none' }}
          >
            Click to flip back
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}