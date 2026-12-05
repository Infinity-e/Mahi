import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, RefreshCw } from 'lucide-react'
import { SceneHeader } from '../components/SceneHeader'
import { SceneNav } from '../components/SceneNav'
import { MagneticCard } from '../components/MagneticCard'
import { useBirthday } from '../state/BirthdayContext'
import { sounds } from '../audio/soundEngine'
import type { MoodId } from '../data/birthday'

export function MoodGardenScene() {
  const { config, mood, selectMood, markComplete, navigate, back, next, soundOn } = useBirthday()

  const selected = config.moods.find((m) => m.id === mood)

  const choose = (id: MoodId) => {
    selectMood(id)
    markComplete('moodGarden')
    if (soundOn) sounds.pluck()
  }

  return (
    <section aria-label="The mood garden">
      <SceneHeader
        kicker={config.scenes[2].kicker}
        title={config.scenes[2].title}
        subtitle="Before I say anything more, how are you feeling today? You don't have to make it easier for me. Just choose whatever feels closest."
      />

      <div className="mood-grid" style={{ marginTop: 24 }} role="group" aria-label="Choose how you feel">
        {config.moods.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <MagneticCard
              className={`mood-card ${mood === m.id ? 'selected' : ''}`}
              onClick={() => choose(m.id)}
              aria-label={m.label}
              aria-pressed={mood === m.id}
            >
              <div className="mood-emoji" aria-hidden="true">{m.emoji}</div>
              <span className="mood-label">{m.label}</span>
              {mood === m.id && (
                <motion.span
                  className="chip selected-chip"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  feeling chosen
                </motion.span>
              )}
            </MagneticCard>
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="paper paper-stitched"
            style={{ marginTop: 26 }}
          >
            <p className="handwriting" style={{ fontSize: '1.35rem', lineHeight: 1.55, color: 'var(--ink)' }}>
              {selected.message}
            </p>
            <div className="row" style={{ marginTop: 22, flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate(selected.target)}
              >
                {selected.buttonLabel} <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => selectMood(null)}
              >
                <RefreshCw size={15} /> Change my feeling
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SceneNav
        onBack={back}
        onSkip={() => {
          markComplete('moodGarden')
          next()
        }}
        onContinue={() => {
          markComplete('moodGarden')
          next()
        }}
      />
    </section>
  )
}