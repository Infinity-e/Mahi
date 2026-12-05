import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Gift, RotateCcw } from 'lucide-react'
import { GiftBox } from '../components/GiftBox'
import { ConfettiBurst } from '../components/ConfettiBurst'
import { TypewriterText } from '../components/TypewriterText'
import { WashiTape } from '../components/WashiTape'
import { useBirthday } from '../state/BirthdayContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { sounds } from '../audio/soundEngine'
import { nextUnvisited } from '../utils/progress'
import type { SceneId } from '../data/birthday'

const birthdayDecors = [
  { emoji: '🎂', color: 'var(--rose)' },
  { emoji: '🎁', color: 'var(--gold)' },
  { emoji: '🎈', color: 'var(--blush)' },
  { emoji: '🧁', color: 'var(--sage)' },
  { emoji: '🎊', color: 'var(--berry)' },
  { emoji: '✨', color: 'var(--gold)' },
]

export function GiftUnwrapScene() {
  const { config, scenes, navigate, markComplete, completed, replay, soundOn } = useBirthday()
  const reducedMotion = useReducedMotion()
  const [boxState, setBoxState] = useState<'closed' | 'opening' | 'opened'>('closed')
  const [showConfetti, setShowConfetti] = useState(false)
  const hasProgress = completed.length > 0

  const openGift = () => {
    setBoxState('opening')
    if (soundOn) sounds.chime()
    window.setTimeout(() => {
      setBoxState('opened')
      setShowConfetti(true)
      markComplete('giftUnwrap')
      window.setTimeout(() => {
        const target = nextUnvisited(scenes, [...completed, 'giftUnwrap']) as SceneId | null
        navigate(target ?? 'birthdayTimeline')
      }, reducedMotion ? 100 : 1500)
    }, reducedMotion ? 100 : 1000)
  }

  const skip = () => {
    markComplete('giftUnwrap')
    navigate('birthdayTimeline')
  }

  return (
    <section aria-label="Gift Unwrapping">
      <ConfettiBurst trigger={showConfetti} onComplete={() => setShowConfetti(false)} colors={['#F5C7D2', '#E7C58A', '#B8D8BA', '#FFF8F0', '#E88FA7']} pieceCount={100} />

      {birthdayDecors.map((decor, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="float-anim"
          style={{
            position: 'fixed',
            left: `${5 + i * 18}%`,
            top: `${15 + (i % 3) * 25}%`,
            color: decor.color,
            opacity: 0.4,
            fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
            pointerEvents: 'none',
            animationDelay: `${i * 1.2}s`,
            animationDuration: `${7 + (i % 3) * 2}s`,
            zIndex: 0,
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 4, repeat: Infinity, delay: i * 0.8 }}
        >
          {decor.emoji}
        </motion.span>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="paper paper-stitched"
        style={{ marginTop: 24, transform: 'rotate(-0.4deg)', zIndex: 1, position: 'relative', maxWidth: 700, margin: '24px auto 0', padding: '32px' }}
      >
        <WashiTape color="#F5C7D2" style={{ top: -12, left: 40, transform: 'rotate(-6deg)' }} />
        <WashiTape color="#E7C58A" style={{ top: -12, right: 40, transform: 'rotate(5deg)' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <p
              className="handwriting ink-line"
              style={{
                fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                color: 'var(--berry)',
                lineHeight: 1.3,
                display: 'inline-block',
                marginBottom: 18,
              }}
            >
              {config.introTitle}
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
          text={config.openingNote}
          baseDelay={reducedMotion ? 0 : 26}
          sound={soundOn}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0.1 : 1.2, duration: 0.6 }}
          style={{ marginTop: 24 }}
        >
          <div style={{ margin: '24px 0 8px' }}>
            <GiftBox
              state={boxState}
              recipient={config.recipient}
              reducedMotion={reducedMotion}
              onOpen={openGift}
            />
          </div>

          {boxState === 'closed' && !hasProgress && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <p className="handwriting" style={{ fontSize: '1.2rem', color: 'var(--ink)', maxWidth: 480, margin: '0 auto 20px', lineHeight: 1.5 }}>
                {config.openingLine}
              </p>
              <div className="row" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary" onClick={openGift}>
                  <Gift size={18} /> {config.openingButton}
                </button>
                <button type="button" className="btn-skip" onClick={skip}>
                  {config.openingSecondary}
                </button>
              </div>
            </motion.div>
          )}

          {boxState === 'closed' && hasProgress && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="stack"
              style={{ alignItems: 'center' }}
            >
              <p className="handwriting" style={{ fontSize: '1.2rem', color: 'var(--ink-soft)', maxWidth: 440 }}>
                Welcome back. Your place in this birthday world is still saved.
              </p>
              <div className="row" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary" onClick={openGift}>
                  <Gift size={18} /> {config.continueButton}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    replay()
                    setBoxState('closed')
                  }}
                >
                  <RotateCcw size={16} /> {config.startOverButton}
                </button>
              </div>
              <button type="button" className="btn-skip" onClick={openGift}>
                Watch the unwrapping again
              </button>
            </motion.div>
          )}

          <AnimatePresence>
            {boxState === 'opened' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="paper paper-stitched"
                style={{ marginTop: 32, maxWidth: 500, margin: '32px auto 0', padding: '30px' }}
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  style={{ display: 'block', fontSize: '3rem', marginBottom: 16 }}
                >
                  🎂
                </motion.span>
                <h2 className="serif" style={{ fontSize: 'clamp(1.8rem, 6vw, 2.5rem)', marginBottom: 16, color: 'var(--berry)' }}>
                  Happy Birthday, Nupur Ma'am! 💛
                </h2>
                <p className="handwriting" style={{ fontSize: '1.2rem', lineHeight: 1.6, color: 'var(--ink)' }}>
                  Eight months of guidance, laughter, and making the lab feel like home.
                  Thank you for everything.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  )
}