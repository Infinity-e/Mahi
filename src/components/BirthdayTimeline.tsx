import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Menu, X } from 'lucide-react'
import { SoundToggle } from './SoundToggle'
import { useBirthday } from '../state/BirthdayContext'

interface BirthdayTimelineProps {
  soundOn: boolean
  onToggleSound: () => void
}

export function BirthdayTimeline({ soundOn, onToggleSound }: BirthdayTimelineProps) {
  const { config, scenes, currentScene, completed, progress, navigate, replay } = useBirthday()
  const [open, setOpen] = useState(false)
  const timelineRef = useRef<HTMLDivElement>(null)

  const currentIndex = scenes.findIndex((s) => s.id === currentScene)
  const sceneLabel = `Scene ${currentIndex + 1} of ${scenes.length}`

  useEffect(() => {
    const container = timelineRef.current
    if (!container) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 },
    )
    container.querySelectorAll('.milestone-dot').forEach((dot) => observer.observe(dot))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="app-header birthday-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <Heart size={17} fill="currentColor" />
            </span>
            <span className="brand-text">
              <span className="brand-title">A Little Birthday World</span>
              <span className="brand-title-short">Birthday World</span>
              <span className="brand-sub">for Nupur Ma'am · from Vipin</span>
            </span>
          </div>

          <div className="birthday-timeline" ref={timelineRef} role="navigation" aria-label="Birthday journey timeline">
            <div className="timeline-track">
              <div
                className="timeline-progress"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            {config.timeline.milestones.map((milestone, i) => {
              const isCompleted = completed.some((s) => {
                const idx = scenes.findIndex((sc) => sc.id === s)
                return idx <= i
              })
              const isCurrent = currentIndex === i
              const isFuture = currentIndex < i
              return (
                <button
                  key={milestone.id}
                  type="button"
                  className={`milestone-dot ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${isFuture ? 'future' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    navigate(scenes[i]?.id ?? 'giftUnwrap')
                  }}
                  aria-label={`${milestone.label}, ${milestone.date}`}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  <span className="dot-inner" aria-hidden="true">
                    <motion.div
                      className="pulse-ring"
                      animate={{ scale: isCurrent ? [1, 1.5, 1] : 1, opacity: isCurrent ? [0.6, 0, 0.6] : 0 }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </span>
                  <span className="milestone-tooltip">
                    <strong>{milestone.label}</strong>
                    <span>{milestone.date}</span>
                    <p>{milestone.tooltip}</p>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="header-actions">
            <div className="scene-indicator" aria-live="polite">
              <span className="scene-kicker">{sceneLabel}</span>
              <motion.span
                className="progress-badge"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
              >
                {Math.round(progress)}%
              </motion.span>
            </div>
            <SoundToggle on={soundOn} onToggle={onToggleSound} />
            <button
              type="button"
              className="icon-btn"
              onClick={() => setOpen(true)}
              aria-label="Open scene menu"
              aria-expanded={open}
            >
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <div
            className="menu-panel"
            onClick={() => setOpen(false)}
          >
            <motion.nav
              className="menu-card"
              role="dialog"
              aria-modal="true"
              aria-label="Scene menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="menu-close-row">
                <div>
                  <h2 className="serif">Birthday Journey</h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--ink-soft)' }}>
                    Every scene is optional. Jump anywhere you like.
                  </p>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
              <ul className="menu-list">
                {scenes.map((s, i) => {
                  const visited = completed.includes(s.id)
                  const current = s.id === currentScene
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        className={`menu-item ${visited ? 'visited' : ''} ${current ? 'current' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation()
                          navigate(s.id)
                          setOpen(false)
                        }}
                        aria-current={current ? 'true' : undefined}
                      >
                        <span className="menu-check" aria-hidden="true">
                          <Heart size={11} fill="currentColor" />
                        </span>
                        <span style={{ flex: 1 }}>
                          <span style={{ display: 'block' }}>{s.title}</span>
                          <span
                            style={{
                              display: 'block',
                              fontSize: '0.72rem',
                              color: 'var(--ink-soft)',
                            }}
                          >
                            {i + 1} of {scenes.length}
                            {visited ? ' · visited' : ''}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <div style={{ marginTop: 18 }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setOpen(false)
                    replay()
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                  Replay the birthday journey
                </button>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}