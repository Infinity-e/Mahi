import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useBirthday } from '../state/BirthdayContext'
import { FlipCard3D } from './FlipCard3D'
import { sounds } from '../audio/soundEngine'

export function WisdomCarousel() {
  const { config, soundOn } = useBirthday()
  const [currentIndex, setCurrentIndex] = useState(0)

  const goNext = () => {
    setCurrentIndex((prev: number) => (prev + 1) % config.wisdom.length)
    if (soundOn) sounds.pluck()
  }

  const goPrev = () => {
    setCurrentIndex((prev: number) => (prev - 1 + config.wisdom.length) % config.wisdom.length)
    if (soundOn) sounds.pluck()
  }

  const current = config.wisdom[currentIndex]

  return (
    <div className="wisdom-carousel" role="region" aria-label="Wisdom cards carousel">
      <div className="carousel-container">
        <button
          type="button"
          className="carousel-nav prev"
          onClick={goPrev}
          aria-label="Previous wisdom card"
          disabled={config.wisdom.length <= 1}
        >
          <ChevronLeft size={24} />
        </button>

        <div className="carousel-track">
          <AnimatePresence mode="wait">
            <FlipCard3D
              key={current.id}
              front={
                <div className="wisdom-card front">
                  <div className="wisdom-emoji" aria-hidden="true">{current.emoji}</div>
                  <h3 className="serif wisdom-title">{current.title}</h3>
                  <p className="wisdom-hint handwriting">Click to reveal the story →</p>
                </div>
              }
              back={
                <div className="wisdom-card back">
                  <p className="wisdom-story handwriting">{current.story}</p>
                  <p className="wisdom-hint handwriting">← Click to flip back</p>
                </div>
              }
              aria-label={`${current.title} wisdom card`}
            />
          </AnimatePresence>
        </div>

        <button
          type="button"
          className="carousel-nav next"
          onClick={goNext}
          aria-label="Next wisdom card"
          disabled={config.wisdom.length <= 1}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="carousel-indicators" role="tablist" aria-label="Wisdom cards">
        {config.wisdom.map((w, i) => (
          <button
            key={w.id}
            type="button"
            role="tab"
            className={`indicator ${i === currentIndex ? 'active' : ''}`}
            onClick={() => {
              setCurrentIndex(i)
            }}
            aria-selected={i === currentIndex}
            aria-label={`${w.title}`}
          >
            <span className="indicator-dot" aria-hidden="true" />
          </button>
        ))}
      </div>

      <motion.p
        className="carousel-progress handwriting"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Card {currentIndex + 1} of {config.wisdom.length}
      </motion.p>
    </div>
  )
}