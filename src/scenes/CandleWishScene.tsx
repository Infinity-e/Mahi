import { SceneHeader } from '../components/SceneHeader'
import { SceneNav } from '../components/SceneNav'
import { CandleWish } from '../components/CandleWish'
import { useBirthday } from '../state/BirthdayContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function CandleWishScene() {
  const { config, markComplete, next, back } = useBirthday()
  const reducedMotion = useReducedMotion()

  return (
    <section aria-label="Make a wish">
      <SceneHeader
        kicker={config.scenes[9].kicker}
        title={config.scenes[9].title}
        subtitle="Type a wish. Blow the candle (click or use your mic). Watch it float up. It stays here whenever you return."
      />

      <div className="candle-wish-scene-wrapper" style={{ marginTop: 24 }}>
        <CandleWish reducedMotion={reducedMotion} />
      </div>

      <SceneNav
        onBack={back}
        onSkip={() => {
          markComplete('candleWish')
          next()
        }}
        onContinue={() => {
          markComplete('candleWish')
          next()
        }}
      />
    </section>
  )
}