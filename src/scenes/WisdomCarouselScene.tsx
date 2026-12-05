import { motion } from 'framer-motion'
import { SceneHeader } from '../components/SceneHeader'
import { SceneNav } from '../components/SceneNav'
import { WisdomCarousel } from '../components/WisdomCarousel'
import { useBirthday } from '../state/BirthdayContext'

export function WisdomCarouselScene() {
  const { config, markComplete, next, back } = useBirthday()

  return (
    <section aria-label="Wisdom carousel">
      <SceneHeader
        kicker={config.scenes[5].kicker}
        title={config.scenes[5].title}
        subtitle="Six things you taught us — not in words, but in how you showed up every day. Click each card to reveal the story."
      />

      <div className="wisdom-scene" style={{ marginTop: 24 }}>
        <WisdomCarousel />
      </div>

      <motion.div
        className="paper paper-stitched wisdom-summary"
        style={{ marginTop: 28, padding: '24px', textAlign: 'center' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <p className="handwriting" style={{ fontSize: '1.2rem', lineHeight: 1.6, color: 'var(--ink)', maxWidth: 500, margin: '0 auto' }}>
          You never gave lectures. You just listened, guided, laughed, and cared.
          <br /><br />
          The lab runs on circuits and code — but it <em>lives</em> because of you.
        </p>
      </motion.div>

      <SceneNav
        onBack={back}
        onSkip={() => {
          markComplete('wisdomCarousel')
          next()
        }}
        onContinue={() => {
          markComplete('wisdomCarousel')
          next()
        }}
      />
    </section>
  )
}