// A snapshot of the public App Store record of each live Hey Wrist app.
//
// Source: Apple's lookup API, US storefront, taken 5 December 2026:
//   curl "https://itunes.apple.com/lookup?id=<id>&country=us"
// The site never fetches this at build or request time. When a listing changes
// (a rename, new screenshots, a new platform), refresh the record here and the
// copy in apps.ts that is written from it.
//
// `iPad` is true when the record lists the "iosUniversal" feature; `appleWatch`
// when its supportedDevices include "Watch4-Watch4", which Apple adds only for
// apps that ship a watchOS app. `description` is the store copy as published;
// it carries US prices, so never render it on the site.

export type AppStoreRecord = {
  id: string;
  trackName: string;
  version: string;
  currentVersionReleaseDate: string;
  releaseDate: string;
  primaryGenreName: string;
  genres: readonly string[];
  minimumOsVersion: string;
  iPad: boolean;
  appleWatch: boolean;
  contentAdvisoryRating: string;
  price: number;
  sellerUrl: string | null;
  screenshotCount: number;
  description: string;
};

export const APP_STORE_SNAPSHOT_DATE = "2026-12-05";

export const appStore = {
  "6760845363": {
    id: "6760845363",
    trackName: "Recordy: Voice Recorder & Memo",
    version: "1.10.4",
    currentVersionReleaseDate: "2026-11-23T22:32:16Z",
    releaseDate: "2026-04-19T07:00:00Z",
    primaryGenreName: "Education",
    genres: ["Education", "Productivity"],
    minimumOsVersion: "17.0",
    iPad: true,
    appleWatch: true,
    contentAdvisoryRating: "4+",
    price: 0.0,
    sellerUrl: "https://recordy.heywrist.com",
    screenshotCount: 5,
    description: "Recordy is a premium voice recorder built for iPhone and Apple Watch. Capture meetings, lectures, interviews, voice notes, and ideas — then let intelligence do the rest.\n\nRECORD FROM ANYWHERE\n• One-tap recording from iPhone, Apple Watch, or AirPods\n• Voice-activated recording — auto-pauses on silence, resumes when you speak\n• Bookmark important moments while recording with a single tap\n• Live Activity on your Lock Screen and Dynamic Island shows elapsed time\n• Start recording from Control Center, widgets, complications, or Siri\n\nINSTANT TRANSCRIPTION\n• Speech-to-text powered by Apple Speech — on-device whenever your iPhone can\n• Full transcripts appear automatically after every recording\n• Copy, search, or share transcripts as TXT or PDF\n\nAI-POWERED SUMMARIES\n• Generate concise summaries, key points, and action items from any transcript\n• Check off action items right inside the app\n• Perfect for meetings, lectures, and brainstorming sessions\n\nORGANIZE YOUR WAY\n• Create folders to keep recordings tidy\n• Star important recordings so they're always easy to find\n• Tag recordings with custom labels\n• Search across titles, transcripts, and tags instantly\n• Lock sensitive recordings for extra privacy\n\nSHARE & EXPORT\n• Share audio files, text transcripts, or PDF transcripts\n• Export in M4A (original) or WAV format\n\nSYNCED EVERYWHERE\n• iCloud sync keeps your recordings and metadata on all your devices\n• Record on Apple Watch and it transfers to your iPhone automatically\n• Home screen widgets and watch complications for instant access\n\nTHOUGHTFULLY DESIGNED\n• Beautiful, minimal interface that stays out of your way\n• Animated waveform visualizations while recording\n• Variable-speed playback (0.5× to 2×) with skip controls\n• Configurable audio quality (Standard, High, Maximum)\n• Auto-delete old recordings after 7, 30, or 90 days (starred recordings are protected)\n\nPrivacy first: transcription uses Apple's Speech framework — on your iPhone when available, otherwise through Apple's speech service. Your audio files stay on your device and in your personal iCloud; we never upload them to our servers. When you choose to generate an AI summary, only the transcript text is sent to our service.\n\nTerms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\nPrivacy Policy: https://recordy.heywrist.com/privacy",
  },
  "6761487038": {
    id: "6761487038",
    trackName: "Sona: AI Chat Bot Assistant",
    version: "1.11.6",
    currentVersionReleaseDate: "2026-11-23T22:30:16Z",
    releaseDate: "2026-06-09T07:00:00Z",
    primaryGenreName: "Productivity",
    genres: ["Productivity", "Utilities"],
    minimumOsVersion: "17.0",
    iPad: true,
    appleWatch: true,
    contentAdvisoryRating: "4+",
    price: 0.0,
    sellerUrl: null,
    screenshotCount: 5,
    description: "Ask anything, out loud, and get a clear answer in seconds — right on your Apple Watch, or on your iPhone.\n\nSona is an AI assistant with a team of experts: a chef, a coder, a fitness coach, a tutor, a translator and more. It searches the web when that helps, and shows you the sources.\n\nWHAT YOU CAN DO\n• Talk hands-free: ask by voice and hear the answer in a natural voice\n• Get fresh answers from the web, with links to the sources\n• Pick an expert: Sona, DevBot, FitCoach, ChefAI, Muse, Lingua, Tutor, Calm — or create your own character\n• Snap a photo and ask about it\n• Pick up your Watch chats on your iPhone\n• Use it in 13 languages\n\nFREE\n20 messages a day, all eight experts, voice, web search and the standard themes. No account, no sign-up.\n\nSONA PRO\nUnlimited messages, unlimited photo questions and premium themes. Available as a monthly or yearly subscription, or a one-time lifetime purchase.\n\nTerms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\nPrivacy Policy: https://chatty.heywrist.com/privacy",
  },
  "6761487065": {
    id: "6761487065",
    trackName: "Dexter: Voice Notes on Watch",
    version: "1.11.3",
    currentVersionReleaseDate: "2026-11-23T23:33:35Z",
    releaseDate: "2026-04-09T07:00:00Z",
    primaryGenreName: "Productivity",
    genres: ["Productivity", "Utilities"],
    minimumOsVersion: "17.0",
    iPad: true,
    appleWatch: true,
    contentAdvisoryRating: "4+",
    price: 0.0,
    sellerUrl: null,
    screenshotCount: 6,
    description: "Capture a thought the moment you have it. Raise your wrist, record a voice note on Apple Watch, and find it waiting on your iPhone.\n\nOn iPhone, your words appear as you speak with a live transcript, and Dexter turns what you said into a to-do list.\n\nCAPTURE FROM YOUR WRIST\n• Record voice notes on Apple Watch. They arrive on your iPhone with the audio, ready to play.\n• Dictate or scribble a quick note or task on the Watch in a couple of taps.\n• No phone in reach? Watch captures wait and sync when your iPhone is back in range.\n\nRECORD WITH A LIVE TRANSCRIPT\n• Record on iPhone and read the transcript as you talk. Pause, resume, and fix any word before you save.\n• Every recording stays with its note, so you can replay what was said.\n• Speech recognition follows your Apple device settings.\n\nTURN TALK INTO ACTION\n• AI Creations turn a note into a to-do list, a summary, meeting notes or an email draft.\n• Add the to-dos to your task list in one tap. Each task links back to the note it came from.\n• Tasks with priorities, due dates and reminders. Complete or snooze them from your wrist.\n\nYOUR DAY AT A GLANCE\n• The Watch shows your top tasks, anything overdue and your latest notes.\n• A Daily Digest notification each morning.\n\nEVERYTHING IN ONE PLACE\n• Folders, tags, pins, categories and a calendar of what you captured.\n• An Inbox for new captures, sorted into categories in one tap.\n• Search across your notes and transcripts. Ask AI Chat about anything you saved.\n• Notes sync between your iPhone and Apple Watch. No sign-up to start; add an email to use your notes on another device.\n\nDEXTER NOTES PRO\nFree: unlimited notes, tasks, recordings and transcripts, the Apple Watch app, and 100 AI actions every 24 hours.\nPro: unlimited AI Chat and AI Creations, AI transcript clean-up, and AI inbox organizing with tag suggestions.\nMonthly and Annual subscriptions start with a 7-day free trial for new subscribers. Lifetime is a one-time purchase that includes Family Sharing.\nSubscriptions renew automatically until cancelled. Cancel any time in your Apple Account settings at least 24 hours before the renewal date.\n\nPRIVACY\n• Cloud AI is off until you turn it on.\n• Notes and tasks are stored on Dexter's servers so they can sync. See the Privacy Policy for details.\n\nTerms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\nPrivacy Policy: https://notes.heywrist.com/privacy",
  },
  "6776298443": {
    id: "6776298443",
    trackName: "Tickd: Daily Planner & To-Do",
    version: "1.9.3",
    currentVersionReleaseDate: "2026-11-23T22:35:47Z",
    releaseDate: "2026-06-10T07:00:00Z",
    primaryGenreName: "Productivity",
    genres: ["Productivity", "Utilities"],
    minimumOsVersion: "17.0",
    iPad: true,
    appleWatch: true,
    contentAdvisoryRating: "4+",
    price: 0.0,
    sellerUrl: null,
    screenshotCount: 6,
    description: "Plan your whole day in one calm view. Tell Tickd what you need to do — type it or say it — and it lands on your timeline, reminds you when it's time, and lets you tick it off when it's done.\n\nPLAN IT IN A SENTENCE\nAsk Tickd to \"plan my afternoon: 2 hours of focus time and a short walk\" and the tasks appear on your day in seconds. Up to 10 AI plans a day are free.\n\nYOUR WHOLE DAY ON ONE TIMELINE\n• Every task in time order, from Rise and Shine to Wind Down.\n• Long-press and drag a task to move it to a new time.\n• A reminder when each task starts — mark it done or snooze it right from the notification.\n\nMOMENTUM, NOT PRESSURE\n• Tick tasks off and watch your day fill in.\n• Gentle streaks and badges celebrate real progress, with no guilt and no nagging.\n\nCAPTURE NOW, SCHEDULE LATER\n• Park loose ideas in Later, then give them a time when you're ready.\n\nON YOUR WRIST\n• The Apple Watch app shows your day, lets you tick tasks off and add new ones, and you can ask Tickd from your wrist.\n\nPRIVATE BY DESIGN\n• No sign-up. Your days sync across your devices automatically, over an encrypted connection.\n• Delete your account and everything on our servers from Settings, any time.\n\nTICKD FREE & TICKD PRO\nTickd is free to use — your timeline, reminders, momentum streaks, the Later inbox, daily anchors, the Apple Watch app and up to 10 AI plans a day. Tickd Pro adds unlimited AI planning and shows your calendar's events on your timeline. It is available as a monthly or annual auto-renewable subscription (each with a 7-day free trial for new subscribers) or as a one-time Lifetime purchase. Prices are shown in the app.\nPayment is charged to your Apple Account at purchase confirmation. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the period; manage or cancel anytime in your Apple Account settings.\nTerms of Use (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\nPrivacy Policy: https://heywrist.com/tickd/privacy",
  },
  "6760764570": {
    id: "6760764570",
    trackName: "Streaky - Streak Tracker",
    version: "1.7.4",
    currentVersionReleaseDate: "2026-11-24T05:09:05Z",
    releaseDate: "2026-05-15T07:00:00Z",
    primaryGenreName: "Health & Fitness",
    genres: ["Health & Fitness", "Productivity"],
    minimumOsVersion: "17.0",
    iPad: true,
    appleWatch: true,
    contentAdvisoryRating: "4+",
    price: 0.0,
    sellerUrl: "https://streaky.heywrist.com/privacy",
    screenshotCount: 8,
    description: "Build habits that stick, one day at a time. Tap once to win the day and watch your streak grow.\nApple Health can check off steps, workouts, sleep and mindful minutes for you, automatically.\nOn iPhone, iPad and Apple Watch, with Home Screen widgets. No account needed.\n\nWIN THE DAY\n• Tap a habit to mark it done. Every day you show up adds to your streak.\n• Ten milestone celebrations, from 3 days to a full year.\n• Build good habits, break bad ones, or time a session with the built-in timer and its Live Activity.\n• Flexible schedules: every day, chosen weekdays, or a few times a week or month.\n\nAPPLE HEALTH DOES THE LOGGING\n• Link a habit to steps, exercise minutes, your Move or Stand ring, sleep, mindful minutes, water, workouts and more.\n• Streaky marks the day done as soon as your Apple Health data reaches your target.\n• Read-only: Streaky never writes to Apple Health, and your Health readings stay on your iPhone.\n\nON YOUR WRIST AND HOME SCREEN\n• Apple Watch app: see today's habits and mark one done with a tap.\n• Watch face complications, plus Home Screen and Lock Screen widgets.\n• Siri and Shortcuts: \"Complete Drink Water in Streaky.\"\n\nWHEN LIFE GETS IN THE WAY\n• Streak freezes let a habit skip a day without losing its streak.\n• Vacation Mode pauses your streaks while you're away.\n• Break It Down suggests smaller steps when a habit keeps beating you.\n\nSEE YOUR PROGRESS\n• Journey: your Flame's age, the milestones you've earned, your streak story and an activity calendar.\n• Flame Report: weekly charts, a 90-day heatmap and habit rankings.\n• A weekly recap, and 30+ ready-made habit templates to get you started.\n\nSIMPLE AND PRIVATE\n• No account and no ads. Your habits sync through your own iCloud.\n• Free for up to 5 habits. Streaky Premium unlocks unlimited habits.\n\nTerms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\nPrivacy Policy: https://streaky.heywrist.com/privacy",
  },
  "6761487157": {
    id: "6761487157",
    trackName: "Billsoon: Subscription Manager",
    version: "1.0.8",
    currentVersionReleaseDate: "2026-11-24T05:08:52Z",
    releaseDate: "2026-10-01T07:00:00Z",
    primaryGenreName: "Finance",
    genres: ["Finance", "Utilities"],
    minimumOsVersion: "17.0",
    iPad: false,
    appleWatch: true,
    contentAdvisoryRating: "4+",
    price: 0.0,
    sellerUrl: null,
    screenshotCount: 7,
    description: "Know what's due before you pay. Billsoon keeps your subscriptions and bills in one list, reminds you before every charge, and warns you the day before a trial turns paid.\n\nNo bank link. No account. Your list stays on your devices.\n\nKNOW BEFORE IT CHARGES\n• A reminder 1, 3 or 7 days before each charge, set per subscription\n• A second reminder the day before a free trial becomes a paid subscription\n• What this month commits you to, and what the next seven days will take\n• Your next charge on the Lock Screen, the Home Screen and in StandBy (Billsoon Pro)\n\nADDING TAKES SECONDS\n• A built-in catalogue of nearly 300 services fills in the category, the colour and a typical price\n• Or type your own: a name, a price, a date\n• Weekly, monthly, quarterly, yearly, or every N days\n• A free-trial switch, so the trial's end date becomes the day money moves\n• Subscriptions in other currencies converted into yours, with a rate table that works offline (Billsoon Pro)\n\nEVERYWHERE YOU ALREADY LOOK\n• Lock Screen (Billsoon Pro): the next charge in a line, a countdown in a circle, and the week's total\n• Home Screen and StandBy (Billsoon Pro): small, medium and large, with a button that marks the next charge paid without opening the app\n• Apple Watch: this month's total, the next fourteen days, a trial glance, and a complication (Billsoon Pro)\n\nWHAT BILLSOON WILL NEVER DO\n• Ask to connect a bank or a card\n• Ask you to create an account\n• Cancel a subscription on your behalf, or charge you to do it\n• Show ads, or share anything with an advertising network\n\nFREE\n• Up to 5 active subscriptions\n• Reminders before every charge, and the day before a trial converts\n• The Apple Watch app: this month's total, the next fourteen days and a trial glance\n• The timeline and this month's total\n\nBILLSOON PRO (in-app purchase)\n• Unlimited subscriptions\n• Every widget: Lock Screen, Home Screen and StandBy\n• Apple Watch complications\n• Currency conversion, with live exchange rates\n• Insights: spending by category, price history, and what you have stopped using\n• A Live Activity counting down the last day of a free trial\n• iCloud sync between your devices\n• CSV export and import\n\n— Billsoon Pro Monthly: billed every month\n— Billsoon Pro Annual: billed yearly, with a 14-day free trial\n— Billsoon Pro Lifetime: one payment, no renewal\n\nSubscriptions auto-renew unless cancelled at least 24 hours before the end of the current period. Manage or cancel any time in Settings > Apple Account > Subscriptions. The lifetime option is a one-time purchase and does not renew.\n\nPrivacy Policy: https://heywrist.com/billsoon/privacy\nTerms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  },
  "6761487095": {
    id: "6761487095",
    trackName: "Quitwave: Quit Smoking",
    version: "1.0.4",
    currentVersionReleaseDate: "2026-11-23T23:30:13Z",
    releaseDate: "2026-10-21T07:00:00Z",
    primaryGenreName: "Lifestyle",
    genres: ["Lifestyle", "Health & Fitness"],
    minimumOsVersion: "17.0",
    iPad: false,
    appleWatch: true,
    contentAdvisoryRating: "12+",
    price: 0.0,
    sellerUrl: null,
    screenshotCount: 7,
    description: "Quit smoking, vaping or nicotine pouches one craving at a time. When an urge hits, a guided three-minute breathing rescue on your iPhone or Apple Watch gets you through it, free and unlimited. Quitwave counts your nicotine-free days, the money you have saved and every craving you beat.\n\nTHE RESCUE IS ON YOUR WRIST\nThe craving rescue runs on the Watch: raise your wrist, tap once, and a three-minute breathing session begins, paced by haptics you can feel through a sleeve. The phone can stay in your pocket. It works with no signal and no phone nearby. Rescues are unlimited and free, and they always will be.\n\nWHAT YOU SEE\n• One ring: days nicotine-free, money saved, units not taken, and every craving you rode out\n• Today's craving weather — how many urges, how long, and how that compares with last week\n• A milestone ladder from twenty minutes to a year, with a plain, neutral note at each step\n• \"I slipped\" is one honest tap. It restarts the day count and changes nothing else: your money saved and your cravings beaten stay exactly as they are\n\nPATTERNS\n• An hour-of-day heatmap of every urge you have logged\n• Your triggers, ranked — stress, after food, drinks, boredom, being around people, plain habit\n• Average intensity before and after a rescue, and this week against last\n• A short weekly read in plain language, written on your device from your own log\n\nON EVERY SURFACE\nLock Screen and Home Screen widgets, StandBy, a Control Centre button that starts a rescue in one press, a Live Activity that shows the breathing phase while a session runs, and a watch face complication that is one tap from the thing it exists for.\n\nTWELVE LANGUAGES\nEnglish, German, Spanish, French, Italian, Portuguese (Brazil), Japanese, Korean, Simplified Chinese, Russian, Arabic and Hindi.\n\nPRIVATE BY DEFAULT\nThere is no account and no sign-in. Your craving log, your quit details and your settings stay in the app's own storage on your devices. No ads. No cross-app tracking. \"Delete all my data\" in Settings removes everything, because there is nowhere else for it to be.\n\nQuitwave is not a medical app. It offers general information and a breathing exercise, not treatment, diagnosis or medical advice.\n\nFREE FOREVER\nThe day counter, money saved, units not taken, the Lock Screen widget, the Watch app with unlimited rescues, seven days of history and the milestone ladder.\n\nQUITWAVE PRO\nThe Patterns tab (hour-of-day heatmap, triggers, weekly read), your full history rather than seven days, every widget style plus StandBy and the Live Activity, custom breathing patterns, and CSV export.\n\n— Quitwave Pro Monthly: $7.99 per month\n— Quitwave Pro Annual: $39.99 per year, with a 14-day free trial\n— Quitwave Pro Lifetime: $79.99, one time\n\nSubscriptions auto-renew unless cancelled at least 24 hours before the end of the current period. Manage or cancel any time in iOS Settings → Apple Account → Subscriptions.\n\nPrivacy Policy: https://heywrist.com/quitwave/privacy\nTerms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  },
  "6760845441": {
    id: "6760845441",
    trackName: "Half Awake: Dream Journal",
    version: "1.0.3",
    currentVersionReleaseDate: "2026-11-23T23:27:55Z",
    releaseDate: "2026-10-21T07:00:00Z",
    primaryGenreName: "Health & Fitness",
    genres: ["Health & Fitness", "Lifestyle"],
    minimumOsVersion: "17.0",
    iPad: false,
    appleWatch: true,
    contentAdvisoryRating: "4+",
    price: 0.0,
    sellerUrl: null,
    screenshotCount: 7,
    description: "Remember your dreams without writing a word. Half Awake listens on your iPhone or Apple Watch and keeps your dream journal for you.\n\nSay what you remember out loud, eyes still closed. Your voice is turned into text on the device itself, given a title, a short summary and a handful of tags, and filed under last night.\n\nPRIVATE BY DESIGN\nRecordings, transcripts and tags live in this app's own container on your device. There is no account, no sign-in, and no server of ours holding your dreams — we do not have one. Speech becomes text using the device's own transcription; when a language has no on-device model, the app says so and asks you to type instead of sending your voice anywhere.\n\nCATCH IT FROM YOUR WRIST\nThe Watch app asks one question at your wake window — \"Remember anything?\" — and one tap starts recording. A complication puts it on your watch face. What you say is handed to your phone and written up there. If you would rather not speak, dictate or scribble it on the Watch instead.\n\nYOUR JOURNAL\n• Night by night, with the moon phase of each entry\n• A month grid that shows the nights you caught and the ones you did not\n• A streak for mornings in a row\n• Edit anything: the words, the title, the tags, the mood, \"this was lucid\"\n\nWHAT KEEPS COMING BACK (PRO)\nCounts, not readings. Which images repeat and how often, how the weeks felt, how often you knew you were dreaming, and the hour your recall is sharpest. A thirty-night recap written on your phone from your own entries. Half Awake never tells you what a dream means.\n\nLUCID TOOLKIT (PRO)\nReality checks at hours you cannot predict, a single wake-back-to-bed reminder, and your own recurring images shown back to you as cues. All local notifications; none of it is an alarm clock.\n\nTWELVE LANGUAGES\nEnglish, German, Spanish, French, Italian, Portuguese, Japanese, Korean, Simplified Chinese, Russian, Arabic and Hindi, including right-to-left layout.\n\nFREE\nUnlimited dreams. Unlimited voice capture and on-device transcription. Watch capture. Titles, summaries and tags for the last 30 days. The streak. The small widget.\n\nHALF AWAKE PRO\nPatterns and recurring-image links. The lucid toolkit. Full-text search across every night. Audio playback and keep-audio. Face ID lock. iCloud sync, off by default. Export as Markdown or JSON. All widgets.\n\nHalf Awake is a journal, for reflection rather than treatment. It gives no medical, psychological or therapeutic advice. If your sleep worries you, please speak to a doctor.\n\n— Half Awake Pro Monthly: $4.99/month, no free trial\n— Half Awake Pro Yearly: $29.99/year with a 14-day free trial\n— Half Awake Pro Lifetime: $59.99 one-time\n\nSubscriptions auto-renew unless cancelled at least 24 hours before the end of the current period. Manage or cancel any time in iOS Settings → Apple Account → Subscriptions.\n\nPrivacy Policy: https://heywrist.com/halfawake/privacy\nTerms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  },
  "6760819320": {
    id: "6760819320",
    trackName: "Quench: Water & Drink Tracker",
    version: "1.0.6",
    currentVersionReleaseDate: "2026-12-04T09:31:05Z",
    releaseDate: "2026-11-17T08:00:00Z",
    primaryGenreName: "Health & Fitness",
    genres: ["Health & Fitness", "Lifestyle"],
    minimumOsVersion: "18.0",
    iPad: false,
    appleWatch: true,
    contentAdvisoryRating: "12+",
    price: 0.0,
    sellerUrl: "https://heywrist.com/watery",
    screenshotCount: 7,
    description: "Start with a glass, not a form. Quench lets you log your first drink in one tap, then track your day on iPhone, Apple Watch and the lock screen. Watch a glass or body silhouette fill toward your daily goal.\n\nTHE CORE LOOP\n• Tap the glass to log water. Undo a tap or edit any drink in your history.\n• Share a card of your progress and celebrate reaching your goal.\n• Start with a simple goal, then personalise it from your weight, activity and climate when you choose. Apple Health can supply weight, steps and workouts with your permission; Pro can adjust your goal on hot days.\n\nAPPLE WATCH, FIRST CLASS\n• Native watchOS app — your three favourite cups + a \"More\" button on the wrist.\n• Complications (watchOS 26+) — see today's progress at a glance.\n• Syncs directly with your iPhone over WatchConnectivity.\n\nWIDGETS + LIVE ACTIVITIES\n• Home Screen and Lock Screen widgets — small, medium, large.\n• Live Activities ride the Dynamic Island until you hit your goal.\n• Control Center controls: log a glass of water in one tap, or see today's progress and open Quench.\n\nHEALTHKIT, BOTH WAYS\n• Reads your weight to suggest your starting goal, and biological sex only to pick the body silhouette.\n• Reads steps and workouts only when \"Auto from Health\" is on.\n• Once you allow it, writes water for drinks you log in the app or on Apple Watch, at their hydration-adjusted amount (alcohol is skipped), plus caffeine unless you turn off \"Sync caffeine\".\n\nWEATHER-AWARE HYDRATION (Pro)\n• WeatherKit looks up today's high and bumps your goal on hot days.\n• Smart reminders fire sooner when you're behind pace, gentler when ahead.\n\nBODY SILHOUETTE MASCOTS (Pro)\n• Male / female silhouettes free.\n• 14 mascots: turtle, frog, dove, elephant and more.\n• Your mascot also shows on Apple Watch.\n• Put your mascot on your Home Screen as the app icon.\n\nINSIGHTS THAT MEAN SOMETHING\n• Free: weekly average, goal-met days, all-time totals and how each drink counts.\n• Pro: 30 / 90 / 365-day trends, drink-mix breakdown, and a time-of-day heatmap.\n• Streak counter with an automatic streak freeze that saves one missed day: one every 30 days free, one a week with Pro.\n• Hydration challenges — hit your goal 7 days in a row, go 3 days caffeine-free, or take a Dry Week. Design your own with Pro.\n\nEXPORT YOUR DATA (Pro)\n• CSV export for spreadsheets.\n• Doctor-friendly PDF report with summary card + day-by-day table.\n• Generated entirely on-device. Nothing is uploaded.\n\nPRIVATE BY DESIGN\n• Your drink history, cups and challenges stay on this device; Apple Watch syncs with your iPhone directly. No account to create.\n• Your weight, sex and goal stay on your devices and are never sent to us.\n• No ads. Analytics count the drinks you log, never what they are or how much. We never sell your data.\n\nFREE OR PRO\n• Free: daily logging, Undo, drink editing, progress sharing, reminders, widgets, Live Activities, Apple Watch, Apple Health, the glass and body silhouettes, basic insights and the three built-in challenges.\n• Pro: 14 mascots and their app icons, 5 color themes, weather-aware goal, smart reminders, advanced insights, CSV/PDF export, custom challenges and a streak freeze every week.\n\nDrink water from your wrist. Quench is the tracker that fits the way you actually live.\n\nTerms of Use (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\nPrivacy Policy: https://heywrist.com/watery/privacy",
  },
  "6761487067": {
    id: "6761487067",
    trackName: "Screenaway: Screen Time",
    version: "1.1",
    currentVersionReleaseDate: "2026-11-27T08:06:24Z",
    releaseDate: "2026-11-27T08:00:00Z",
    primaryGenreName: "Productivity",
    genres: ["Productivity", "Health & Fitness"],
    minimumOsVersion: "18.0",
    iPad: true,
    appleWatch: true,
    contentAdvisoryRating: "4+",
    price: 0.0,
    sellerUrl: "https://heywrist.com/screenaway",
    screenshotCount: 5,
    description: "A minute for the book you meant to read. A quiet stretch for work. Screenaway helps you choose what deserves your attention and see where your time actually went.\n\nStart with one intention. Choose a countdown, Pomodoro session or stopwatch. Pause when life interrupts you. When you finish, you can leave a private field note and see how your focus week adds up by day or intention. No Screen Time permission is needed for the timer or field notes.\n\nWith Screen Time access, Today shows time in apps, pickups and notifications. Switch between the three rankings to see what takes time and what draws you back. The free weekly report distinguishes missing days from zero use. Shield lets you choose your own apps and sites, set a quick block, and keep one recurring schedule and one app group.\n\nScreenaway Pro adds the 28-day heatmap, notification and category reports, additional Shield schedules and app groups. Choose a monthly or annual subscription or a one-time lifetime unlock. Eligible annual subscribers can try Pro for seven days. The price and billing terms for your storefront are shown before purchase. Subscriptions renew automatically unless cancelled; manage them in your Apple Account. Your focus timer, field notes and weekly report stay free.\n\nTerms of Use: https://screenaway.heywrist.com/terms\nPrivacy Policy: https://screenaway.heywrist.com/privacy",
  },
  "6830153426": {
    id: "6830153426",
    trackName: "QuillSign: eSign & PDF Signer",
    version: "1.0.1",
    currentVersionReleaseDate: "2026-11-29T07:03:19Z",
    releaseDate: "2026-11-25T08:00:00Z",
    primaryGenreName: "Business",
    genres: ["Business", "Productivity"],
    minimumOsVersion: "17.0",
    iPad: false,
    appleWatch: false,
    contentAdvisoryRating: "4+",
    price: 0.0,
    sellerUrl: "https://heywrist.com/quillsign",
    screenshotCount: 7,
    description: "Sign the lease, the permission slip or the NDA right where it arrived. QuillSign adds \"Sign with QuillSign\" to the Share button in Mail, Files, Safari and Photos, so you can fill in a PDF, drop your saved signature and send it back without switching apps. No account, and your documents never leave your device.\n\nHOW IT WORKS\n• Open a PDF, import a photo, or scan paper with the camera's document scanner\n• Type straight into the form's own fields, one at a time, above the keyboard\n• Drop your saved signature, initials and today's date; QuillSign goes to the signature line, even on a PDF with no fields\n• Tap Finish: QuillSign exports a flattened PDF, with the fields and signature drawn into the page, no longer editable form fields\n• Share it, preview it with Quick Look, or send it straight back to the app you signed it from\n\nMADE FOR SIGNING ON THE GO\n• Sign with QuillSign in the share sheet of Mail, Files, Safari and Photos (Pro)\n• \"Sign PDF\" and \"Scan & Sign\" actions in Shortcuts\n• A Scan & Sign control for Control Center, the Lock Screen and the Action button\n• A Home Screen widget with your recent documents\n• A signature pad that feels like a fountain pen on a desk blotter\n• Works offline. No account, no document uploads, no ads.\n\nFREE, FOR GOOD\nUnlimited filling and signing, including typing and ticking anywhere on a page, a saved signature and initials, scanning, and one flattened export every calendar month, with no watermark. Sharing a document you already exported that month is always free. Nothing on this list will move behind the paywall.\n\nQUILLSIGN PRO\nUnlimited exports, signing from Mail, Files, Safari and Photos without opening the app, the Sign PDF Shortcuts action, strikes and dated stamps, reusable templates such as your address block, and library search. Need only a few exports? A 5-export pack is a one-time purchase.\n\nQuillSign does not verify identities and makes no claim about whether an electronic signature is accepted where you use it.\n\nPRICES\n• QuillSign Pro Monthly: $4.99 per month\n• QuillSign Pro Annual: $19.99 per year, with a 7-day free trial (we remind you 2 days before it ends)\n• QuillSign Pro Lifetime: $29.99 once, shared with Family Sharing\n• 5 document exports: $2.99 once (consumable, used on the device where it was bought, cannot be restored)\n\nSubscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel any time in Settings › Apple Account › Subscriptions. Prices are in US dollars; the App Store shows your local price.\n\nPrivacy Policy: https://heywrist.com/quillsign/privacy\nTerms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  },
  "6811137664": {
    id: "6811137664",
    trackName: "Pocketd: Private AI Assistant",
    version: "1.1.4",
    currentVersionReleaseDate: "2026-11-26T16:50:54Z",
    releaseDate: "2026-09-16T07:00:00Z",
    primaryGenreName: "Productivity",
    genres: ["Productivity", "Utilities"],
    minimumOsVersion: "17.0",
    iPad: false,
    appleWatch: false,
    contentAdvisoryRating: "17+",
    price: 0.0,
    sellerUrl: "https://github.com/dheerajjha/pocketd",
    screenshotCount: 7,
    description: "Know your day at a glance. Pocketd reads your calendar, reminders and Health on your iPhone and tells you what's next, what's due and how you slept, in plain words. Ask about your day, or tell it to add a reminder, and it does. With a local model, your questions are processed on your iPhone. On eligible devices, you can choose Apple Private Cloud Compute instead. No account, no subscription.\n\nONE SCREEN FOR YOUR DAY\n• Today opens with a short brief and four tiles: Up next, Due, Sleep and Activity\n• Tap a tile for the whole story: your day's events, your reminders with tick-off and Undo, last night's sleep and today's activity against your usual, and the last 7 days\n• Those pages are read straight from Calendar, Reminders and Health, so the numbers are exact, not guessed by a model\n\nASK ABOUT YOUR DAY\n• \"What's on tomorrow?\" \"How did I sleep this week?\" \"Remind me to call the plumber at 5.\"\n• It adds reminders and events and ticks reminders off. Anything it adds shows as a card you can undo, and it never deletes anything you made\n• Type or speak. Speech is recognized on the device\n• Ask from Siri, Shortcuts or Control Center. Pocketd opens straight to the answer\n\nBRIEFED EVERY MORNING\n• The morning brief tells you when it's ready and opens Today\n• The overdue nudge tells you when something slipped\n• Widgets put your next thing on the Home Screen and the Lock Screen\n\nCHOOSE WHERE AI RUNS\n• Built into iPhone: on a compatible iPhone with iOS 26 or later and Apple Intelligence enabled, use Apple’s available on-device model without a separate Pocketd model download\n• Private download: download a compatible open model once, then run it on your iPhone\n• Both local options can answer offline after setup\n• Optional Apple Private Cloud Compute: on a supported iPhone with iOS 27 or later, select it during setup or under You → Brain. It needs an internet connection and is subject to Apple’s service availability and allowance\n\nPRIVATE, THE BORING KIND\n• No account and no sign-in\n• Pocketd reads only the data sources you choose to connect. When you select Apple Private Cloud Compute, iOS can send Apple your prompt, relevant conversation and connected calendar, reminder or health context to generate a reply, brief or routine. Select a local model to process future requests on the phone\n• A request from another device can never reach your calendar, reminders or Health data\n• Optional usage counts contain no chat text, calendar entries, reminders or health values. Turn them off in You → Privacy. Model downloads and purchases use their respective online services\n\nPOCKETD PRO\nEverything above is free. Pocketd Pro is a one-time purchase, not a subscription, and adds:\n• Use from your laptop: chat with the model on your phone from a browser on the same Wi-Fi, or from your developer tools through a local API\n• More routines: Evening wrap-up, Weekly review and your own\n• More brains: other open models, and search for more\nIf you installed Pocketd before version 1.1.0, Pro is already yours.\n\nRequires iOS 17 or later. Model choices depend on the device, OS, language, available memory and relevant system settings. Downloading a model requires internet; once ready, local models can answer without a connection.\n\nPrivacy Policy: https://dheerajjha.github.io/pocketd/",
  },
} as const satisfies Record<string, AppStoreRecord>;

export type AppStoreId = keyof typeof appStore;
