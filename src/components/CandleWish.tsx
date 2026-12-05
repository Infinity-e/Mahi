import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, Sparkles, Heart } from 'lucide-react'
import { useBirthday } from '../state/BirthdayContext'
import { sounds } from '../audio/soundEngine'

interface CandleWishProps {
  reducedMotion: boolean
}

export function CandleWish({ reducedMotion }: CandleWishProps) {
  const { config, markComplete, soundOn } = useBirthday()
  const [wish, setWish] = useState('')
  const [blown, setBlown] = useState(false)
  const [listening, setListening] = useState(false)
  const [pastWishes, setPastWishes] = useState<string[]>([])
  const candleRef = useRef<HTMLDivElement>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    const saved = localStorage.getItem('bday.wishes.v1')
    if (saved) {
      try {
        setPastWishes(JSON.parse(saved))
      } catch {}
    }
  }, [])

  const saveWish = (newWish: string) => {
    const updated = [...pastWishes, newWish].slice(-10)
    setPastWishes(updated)
    localStorage.setItem('bday.wishes.v1', JSON.stringify(updated))
  }

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      audioContextRef.current = new AudioContext()
      const source = audioContextRef.current.createMediaStreamSource(stream)
      analyserRef.current = audioContextRef.current.createAnalyser()
      analyserRef.current.fftSize = 256
      source.connect(analyserRef.current)
      setListening(true)
      detectBlow()
    } catch {
      setListening(false)
    }
  }

  const detectBlow = () => {
    if (!analyserRef.current || !listening) return
    const data = new Uint8Array(analyserRef.current.frequencyBinCount)
    analyserRef.current.getByteFrequencyData(data)
    const avg = data.reduce((a, b) => a + b, 0) / data.length
    if (avg > 50) {
      blowCandle()
    } else {
      animationRef.current = requestAnimationFrame(detectBlow)
    }
  }

  const blowCandle = () => {
    if (blown || !wish.trim()) return
    setBlown(true)
    if (soundOn) sounds.chime()
    saveWish(wish)
    if (audioContextRef.current) {
      audioContextRef.current.close()
      audioContextRef.current = null
    }
    setListening(false)
    markComplete('candleWish')
  }

  const handleClickBlow = () => {
    if (!wish.trim()) return
    blowCandle()
  }

  const flameStyle = {
    transformOrigin: 'bottom center',
    transition: blown ? 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
  }

  return (
    <section aria-label="Make a wish" className="candle-wish-scene">
      <div className="candle-container" ref={candleRef}>
        <motion.div
          className="candle"
          animate={{ scale: blown ? 0.95 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="candle-body" />
          <motion.div
            className="flame"
            style={flameStyle}
            animate={{
              scale: blown ? 0 : 1,
              opacity: blown ? 0 : 1,
              rotate: blown ? 90 : 0,
            }}
            transition={{ duration: reducedMotion ? 0.1 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flame-inner" />
            <div className="flame-glow" />
          </motion.div>
        </motion.div>

        <AnimatePresence>
          {blown && (
            <motion.div
              className="wish-float"
              initial={{ opacity: 0, y: 0, scale: 0.8 }}
              animate={{ opacity: 1, y: -200, scale: 1 }}
              exit={{ opacity: 0, y: -300 }}
              transition={{ duration: 2, ease: 'easeOut' }}
              style={{ pointerEvents: 'none' }}
            >
              <div className="wish-bubble">
                <span className="wish-text">{wish}</span>
                <Sparkles size={16} className="wish-sparkle" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="smoke-container" aria-hidden="true">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="smoke-particle"
              animate={{
                y: blown ? [-20, -100] : 0,
                opacity: blown ? [0, 0.4, 0] : 0,
                scale: blown ? [0.5, 1.5] : 0.5,
              }}
              transition={{
                duration: reducedMotion ? 0.1 : 2,
                delay: i * 0.1,
                ease: 'easeOut',
              }}
              style={{ position: 'absolute', left: '50%', bottom: 60, transform: 'translateX(-50%)' }}
            />
          ))}
        </div>
      </div>

      <div className="wish-input-area">
        <label htmlFor="birthday-wish" className="handwriting wish-label">
          Make a wish for the lab, for your projects, for yourself...
        </label>
        <div className="wish-input-wrapper">
          <textarea
            id="birthday-wish"
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            placeholder="Type your wish here..."
            disabled={blown}
            rows={3}
            className="wish-textarea"
            aria-label="Your birthday wish"
          />
          <div className="wish-actions">
            <button
              type="button"
              className={`btn ${blown ? 'btn-ghost' : 'btn-primary'} blow-btn`}
              onClick={handleClickBlow}
              disabled={blown || !wish.trim()}
              aria-label={blown ? 'Wish sent' : 'Blow the candle'}
            >
              {listening && !blown ? (
                <>
                  <Mic size={18} className="mic-listening" />
                  Listening... blow gently
                </>
              ) : blown ? (
                <>
                  <Heart size={18} fill="currentColor" />
                  Wish sent! 💛
                </>
              ) : (
                <>
                  <Mic size={18} />
                  {config.candleWish.buttonLabel}
                </>
              )}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={startListening}
              disabled={blown || listening}
              aria-label="Use microphone to blow"
            >
              <Mic size={18} /> Use Mic
            </button>
          </div>
        </div>

        <AnimatePresence>
          {pastWishes.length > 0 && (
            <motion.div
              className="past-wishes"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <h4 className="handwriting" style={{ color: 'var(--berry)', marginBottom: 12 }}>
                Previous Wishes
              </h4>
              <div className="wishes-list">
                {pastWishes.slice(-5).reverse().map((w, i) => (
                  <div key={i} className="past-wish-item">
                    <Sparkles size={14} style={{ color: 'var(--gold)' }} />
                    <span className="handwriting" style={{ fontSize: '1.1rem' }}>{w}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}