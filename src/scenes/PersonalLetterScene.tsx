import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { SceneNav } from '../components/SceneNav'
import { TypewriterText } from '../components/TypewriterText'
import { WashiTape } from '../components/WashiTape'
import { useBirthday } from '../state/BirthdayContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { sounds } from '../audio/soundEngine'

export function PersonalLetterScene() {
  const { config, markComplete, next, back, soundOn } = useBirthday()
  const reducedMotion = useReducedMotion()
  const [sealed, setSealed] = useState(true)
  const [openCard, setOpenCard] = useState<'whyYouMatter' | 'makerspaceMoments' | null>(null)

  const openSeal = () => {
    if (!sealed) return
    setSealed(false)
    markComplete('personalLetter')
    if (soundOn) sounds.unfold()
  }

  const fullLetter = [
    config.letter.salutation,
    '',
    config.letter.paragraphs.join('\n\n'),
    '',
    config.letter.signature,
  ].join('\n')

  return (
    <section aria-label="A personal birthday letter">
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="paper paper-stitched"
        style={{ marginTop: 24, transform: 'rotate(-0.4deg)' }}
      >
        <WashiTape color="#F5C7D2" style={{ top: -12, left: 40, transform: 'rotate(-6deg)' }} />
        <WashiTape color="#E7C58A" style={{ top: -12, right: 40, transform: 'rotate(5deg)' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <p
              className="scene-kicker handwriting ink-line"
              style={{
                fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                color: 'var(--berry)',
                lineHeight: 1.3,
                display: 'inline-block',
                marginBottom: 18,
              }}
            >
              {config.scenes[3].title}
            </p>
          </div>
          <svg
            width="54"
            height="70"
            viewBox="0 0 54 70"
            aria-hidden="true"
            className={reducedMotion ? undefined : 'sway-anim'}
            style={{ flex: 'none', marginTop: 4 }}
          >
            <g transform="rotate(24 27 35)">
              <path d="M27 2 L33 26 L27 68 L21 26 Z" fill="#6E344E" />
              <path d="M27 2 L33 26 L27 30 L21 26 Z" fill="#E88FA7" />
              <ellipse cx="27" cy="6" rx="3.4" ry="4.6" fill="#E7C58A" />
              <path d="M21 26 L33 26 L32.2 30 L21.8 30 Z" fill="#E7C58A" />
            </g>
            <path d="M6 62 q10 4 20 0 t20 0" stroke="#E88FA7" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.6" />
          </svg>
        </div>

        <TypewriterText
          text={config.scenes[3].kicker}
          baseDelay={reducedMotion ? 0 : 26}
          sound={soundOn}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0.1 : 1.2, duration: 0.6 }}
          style={{ marginTop: 24 }}
        >
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 6 }}>
            <svg width="46" height="58" viewBox="0 0 46 58" aria-hidden="true" className="float-anim" style={{ animationDuration: '6s' }}>
              <path d="M23 50 C10 40 4 31 4 22 C4 14 10 9 16 9 C19.5 9 22 11 23 13 C24 11 26.5 9 30 9 C36 9 42 14 42 22 C42 31 36 40 23 50z" fill={sealed ? '#E88FA7' : '#F5C7D2'} stroke="rgba(110,52,78,0.2)" strokeWidth="1" />
              {sealed && (
                <circle cx="23" cy="26" r="5" fill="#E7C58A" />
              )}
            </svg>
          </div>

          {sealed ? (
            <div className="center" style={{ padding: '30px 10px' }}>
              <p className="handwriting" style={{ fontSize: '1.3rem', color: 'var(--ink-soft)', maxWidth: 380, margin: '0 auto 20px' }}>
                Sealed with gratitude. Tap the seal when you're ready to read it — or skip ahead, it will keep.
              </p>
              <motion.button
                type="button"
                className="btn btn-primary"
                onClick={openSeal}
                whileTap={{ scale: 0.95 }}
                aria-label="Open the seal and read the letter"
              >
                Open the seal
              </motion.button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              style={{ padding: '32px 24px' }}
            >
              <TypewriterText
                text={fullLetter}
                className="handwriting"
                baseDelay={reducedMotion ? 0 : 14}
                sound={soundOn}
                ariaLabel={fullLetter}
              />
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      <div className="card-grid cols-2" style={{ marginTop: 22 }}>
        <ExpandableCard
          title="Why You Matter"
          items={config.letter.whyYouMatter}
          open={openCard === 'whyYouMatter'}
          onToggle={() => {
            setOpenCard(openCard === 'whyYouMatter' ? null : 'whyYouMatter')
            if (soundOn) sounds.pluck()
          }}
        />
        <ExpandableCard
          title="Makerspace Moments I'll Never Forget"
          items={config.letter.makerspaceMoments}
          open={openCard === 'makerspaceMoments'}
          onToggle={() => {
            setOpenCard(openCard === 'makerspaceMoments' ? null : 'makerspaceMoments')
            if (soundOn) sounds.pluck()
          }}
        />
      </div>

      <SceneNav
        onBack={back}
        onSkip={() => {
          markComplete('personalLetter')
          next()
        }}
        onContinue={() => {
          markComplete('personalLetter')
          next()
        }}
      />
    </section>
  )
}

function ExpandableCard({
  title,
  items,
  open,
  onToggle,
}: {
  title: string
  items: string[]
  open: boolean
  onToggle: () => void
}) {
  return (
    <div className="paper" style={{ padding: '20px' }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          width: '100%',
          background: 'none',
          border: 'none',
          textAlign: 'left',
          padding: 0,
        }}
      >
        <h3 className="handwriting" style={{ fontSize: '1.35rem', color: 'var(--berry)' }}>
          {title}
        </h3>
        <ChevronDown
          size={18}
          style={{
            flex: 'none',
            transition: 'transform 0.3s',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            color: 'var(--rose)',
          }}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden', margin: 0, padding: 0, listStyle: 'none' }}
          >
            {items.map((item, i) => (
              <li
                key={i}
                className="handwriting"
                style={{
                  fontSize: '1.15rem',
                  lineHeight: 1.5,
                  color: 'var(--ink)',
                  padding: '10px 0 0 20px',
                  position: 'relative',
                }}
              >
                <span aria-hidden="true" style={{ position: 'absolute', left: 0, color: 'var(--rose)' }}>
                  ·
                </span>
                {item}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}