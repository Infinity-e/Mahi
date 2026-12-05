import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useBirthday } from '../state/BirthdayContext'
import type { MemoryCardConfig } from '../data/birthday'
import { sounds } from '../audio/soundEngine'

export function MakerspaceMemoryCard({ memory, index }: { memory: MemoryCardConfig; index: number }) {
  const { soundOn } = useBirthday()
  const [expanded, setExpanded] = useState(false)

  const toggleExpand = () => {
    setExpanded(!expanded)
    if (soundOn) sounds.pluck()
  }

  return (
    <motion.article
      className={`memory-card ${expanded ? 'expanded' : ''}`}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02, boxShadow: '0 20px 40px -10px var(--paper-shadow)' }}
      onClick={toggleExpand}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleExpand()}
      aria-label={memory.title}
      aria-expanded={expanded}
    >
      <div className="memory-emoji" aria-hidden="true">{memory.emoji}</div>
      <h3 className="serif memory-title">{memory.title}</h3>
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="memory-caption"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="handwriting">{memory.caption}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        className="expand-hint"
        animate={{ opacity: expanded ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <span className="handwriting">Click to read more</span>
      </motion.div>
    </motion.article>
  )
}