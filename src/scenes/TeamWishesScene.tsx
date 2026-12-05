import { motion } from 'framer-motion'
import { SceneHeader } from '../components/SceneHeader'
import { SceneNav } from '../components/SceneNav'
import { useBirthday } from '../state/BirthdayContext'
import type { TeamWishConfig } from '../data/birthday'

function TeamWishCard({ wish, index }: { wish: TeamWishConfig; index: number }) {
  return (
    <motion.article
      className="team-wish-card paper paper-stitched"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, boxShadow: '0 16px 32px -8px var(--paper-shadow)' }}
    >
      <div className="wish-header">
        <span className="wish-emoji" aria-hidden="true">{wish.emoji}</span>
        <span className="wish-from handwriting">{wish.from}</span>
      </div>
      <p className="wish-note handwriting">{wish.note}</p>
    </motion.article>
  )
}

export function TeamWishesScene() {
  const { config, markComplete, next, back } = useBirthday()

  return (
    <section aria-label="Team wishes">
      <SceneHeader
        kicker={config.scenes[8].kicker}
        title={config.scenes[8].title}
        subtitle="Voices from the lab. Juniors, colleagues, students — and the lab itself. All grateful for you."
      />

      <div className="team-wishes-wall" style={{ marginTop: 24 }} role="list" aria-label="Team birthday wishes">
        {config.teamWishes.map((wish, i) => (
          <TeamWishCard key={wish.id} wish={wish} index={i} />
        ))}
      </div>

      <motion.div
        className="paper paper-stitched wishes-note"
        style={{ marginTop: 28, padding: '24px', textAlign: 'center' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <p className="handwriting" style={{ fontSize: '1.2rem', lineHeight: 1.6, color: 'var(--ink)', maxWidth: 500, margin: '0 auto' }}>
          This lab doesn't run on circuits alone. It runs on kindness, patience, and the people who make it feel like home.
          <br /><br />
          <strong>You're the heart of it, Ma'am. Happy Birthday. 💛</strong>
        </p>
      </motion.div>

      <SceneNav
        onBack={back}
        onSkip={() => {
          markComplete('teamWishes')
          next()
        }}
        onContinue={() => {
          markComplete('teamWishes')
          next()
        }}
      />
    </section>
  )
}