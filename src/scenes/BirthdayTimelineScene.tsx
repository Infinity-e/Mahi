import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SceneHeader } from '../components/SceneHeader'
import { SceneNav } from '../components/SceneNav'
import { useBirthday } from '../state/BirthdayContext'
import { sounds } from '../audio/soundEngine'

export function BirthdayTimelineScene() {
  const { config, back, next, markComplete, soundOn } = useBirthday()
  const [currentIndex, setCurrentIndex] = useState(0)

  const milestones = config.timeline.milestones

  const goNext = () => {
    if (currentIndex < milestones.length - 1) {
      setCurrentIndex((prev) => prev + 1)
      if (soundOn) sounds.pluck()
    }
  }

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
      if (soundOn) sounds.pluck()
    }
  }

  const current = milestones[currentIndex]

  return (
    <section aria-label="Birthday Timeline">
      <SceneHeader
        kicker={config.scenes[1].kicker}
        title={config.scenes[1].title}
        subtitle="Eight months. April to December. A journey of guidance, laughter, and making the lab feel like home."
      />

      <div className="timeline-scene">
        <div className="timeline-visual">
          <div className="timeline-line">
            <div
              className="timeline-progress-fill"
              style={{ width: `${((currentIndex + 1) / milestones.length) * 100}%` }}
            />
            {milestones.map((m, i) => (
              <button
                key={m.id}
                type="button"
                className={`timeline-milestone ${i === currentIndex ? 'active' : ''} ${i < currentIndex ? 'completed' : ''}`}
                onClick={() => {
                  setCurrentIndex(i)
                  if (soundOn) sounds.pluck()
                }}
                aria-label={`${m.label}, ${m.date}`}
                aria-current={i === currentIndex ? 'step' : undefined}
                style={{ left: `${(i / (milestones.length - 1)) * 100}%` }}
              >
                <span className="milestone-dot" aria-hidden="true">
                  <motion.span
                    className="pulse-ring"
                    animate={{ scale: i === currentIndex ? [1, 1.5, 1] : 1, opacity: i === currentIndex ? [0.6, 0, 0.6] : 0 }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </span>
                <span className="milestone-label">{m.label}</span>
                <span className="milestone-date">{m.date}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="timeline-card paper paper-stitched"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ maxWidth: 500, margin: '0 auto' }}
          >
            <div className="timeline-card-header">
              <span className="timeline-card-date">{current.date}</span>
              <h3 className="serif">{current.label}</h3>
            </div>
            <p className="handwriting timeline-card-tooltip">{current.tooltip}</p>
            <div className="timeline-card-nav">
              <span className="handwriting" style={{ color: 'var(--ink-soft)' }}>
                {currentIndex + 1} of {milestones.length}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="timeline-controls" style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24 }}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={goPrev}
            disabled={currentIndex === 0}
            aria-label="Previous milestone"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={goNext}
            disabled={currentIndex === milestones.length - 1}
            aria-label="Next milestone"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <SceneNav
          onBack={back}
          onSkip={() => {
            markComplete('birthdayTimeline')
            next()
          }}
          onContinue={() => {
            markComplete('birthdayTimeline')
            next()
          }}
        />
      </div>
    </section>
  )
}