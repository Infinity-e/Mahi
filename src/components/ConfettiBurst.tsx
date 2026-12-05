import { useEffect, useRef, useState } from 'react'

interface ConfettiBurstProps {
  trigger: boolean
  onComplete?: () => void
  colors?: string[]
  pieceCount?: number
}

export function ConfettiBurst({
  trigger,
  onComplete,
  colors = ['#F5C7D2', '#E7C58A', '#B8D8BA', '#FFF8F0', '#E88FA7', '#FFE9D6'],
  pieceCount = 80,
}: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const [, setPieces] = useState<Array<{
    x: number
    y: number
    vx: number
    vy: number
    rotation: number
    rotationSpeed: number
    size: number
    color: string
    shape: 'square' | 'circle' | 'triangle'
    opacity: number
  }>>([])

  const burst = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const newPieces = Array.from({ length: pieceCount }, () => ({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 20,
      vy: -Math.random() * 15 - 5,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 20,
      size: Math.random() * 8 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: ['square', 'circle', 'triangle'][Math.floor(Math.random() * 3)] as 'square' | 'circle' | 'triangle',
      opacity: 1,
    }))

    setPieces(newPieces)
    animate()
  }

  const animate = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    let allDead = true
    setPieces((prev) =>
      prev.map((p) => {
        if (p.opacity <= 0) return p
        allDead = false

        p.x += p.vx
        p.y += p.vy
        p.vy += 0.5
        p.rotation += p.rotationSpeed
        p.opacity -= 0.015

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rotation * Math.PI) / 180)
        ctx.globalAlpha = p.opacity
        ctx.fillStyle = p.color

        if (p.shape === 'square') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size)
        } else if (p.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.moveTo(0, -p.size / 2)
          ctx.lineTo(p.size / 2, p.size / 2)
          ctx.lineTo(-p.size / 2, p.size / 2)
          ctx.closePath()
          ctx.fill()
        }

        ctx.restore()
        return p
      }),
    )

    if (!allDead) {
      animationRef.current = requestAnimationFrame(animate)
    } else {
      onComplete?.()
    }
  }

  useEffect(() => {
    if (trigger) {
      burst()
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [trigger])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="confetti-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
      aria-hidden="true"
    />
  )
}