import { motion } from 'framer-motion'
import { SceneHeader } from '../components/SceneHeader'
import { SceneNav } from '../components/SceneNav'
import { MakerspaceMemoryCard } from '../components/MakerspaceMemoryCard'
import { useBirthday } from '../state/BirthdayContext'

export function MakerspaceMemoriesScene() {
  const { config, markComplete, next, back } = useBirthday()

  return (
    <section aria-label="Makerspace memories">
      <SceneHeader
        kicker={config.scenes[4].kicker}
        title={config.scenes[4].title}
        subtitle="Six moments from eight months. Servos, slides, ideas, laughter — the little pieces that made this lab feel like home."
      />

      <div className="memory-grid" style={{ marginTop: 24 }} role="list" aria-label="Makerspace memories">
        {config.memories.map((memory, i) => (
          <MakerspaceMemoryCard key={memory.id} memory={memory} index={i} />
        ))}
      </div>

      <motion.div
        className="paper paper-stitched memory-note"
        style={{ marginTop: 28, padding: '24px', textAlign: 'center' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <p className="handwriting" style={{ fontSize: '1.2rem', lineHeight: 1.6, color: 'var(--ink)', maxWidth: 500, margin: '0 auto' }}>
          These are just the ones I remember to write down. There are dozens more — the morning coffee chats, the 'did you eat?' checks, the times you stayed late to help debug, the jokes that made hard days lighter.
          <br /><br />
          <strong>Thank you for all of it, Ma'am. Every single moment.</strong>
        </p>
      </motion.div>

      <SceneNav
        onBack={back}
        onSkip={() => {
          markComplete('makerspaceMemories')
          next()
        }}
        onContinue={() => {
          markComplete('makerspaceMemories')
          next()
        }}
      />
    </section>
  )
}