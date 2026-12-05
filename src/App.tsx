import { AnimatePresence, motion } from 'framer-motion'
import { BirthdayProvider, useBirthday } from './state/BirthdayContext'
import { BirthdayTimeline } from './components/BirthdayTimeline'
import { GiftUnwrapScene } from './scenes/GiftUnwrapScene'
import { BirthdayTimelineScene } from './scenes/BirthdayTimelineScene'
import { MoodGardenScene } from './scenes/MoodGardenScene'
import { PersonalLetterScene } from './scenes/PersonalLetterScene'
import { MakerspaceMemoriesScene } from './scenes/MakerspaceMemoriesScene'
import { WisdomCarouselScene } from './scenes/WisdomCarouselScene'
import { GiftCouponsScene } from './scenes/GiftCouponsScene'
import { TeamWishesScene } from './scenes/TeamWishesScene'
import { CandleWishScene } from './scenes/CandleWishScene'
import { ClosingScene } from './scenes/ClosingScene'
import type { SceneId } from './data/birthday'

const SCENE_COMPONENTS: Record<SceneId, () => JSX.Element> = {
  giftUnwrap: GiftUnwrapScene,
  birthdayTimeline: BirthdayTimelineScene,
  moodGarden: MoodGardenScene,
  personalLetter: PersonalLetterScene,
  makerspaceMemories: MakerspaceMemoriesScene,
  wisdomCarousel: WisdomCarouselScene,
  giftCoupons: GiftCouponsScene,
  teamWishes: TeamWishesScene,
  candleWish: CandleWishScene,
  closing: ClosingScene,
}

function BirthdayExperience() {
  const { currentScene } = useBirthday()
  const SceneComponent = SCENE_COMPONENTS[currentScene]
  const isOpening = currentScene === 'giftUnwrap'

  return (
    <>
      {!isOpening && <HeaderShell />}
      <AnimatePresence mode="wait">
        <motion.main
          key={currentScene}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={isOpening ? undefined : 'scene-wrap'}
        >
          <SceneComponent />
        </motion.main>
      </AnimatePresence>
    </>
  )
}

function HeaderShell() {
  const {
    soundOn,
    toggleSound,
  } = useBirthday()

  return (
    <BirthdayTimeline
      soundOn={soundOn}
      onToggleSound={toggleSound}
    />
  )
}

export default function App() {
  return (
    <BirthdayProvider initialScene="giftUnwrap">
      <BirthdayExperience />
    </BirthdayProvider>
  )
}