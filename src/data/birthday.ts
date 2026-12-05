export type MoodId =
  | 'joyful'
  | 'grateful'
  | 'nostalgic'
  | 'blessed'
  | 'reflective'
  | 'excited'

export type ResponseId = 'thankyou' | 'memory' | 'wishforme' | 'smile'

export interface MoodConfig {
  id: MoodId
  label: string
  emoji: string
  message: string
  buttonLabel: string
  target: SceneId
}

export interface LetterConfig {
  salutation: string
  paragraphs: string[]
  signature: string
  whyYouMatter: string[]
  makerspaceMoments: string[]
}

export interface MemoryCardConfig {
  id: string
  title: string
  caption: string
  emoji: string
}

export interface WisdomCardConfig {
  id: string
  title: string
  story: string
  emoji: string
}

export interface ShayariVerse {
  id: number
  hinglish: string[]
}

export interface GiftCouponConfig {
  id: string
  title: string
  detail: string
  emoji: string
}

export interface TeamWishConfig {
  id: string
  from: string
  note: string
  emoji: string
}

export interface CandleWishConfig {
  enabled: boolean
  placeholder: string
  buttonLabel: string
}

export interface FinalResponseConfig {
  heading: string
  subheading: string
  choices: {
    id: ResponseId
    label: string
    message: string
    actionLabel: string
    actionResult?: string
  }[]
  writeLabel: string
  privacyNotice: string
  copyButton: string
  copiedButton: string
}

export interface CompletionConfig {
  title: string
  branches: Record<ResponseId | 'none', string[]>
}

export type SceneId =
  | 'giftUnwrap'
  | 'birthdayTimeline'
  | 'moodGarden'
  | 'personalLetter'
  | 'makerspaceMemories'
  | 'wisdomCarousel'
  | 'giftCoupons'
  | 'teamWishes'
  | 'candleWish'
  | 'closing'

export interface SceneDef {
  id: SceneId
  title: string
  kicker: string
}

export interface BirthdayConfig {
  sender: string
  recipient: string
  openingNote: string
  openingLine: string
  openingButton: string
  openingSecondary: string
  continueButton: string
  startOverButton: string
  introTitle: string
  introText: string
  moods: MoodConfig[]
  letter: LetterConfig
  memories: MemoryCardConfig[]
  wisdom: WisdomCardConfig[]
  shayari: ShayariVerse[]
  coupons: GiftCouponConfig[]
  couponsNote: string
  teamWishes: TeamWishConfig[]
  candleWish: CandleWishConfig
  finalResponse: FinalResponseConfig
  completion: CompletionConfig
  milestones: { value: number; label: string }[]
  timeline: {
    milestones: {
      id: string
      label: string
      date: string
      tooltip: string
    }[]
  }
  scenes: SceneDef[]
}

export const birthday: BirthdayConfig = {
  sender: 'Vipin',
  recipient: 'Nupur Ma\'am',
  openingNote: 'A little birthday world, made with gratitude.\nFor the mentor who makes the lab feel like home.',
  openingLine: 'Eight months since April. Feels like years — the good kind. Open your gift, Ma\'am.',
  openingButton: 'Unwrap your birthday surprise',
  openingSecondary: 'Not now',
  continueButton: 'Continue where you left off',
  startOverButton: 'Start from the beginning',
  introTitle: 'Vipin made a little birthday world for Nupur Ma\'am…',
  introText: `Eight months. April to December. In makerspace time, that's a lifetime of servos, sensors, stolen PPT slides, and countless "Ma'am, why won't this work?" moments.

You've been the calm in the chaos. The listener before the guide. The "did you eat?" in the middle of deadlines. The raised eyebrow at my borrowed slide designs. The laughter that makes 9-to-5 feel like home.

This isn't a grand gesture. It's a small corner of the internet where I wanted to say things properly — with the time and care they deserve.

Happy Birthday, Ma'am. Thank you for everything.`,

  moods: [
    {
      id: 'joyful',
      label: 'Joyful',
      emoji: '😊',
      message: 'Your smile lights up the lab. Keep shining — it\'s contagious in the best way.',
      buttonLabel: 'Read a little note for you',
      target: 'personalLetter',
    },
    {
      id: 'grateful',
      label: 'Grateful',
      emoji: '🙏',
      message: 'Gratitude looks good on you. But then, everything does. Here\'s a letter I wrote.',
      buttonLabel: 'Open the letter',
      target: 'personalLetter',
    },
    {
      id: 'nostalgic',
      label: 'Nostalgic',
      emoji: '📸',
      message: 'Eight months of memories. Half-built robots, borrowed slides, endless ideas. Let\'s revisit them.',
      buttonLabel: 'Visit memory lane',
      target: 'makerspaceMemories',
    },
    {
      id: 'blessed',
      label: 'Blessed',
      emoji: '✨',
      message: 'Counting blessings? The lab counts you as one of its biggest. Always.',
      buttonLabel: 'See what the team says',
      target: 'teamWishes',
    },
    {
      id: 'reflective',
      label: 'Reflective',
      emoji: '🤔',
      message: 'Quiet moments matter too. Here are some thoughts on what you\'ve taught us — without saying a word.',
      buttonLabel: 'Read the wisdom cards',
      target: 'wisdomCarousel',
    },
    {
      id: 'excited',
      label: 'Excited',
      emoji: '🎉',
      message: 'Birthday energy! Let\'s make a wish, open some gifts, and celebrate properly.',
      buttonLabel: 'Start the celebration',
      target: 'giftCoupons',
    },
  ],

  letter: {
    salutation: 'Dear Nupur Ma\'am,',
    paragraphs: [
      'Happy Birthday.',
      'Eight months since April. Feels like years — the good kind.',
      'I didn\'t expect, when I joined the makerspace, to find someone who\'d become the person I bring every stuck servo, every fried board, every "Ma\'am, why won\'t this work?" to. You\'ve listened to all of it. The complaints. The wild robotics plans that stalled at the chassis stage. The PPT presentations where I... may have borrowed your slide designs more than once (my class grades thanked you; your raised eyebrow said you knew).',
      'You never said "figure it out yourself." You said: "Let\'s look at it together." And you solved it. Every time. Without making me feel small for asking.',
      'The lab runs morning to afternoon, but your impact doesn\'t clock out. It\'s in the patience you taught me when I wanted to rush. The "what if we try this?" instead of "you did it wrong." The "did you eat?" check in the middle of chaos. The way you remember every project\'s details. The jokes, the leg-pulling, the laughter that makes the space feel like home instead of just a workspace.',
      'You\'ve been guide, sounding board, problem-solver, PPT inspiration, and the calm center of more chaotic days than I can count.',
      'Thank you for all of it. For the guidance. The listening. The solutions. The stolen slide layouts. The robotics dreams we talked through. The laughs. The "proud of you" that means everything.',
      'Still learning from you. Always.',
    ],
    signature: 'With gratitude,\nVipin',
    whyYouMatter: [
      'You listen before you guide — every single time',
      'You make failure feel like a step, not a verdict',
      'The "did you eat?" checks keep us human, not just productive',
      'You remember every project\'s details, even the small ones',
      'The lab feels like home because you\'re in it',
    ],
    makerspaceMoments: [
      'The PPT "collaboration" — your slides, my A+, your knowing eyebrow raise',
      'Every complaint brought to you: stuck servos, fried boards, "why won\'t this work" — all solved',
      'The robot army we planned (half a chassis built, currently hibernating on the shelf)',
      'Every wild idea: "Ma\'am, is this good?" "Can we do this?" — met with "hmm, let\'s think"',
      'The morning coffee chats that turned into project strategy sessions',
      'The jokes, the leg-pulling, the "Vipin, again?" sighs — the laughter that echoes daily',
    ],
  },

  memories: [
    {
      id: 'ppt',
      title: 'The PPT "Inspiration"',
      caption: 'Ma\'am\'s slides → my class presentation. A+ grade. Her reaction: a raised eyebrow and "Cite your sources, Vipin." Worth it.',
      emoji: '📊',
    },
    {
      id: 'complaints',
      title: 'Complaint Department',
      caption: 'Every stuck servo, fried board, "why won\'t this work" — brought to Ma\'am. She listened. Advised. Solved. Every single time.',
      emoji: '🔧',
    },
    {
      id: 'robotics',
      title: 'Robotics Dreams (Paused)',
      caption: 'Planned a robot army. Built half a chassis. Life happened. The dream pauses — but the chats about it were the best part.',
      emoji: '🤖',
    },
    {
      id: 'ideas',
      title: 'Idea Soundboard',
      caption: '"Ma\'am, is this good?" "Can we do this?" "What about...?" Every wild idea got a thoughtful "hmm, let\'s think" — never a flat no.',
      emoji: '💡',
    },
    {
      id: 'lunch',
      title: 'The "Did You Eat?" Checks',
      caption: 'Morning chaos. Deadlines. You still pause: "Vipin, lunch khaya?" That care keeps us human, not just productive.',
      emoji: '🍱',
    },
    {
      id: 'laughter',
      title: 'Laughter & Leg-Pulling',
      caption: 'The jokes. The gentle roasts. The "Vipin, again?" sighs. The lab echoes with laughter because of you. Still does, every morning.',
      emoji: '😄',
    },
  ],

  wisdom: [
    {
      id: 'patience',
      title: 'Patience > Perfection',
      story: 'When I rushed: "Let it fail properly first. Then we fix it." The servo still jitters — but I know *why* now.',
      emoji: '⏳',
    },
    {
      id: 'listening',
      title: 'Listening First',
      story: 'Every complaint, every rambling idea — you heard the *person* before the problem. That\'s rare. That\'s you.',
      emoji: '👂',
    },
    {
      id: 'kindness',
      title: 'Kindness in Debugging',
      story: 'Never "you did it wrong." Always "what if we try this?" You make failure feel like a step, not a verdict.',
      emoji: '💚',
    },
    {
      id: 'balance',
      title: 'Balance: Work & Human',
      story: 'Morning coffee. "Did you eat?" checks. The lab runs 9–5, but you make it feel like home all day.',
      emoji: '☕',
    },
    {
      id: 'ego',
      title: 'Guidance Without Ego',
      story: 'You never said "I told you so." Even when you did. You let me learn, then smiled when I got it.',
      emoji: '🌱',
    },
    {
      id: 'joy',
      title: 'Joy is a Leadership Skill',
      story: 'The leg-pulling. The shared laughs. You proved a serious lab can still be a happy place. We\'re better for it.',
      emoji: '😊',
    },
  ],

  shayari: [
    {
      id: 1,
      hinglish: [
        'Janamdin mubarak ho, ye din aaye baar-baar',
        'Dil se nikli dua — khushiyan hon beshumaar',
      ],
    },
    {
      id: 2,
      hinglish: [
        'Phool khilte rahen zindagi ki raahon mein',
        'Hassi chhaye rahe, har pal, har baar',
      ],
    },
    {
      id: 3,
      hinglish: [
        'Subah ki pehli kiran jaisi ho yeh zindagi',
        'Roshni bhar de, har andhere ko paar',
      ],
    },
    {
      id: 4,
      hinglish: [
        'Sapne sawaro, udaan bhar khwabon ki',
        'Janamdin par yehi dua — mile pyaar hi pyaar',
      ],
    },
    {
      id: 5,
      hinglish: [
        'Umr badhti rahe, lekin dil rahe jawaan',
        'Har saal aaye naya, naya ho tyohaar',
      ],
    },
  ],

  coupons: [
    {
      id: 'coffee',
      title: 'Coffee & Zero Work Talk',
      detail: 'Just us. Good coffee. No project updates. No deadlines. Only life.',
      emoji: '☕',
    },
    {
      id: 'book',
      title: 'A Book You\'ll Actually Like',
      detail: 'Not a textbook. Something that makes you think, laugh, or both. My treat.',
      emoji: '📚',
    },
    {
      id: 'nomorning',
      title: '"No Meetings" Morning Pass',
      detail: 'One morning. You disappear. I cover. You recharge. No questions.',
      emoji: '🌅',
    },
    {
      id: 'soundboard',
      title: 'Idea Soundboard — Unlimited',
      detail: 'Bring any wild idea. "Can we build a...?" I\'ll say: "Let\'s sketch it."',
      emoji: '🎨',
    },
    {
      id: 'lunch',
      title: 'A Proper "Well Done" Lunch',
      detail: 'When the next thing works — and it will — lunch is on me. You pick the place.',
      emoji: '🍽️',
    },
    {
      id: 'immunity',
      title: 'Leg-Pulling Immunity (1 Day)',
      detail: '24 hours. Zero roasts from me. You can test it. I\'ll behave. Maybe.',
      emoji: '🛡️',
    },
    {
      id: 'note',
      title: 'The "Proud of You" Note',
      detail: 'Handwritten. Specific. For a win only you\'d notice. Delivered when you least expect it.',
      emoji: '💌',
    },
    {
      id: 'robotics',
      title: 'Robotics Dream — Phase 2',
      detail: 'When you\'re ready. Whiteboard\'s waiting. We finish what we started.',
      emoji: '🤖',
    },
  ],
  couponsNote: 'These aren\'t obligations. Just little ways I\'d love to show appreciation — if and when you\'d enjoy them. No pressure, ever.',

  teamWishes: [
    {
      id: 'junior',
      from: 'A Junior',
      note: 'Ma\'am, you\'re the only one who listens before guiding. That means everything. Happy Birthday! 🌸',
      emoji: '🌸',
    },
    {
      id: 'colleague',
      from: 'A Colleague',
      note: 'The lab runs smoother because you\'re in it. Grateful for your patience and wisdom. 🎂',
      emoji: '🎂',
    },
    {
      id: 'student',
      from: 'A Student',
      note: 'Thank you for never making me feel silly for asking "basic" questions. You\'re a rare mentor. 💛',
      emoji: '💛',
    },
    {
      id: 'lab',
      from: 'The Lab Itself',
      note: '8 months brighter with you here. Here\'s to many more. Happy Birthday, Nupur Ma\'am! ✨',
      emoji: '✨',
    },
    {
      id: 'vipin',
      from: 'Vipin',
      note: 'You\'re the reason this lab feels like home. Thank you for everything. Happy Birthday, Ma\'am. 💛',
      emoji: '💛',
    },
  ],

  candleWish: {
    enabled: true,
    placeholder: 'Make a wish for the lab, for your projects, for yourself...',
    buttonLabel: 'Blow the candle',
  },

  finalResponse: {
    heading: 'That\'s everything I wanted to share for now.',
    subheading: 'Thank you for spending time in this little birthday world. You can tell me how you\'re feeling, or simply leave this letter here.',
    choices: [
      {
        id: 'thankyou',
        label: 'Thank you',
        message: 'You\'re welcome. This was long overdue. 💛',
        actionLabel: 'Keep this moment',
        actionResult: 'Kept. This little birthday corner stays yours — exactly as you left it.',
      },
      {
        id: 'memory',
        label: 'Share a memory',
        message: 'I\'d love to hear it. Write it down and I\'ll add it to the wall. The lab\'s history deserves your voice.',
        actionLabel: 'Write your memory',
      },
      {
        id: 'wishforme',
        label: 'A wish for me',
        message: 'Bold of you. Okay — hit me. I\'m listening.',
        actionLabel: 'Write your wish for me',
      },
      {
        id: 'smile',
        label: 'Just smile',
        message: 'Mission accomplished. 😊 That\'s all I needed.',
        actionLabel: 'Close with a smile',
        actionResult: 'Closed. But the gratitude stays open-ended. Always.',
      },
    ],
    writeLabel: 'Write anything you\'d like to share (optional).',
    privacyNotice: 'This website has no server. Anything you write stays in this browser session on this device and is not sent anywhere. Use the copy button to send it through a channel you choose.',
    copyButton: 'Copy my message',
    copiedButton: 'Copied',
  },

  completion: {
    title: 'You reached the end of this little birthday world.',
    branches: {
      thankyou: [
        'Thank you for being here, for being you, and for making eight months feel like a gift.',
        'This little world ends here. The gratitude doesn\'t.',
        'Happy Birthday, Ma\'am. Today and every day the lab runs brighter because of you.',
      ],
      memory: [
        'Thank you for sharing that. It means more than you know.',
        'The lab\'s story is made of moments like yours. I\'m honored to have witnessed some of them.',
        'Happy Birthday, Ma\'am. Keep writing the story.',
      ],
      wishforme: [
        'Received. And I\'ll hold it close.',
        'Thank you for the wish — and for the trust behind it.',
        'Happy Birthday, Ma\'am. Your turn to shine.',
      ],
      smile: [
        'That smile? That\'s the best gift this little world could ask for.',
        'Happy Birthday, Nupur Ma\'am. Keep lighting up the lab.',
      ],
      none: [
        'Thank you for spending a little time in this world I made for you.',
        'You don\'t have to leave an answer. I just wanted to put these words somewhere you could read them.',
        'Happy Birthday, Ma\'am. Eight months down, a lifetime to go.',
      ],
    },
  },

  milestones: [
    { value: 0, label: 'A little birthday gift, just for you' },
    { value: 10, label: 'The gift unwraps...' },
    { value: 20, label: 'Eight months of memories' },
    { value: 35, label: 'How are you feeling today?' },
    { value: 50, label: 'A letter from the heart' },
    { value: 60, label: 'Makerspace memories revisited' },
    { value: 70, label: 'Wisdom collected along the way' },
    { value: 80, label: 'Shayari from the heart' },
    { value: 90, label: 'Gifts, wishes, and team love' },
    { value: 100, label: 'You\'ve reached the end of this birthday world' },
  ],

  timeline: {
    milestones: [
      {
        id: 'joined',
        label: 'Joined Lab',
        date: 'April 2026',
        tooltip: '8 months. Feels like years (the good kind).',
      },
      {
        id: 'ppt',
        label: 'PPT "Inspiration"',
        date: 'May 2026',
        tooltip: 'Borrowed Ma\'am\'s slide magic. Class presentation: A+. Her reaction: knowing look.',
      },
      {
        id: 'soundboard',
        label: 'Idea Soundboard Era',
        date: 'August 2026',
        tooltip: 'Every wild idea met with "hmm, let\'s think." Never a flat no.',
      },
      {
        id: 'today',
        label: 'Today',
        date: 'December 2026',
        tooltip: 'Birthday girl. Problem-solver. Mentor. Lab\'s heartbeat.',
      },
    ],
  },

  scenes: [
    { id: 'giftUnwrap', title: 'Unwrap Your Gift', kicker: 'Scene 1 · A tiny door, slightly open' },
    { id: 'birthdayTimeline', title: 'Eight Months Journey', kicker: 'Scene 2 · April to December' },
    { id: 'moodGarden', title: 'How Are You Feeling?', kicker: 'Scene 3 · Choose your birthday mood' },
    { id: 'personalLetter', title: 'A Letter for You', kicker: 'Scene 4 · Ink, sealed with gratitude' },
    { id: 'makerspaceMemories', title: 'Makerspace Memories', kicker: 'Scene 5 · Our little corner\'s story' },
    { id: 'wisdomCarousel', title: 'What You Taught Us', kicker: 'Scene 6 · Lessons without words' },
    { id: 'giftCoupons', title: 'Birthday Gifts', kicker: 'Scene 7 · Small promises, no strings' },
    { id: 'teamWishes', title: 'From the Lab', kicker: 'Scene 8 · Voices that appreciate you' },
    { id: 'candleWish', title: 'Make a Wish', kicker: 'Scene 9 · Blow the candle, set it free' },
    { id: 'closing', title: 'Your Turn', kicker: 'Scene 10 · The ending is yours' },
  ],
}