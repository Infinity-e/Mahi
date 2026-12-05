import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

interface MagneticCardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  disabled?: boolean
  'aria-label'?: string
  'aria-pressed'?: boolean
  style?: React.CSSProperties
}

export function MagneticCard({
  children,
  className = '',
  onClick,
  disabled,
  'aria-label': ariaLabel,
  'aria-pressed': ariaPressed,
  style,
}: MagneticCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [isHovering, setIsHovering] = useState(false)

  const springX = useSpring(x, { stiffness: 300, damping: 30 })
  const springY = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(springY, [-50, 50], ['5deg', '-5deg'])
  const rotateY = useTransform(springX, [-50, 50], ['-5deg', '5deg'])

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const handleMouseMove = (e: MouseEvent) => {
      if (disabled) return
      const rect = element.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      x.set((e.clientX - centerX) * 0.3)
      y.set((e.clientY - centerY) * 0.3)
    }

    const handleMouseLeave = () => {
      x.set(0)
      y.set(0)
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave2 = () => setIsHovering(false)

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)
    element.addEventListener('mouseenter', handleMouseEnter)
    element.addEventListener('mouseleave', handleMouseLeave2)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
      element.removeEventListener('mouseenter', handleMouseEnter)
      element.removeEventListener('mouseleave', handleMouseLeave2)
    }
  }, [x, y, disabled])

  return (
    <motion.div
      ref={ref}
      className={`magnetic-card ${className}`}
      style={{
        ...style,
        transform: `perspective(1000px) rotateX(${rotateX.get()}deg) rotateY(${rotateY.get()}deg)`,
        transformStyle: 'preserve-3d',
      }}
      onClick={disabled ? undefined : onClick}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      aria-disabled={disabled}
      whileTap={{ scale: 0.98 }}
      whileHover={{ zIndex: 10, boxShadow: '0 20px 40px -10px var(--paper-shadow)' }}
    >
      <div className="card-inner" style={{ transform: 'translateZ(20px)' }}>
        {children}
      </div>
      <motion.div
        className="magnetic-glow"
        animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? 1 : 0.8 }}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      />
    </motion.div>
  )
}