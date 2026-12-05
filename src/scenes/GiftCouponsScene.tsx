import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ConfettiBurst } from '../components/ConfettiBurst'
import { SceneHeader } from '../components/SceneHeader'
import { SceneNav } from '../components/SceneNav'
import { useBirthday } from '../state/BirthdayContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { sounds } from '../audio/soundEngine'
import type { GiftCouponConfig } from '../data/birthday'

interface GiftBoxItemProps {
  coupon: GiftCouponConfig
  index: number
  onOpen: (id: string) => void
  openedIds: string[]
  reducedMotion: boolean
  soundOn: boolean
}

function getLidAnimation(state: 'closed' | 'opening' | 'opened') {
  if (state === 'opening') return { rotateX: -120, y: -20 }
  if (state === 'opened') return { rotateX: -140, y: -30 }
  return { rotateX: 0, y: 0 }
}

function getBaseAnimation(state: 'closed' | 'opening' | 'opened') {
  if (state === 'opening') return { scale: 1.05, y: -5 }
  if (state === 'opened') return { scale: 1, y: 0 }
  return { scale: 1, y: 0 }
}

function GiftBoxItem({ coupon, index, onOpen, openedIds, reducedMotion, soundOn }: GiftBoxItemProps) {
  const isOpened = openedIds.includes(coupon.id)
  const [localState, setLocalState] = useState<'closed' | 'opening' | 'opened'>('closed')

  const handleClick = () => {
    if (isOpened || localState !== 'closed') return
    setLocalState('opening')
    if (soundOn) sounds.chime()
    window.setTimeout(() => {
      setLocalState('opened')
      if (soundOn) sounds.unfold()
      onOpen(coupon.id)
    }, reducedMotion ? 100 : 800)
  }

  const lidAnimation = getLidAnimation(localState)
  const baseAnimation = getBaseAnimation(localState)

  return (
    <motion.div
      className="gift-coupon-item"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleClick()}
      aria-label={coupon.title}
      aria-expanded={isOpened || localState === 'opened'}
    >
      {!isOpened && localState === 'closed' ? (
        <div className="gift-coupon-box" style={{ perspective: '1000px', cursor: 'pointer' }}>
          <motion.div
            className="coupon-box-lid"
            animate={lidAnimation}
            transition={{ duration: reducedMotion ? 0.1 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'bottom center',
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="coupon-box-face top" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>🎁</div>
            <div className="coupon-box-face front" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>{coupon.emoji}</div>
            <div className="coupon-box-face back" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>🎀</div>
            <div className="coupon-box-face left" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>💝</div>
            <div className="coupon-box-face right" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>💖</div>
          </motion.div>

          <motion.div
            className="coupon-box-base"
            animate={baseAnimation}
            transition={{ duration: reducedMotion ? 0.1 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="coupon-box-face front" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>🎂</div>
            <div className="coupon-box-face back" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>💛</div>
            <div className="coupon-box-face left" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>✨</div>
            <div className="coupon-box-face right" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>🎀</div>
            <div className="coupon-box-face top" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>💝</div>
            <div className="coupon-box-face bottom" style={{ background: `linear-gradient(135deg, var(--blush), var(--rose))`, border: '2px solid var(--gold)' }}>💖</div>
          </motion.div>
        </div>
      ) : (
        <AnimatePresence>
          <motion.div
            key={coupon.id}
            className="gift-card paper paper-stitched opened"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="gift-card-emoji" aria-hidden="true">{coupon.emoji}</div>
            <h3 className="serif">{coupon.title}</h3>
            <p className="handwriting">{coupon.detail}</p>
            <motion.div
              className="gift-card-tag"
              initial={{ opacity: 0, rotate: -10 }}
              animate={{ opacity: 1, rotate: 0 }}
            >
              <span className="handwriting">A little promise from Vipin 💛</span>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      )}
    </motion.div>
  )
}

export function GiftCouponsScene() {
  const { config, markComplete, next, back, soundOn } = useBirthday()
  const reducedMotion = useReducedMotion()
  const [openedIds, setOpenedIds] = useState<string[]>([])
  const [showConfetti, setShowConfetti] = useState(false)

  const handleOpen = (id: string) => {
    setOpenedIds((prev) => [...prev, id])
    if (openedIds.length + 1 === config.coupons.length) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
  }

  return (
    <section aria-label="Birthday gifts">
      <ConfettiBurst trigger={showConfetti} colors={['#F5C7D2', '#E7C58A', '#B8D8BA', '#FFF8F0', '#E88FA7']} pieceCount={80} />

      <SceneHeader
        kicker={config.scenes[7].kicker}
        title={config.scenes[7].title}
        subtitle="Eight small promises. No strings. No pressure. Just little ways I'd love to show appreciation — if and when you'd enjoy them."
      />

      <div className="gift-coupons-grid" style={{ marginTop: 24 }} role="list" aria-label="Birthday gifts">
        {config.coupons.map((coupon, i) => (
          <GiftBoxItem
            key={coupon.id}
            coupon={coupon}
            index={i}
            onOpen={handleOpen}
            openedIds={openedIds}
            reducedMotion={reducedMotion}
            soundOn={soundOn}
          />
        ))}
      </div>

      <motion.p
        className="coupons-note handwriting"
        style={{ textAlign: 'center', color: 'var(--ink-soft)', marginTop: 24, fontSize: '1.1rem', maxWidth: 500, margin: '24px auto 0' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {config.couponsNote}
      </motion.p>

      <SceneNav
        onBack={back}
        onSkip={() => {
          markComplete('giftCoupons')
          next()
        }}
        onContinue={() => {
          markComplete('giftCoupons')
          next()
        }}
      />
    </section>
  )
}