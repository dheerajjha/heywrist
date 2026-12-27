// The live Hey Wrist apps: what the homepage lists and what each landing page
// says.
//
// Names, platforms, genres and screenshots come from the App Store snapshot in
// appStore.ts. The copy is written from each listing's description and
// describes the live version only. Every data-handling line under `privacy`
// comes from the app's privacy policy or its store description; never add a
// broader claim ("no analytics", "never leaves your device") unless that exact
// claim is on the app's privacy page. No prices: they differ by storefront.
import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AudioLines,
  BellRing,
  BookOpen,
  CalendarClock,
  CalendarDays,
  Camera,
  ChartColumn,
  CircleCheck,
  Cloud,
  Code,
  Cpu,
  FileCheck,
  FileText,
  Flame,
  Folder,
  GlassWater,
  Globe,
  Heart,
  HeartPulse,
  Hourglass,
  Inbox,
  Languages,
  LayoutGrid,
  LifeBuoy,
  ListChecks,
  MessageCircle,
  Mic,
  Moon,
  NotebookPen,
  PenLine,
  Repeat,
  Route,
  ScanLine,
  Share,
  Shield,
  Smartphone,
  Sparkles,
  SquarePen,
  Sunrise,
  Timer,
  Users,
  Watch,
  Wind,
  Zap,
} from "lucide-react";
import { appStore, type AppStoreId, type AppStoreRecord } from "./appStore";
import { screenshots } from "./screenshots";
import { themes, type Theme } from "./themes";
import { appStoreUrl } from "./site";

export type Platform = "iPhone" | "iPad" | "Apple Watch";

export type Feature = { icon: LucideIcon; title: string; body: string };

export type Plans = {
  free: readonly string[];
  proName: string;
  pro: readonly string[];
  /** How Pro is sold. Never a price. */
  purchase?: string;
};

export type AppLinks = {
  /** Site paths start with "/"; anything else is an external URL. */
  privacy: string;
  support: string;
  terms?: string;
  source?: string;
};

type AppInput = {
  slug: string;
  appStoreId: AppStoreId;
  /** The short name used in navigation and the title template. */
  name: string;
  tagline: string;
  /** One line for the homepage card. */
  pitch: string;
  /** The meta description, about 155 characters. */
  description: string;
  intro: readonly string[];
  features: readonly Feature[];
  plans?: Plans;
  privacy: readonly string[];
  note?: string;
  links: AppLinks;
  theme: Theme;
};

export type LiveApp = AppInput & {
  store: AppStoreRecord;
  storeName: string;
  /** The store name split for the hero: brand, separator, descriptor. */
  nameParts: readonly [string, string, string];
  platforms: readonly Platform[];
  appStoreUrl: string;
  screenshots: readonly StaticImageData[];
};

function splitStoreName(storeName: string): [string, string, string] {
  for (const sep of [": ", " - "]) {
    const at = storeName.indexOf(sep);
    if (at > 0) return [storeName.slice(0, at), sep, storeName.slice(at + sep.length)];
  }
  return [storeName, "", ""];
}

function defineApp(input: AppInput): LiveApp {
  const store: AppStoreRecord = appStore[input.appStoreId];
  const platforms: Platform[] = ["iPhone"];
  if (store.iPad) platforms.push("iPad");
  if (store.appleWatch) platforms.push("Apple Watch");
  const shots = screenshots[input.slug];
  if (!shots || shots.length === 0) throw new Error(`No screenshots for ${input.slug}`);
  return {
    ...input,
    store,
    storeName: store.trackName,
    nameParts: splitStoreName(store.trackName),
    platforms,
    appStoreUrl: appStoreUrl(store.id),
    screenshots: shots,
  };
}

const ANY_PURCHASE = "A monthly or annual subscription, or a one-time lifetime purchase.";

// In the order the homepage shows them.
export const LIVE_APPS: readonly LiveApp[] = [
  defineApp({
    slug: "recordy",
    appStoreId: "6760845363",
    name: "Recordy",
    tagline: "Record everything, miss nothing.",
    pitch: "A voice recorder that transcribes every recording and can summarize it with AI.",
    description:
      "Record meetings, lectures, interviews and ideas on iPhone, iPad or Apple Watch. Recordy transcribes every recording and can summarize it with AI.",
    intro: [
      "Recordy is a voice recorder built for iPhone and Apple Watch. Capture meetings, lectures, interviews, voice notes and ideas, then read the transcript, ask for an AI summary, and search across titles, transcripts and tags.",
    ],
    features: [
      {
        icon: Mic,
        title: "Record from anywhere",
        body: "One tap on iPhone, Apple Watch or AirPods, or start from Control Center, widgets, complications or Siri. A Live Activity on the Lock Screen and in the Dynamic Island shows the elapsed time.",
      },
      {
        icon: AudioLines,
        title: "Hands-free, with bookmarks",
        body: "Voice-activated recording pauses on silence and resumes when you speak. Bookmark important moments with a single tap while you record.",
      },
      {
        icon: FileText,
        title: "A transcript after every recording",
        body: "Speech-to-text by Apple Speech, on the device whenever your iPhone can. Copy, search or share transcripts as TXT or PDF.",
      },
      {
        icon: Sparkles,
        title: "AI summaries",
        body: "Turn any transcript into a concise summary, key points and action items, then check the action items off inside the app.",
      },
      {
        icon: Folder,
        title: "Organize your way",
        body: "Folders, stars and custom tags, with search across titles, transcripts and tags. Lock sensitive recordings for extra privacy.",
      },
      {
        icon: Cloud,
        title: "Synced everywhere",
        body: "iCloud keeps your recordings on all your devices, and recordings made on Apple Watch transfer to your iPhone automatically. Export audio as M4A or WAV.",
      },
    ],
    privacy: [
      "Your recordings are stored on your device and, if iCloud sync is enabled, in your private iCloud.",
      "Transcription uses Apple's Speech framework: on your iPhone when it can, otherwise through Apple's speech service.",
      "Transcript text goes to our AI service, which keeps it, only when you ask for a summary. Recordy does not send audio to our servers.",
      "Mixpanel receives pseudonymous usage events, such as which features you use, but not your recordings or transcript text.",
    ],
    links: { privacy: "/recordy/privacy", terms: "/recordy/terms", support: "/recordy/support" },
    theme: themes.recordy,
  }),
  defineApp({
    slug: "chatty",
    appStoreId: "6761487038",
    name: "Sona",
    tagline: "Ask anything, out loud.",
    pitch: "Ask anything out loud and hear a clear answer, with web sources and a team of experts.",
    description:
      "An AI assistant for Apple Watch and iPhone: ask by voice, hear the answer, get fresh answers from the web with sources, or pick an expert. No account needed.",
    intro: [
      "Ask anything, out loud, and get a clear answer in seconds, right on your Apple Watch or on your iPhone.",
      "Sona is an AI assistant with a team of experts: a chef, a coder, a fitness coach, a tutor, a translator and more. It searches the web when that helps, and shows you the sources.",
    ],
    features: [
      { icon: Mic, title: "Talk hands-free", body: "Ask by voice and hear the answer in a natural voice." },
      {
        icon: Globe,
        title: "Fresh answers from the web",
        body: "Sona searches the web when that helps and links to the sources it used.",
      },
      {
        icon: Users,
        title: "Pick an expert",
        body: "Sona, DevBot, FitCoach, ChefAI, Muse, Lingua, Tutor and Calm, or create your own character.",
      },
      { icon: Camera, title: "Ask about a photo", body: "Snap a photo and ask about it." },
      {
        icon: Watch,
        title: "From wrist to phone",
        body: "Start a chat on Apple Watch and pick it up on your iPhone.",
      },
      { icon: Languages, title: "Your language", body: "Choose your language in Sona on iPhone and use it on your Watch too." },
    ],
    plans: {
      free: [
        "From 1.12, new users get 5 answered questions a day across iPhone and Apple Watch. Earlier users keep 20.",
        "One photo question a day and one free AI image",
        "All eight experts and your own characters",
        "Voice and web search",
        "The standard themes",
      ],
      proName: "Sona Pro",
      pro: ["Unlimited questions", "Unlimited photo questions and AI images", "Premium themes"],
      purchase: "Monthly or yearly on iPhone and Apple Watch. A one-time lifetime purchase is also available on iPhone.",
    },
    privacy: [
      "No account and no sign-up. Sona never asks for your name or email.",
      "Your messages go through our server, which keeps their text, to a cloud AI service that writes the replies.",
      "Sona uses Mixpanel for usage analytics, which include the text of what you ask but never Sona's replies, your persona memories or your photos.",
    ],
    links: { privacy: "/chatty/privacy", terms: "/chatty/terms", support: "/chatty/support" },
    theme: themes.sona,
  }),
  defineApp({
    slug: "notes",
    appStoreId: "6761487065",
    name: "Dexter",
    tagline: "Capture a thought the moment you have it.",
    pitch: "Record voice notes on your wrist, read a live transcript on iPhone, and turn what you said into to-dos.",
    description:
      "Capture a thought the moment you have it. Record voice notes on Apple Watch, read a live transcript on iPhone, and turn what you said into a to-do list.",
    intro: [
      "Capture a thought the moment you have it. Raise your wrist, record a voice note on Apple Watch, and find it waiting on your iPhone.",
      "On iPhone, your words appear as you speak with a live transcript, and Dexter turns what you said into a to-do list.",
    ],
    features: [
      {
        icon: Watch,
        title: "Capture from your wrist",
        body: "Record voice notes on Apple Watch and they arrive on your iPhone with the audio. Dictate or scribble a quick note or task; with no phone in reach, captures wait and sync when your iPhone is back in range.",
      },
      {
        icon: AudioLines,
        title: "A live transcript",
        body: "Record on iPhone and read the transcript as you talk. Pause, resume and fix any word before you save; every recording stays with its note.",
      },
      {
        icon: Sparkles,
        title: "Turn talk into action",
        body: "AI Creations turn a note into a to-do list, a summary, meeting notes or an email draft. Add the to-dos to your task list in one tap.",
      },
      {
        icon: ListChecks,
        title: "Tasks that link back",
        body: "Tasks with priorities, due dates and reminders. A to-do made from a note links back to it, and you can complete or snooze tasks from your wrist.",
      },
      {
        icon: Sunrise,
        title: "Your day at a glance",
        body: "The Watch shows your top tasks, anything overdue and your latest notes, and a Daily Digest notification arrives each morning.",
      },
      {
        icon: Inbox,
        title: "Everything in one place",
        body: "Folders, tags, pins, categories, an Inbox for new captures and a calendar of what you captured. Search notes and transcripts, or ask AI Chat about anything you saved.",
      },
    ],
    plans: {
      free: [
        "Unlimited notes, tasks, recordings and transcripts",
        "The Apple Watch app",
        "100 AI actions every 24 hours",
      ],
      proName: "Dexter Notes Pro",
      pro: [
        "Unlimited AI Chat and AI Creations",
        "AI transcript clean-up",
        "AI inbox organizing with tag suggestions",
      ],
      purchase: "Monthly and annual subscriptions, or a one-time lifetime purchase that includes Family Sharing.",
    },
    privacy: [
      "Cloud AI is off until you turn it on, and we keep what you send to it.",
      "No sign-up to start. Add an email to use your notes on another device.",
      "Notes and tasks are stored on Dexter's servers so they can sync.",
      "Mixpanel receives usage events and crash reports tied to a device ID, with no note or task content.",
    ],
    links: { privacy: "/notes/privacy", terms: "/notes/terms", support: "/notes/support" },
    theme: themes.dexter,
  }),
  defineApp({
    slug: "tickd",
    appStoreId: "6776298443",
    name: "Tickd",
    tagline: "Plan calmly. Move steadily.",
    pitch: "Type or say what you need to do, and it lands on one calm timeline for your day.",
    description:
      "Plan your whole day in one calm view. Type or say what you need to do, and Tickd puts it on your timeline, reminds you when it's time, and lets you tick it off.",
    intro: [
      "Plan your whole day in one calm view. Tell Tickd what you need to do, type it or say it, and it lands on your timeline, reminds you when it's time, and lets you tick it off when it's done.",
    ],
    features: [
      {
        icon: Sparkles,
        title: "Plan it in a sentence",
        body: "Ask Tickd to “plan my afternoon: 2 hours of focus time and a short walk” and the tasks appear on your day in seconds.",
      },
      {
        icon: CalendarClock,
        title: "Your whole day on one timeline",
        body: "Every task in time order, from Rise and Shine to Wind Down. Long-press and drag a task to move it to a new time.",
      },
      {
        icon: BellRing,
        title: "Reminders you can act on",
        body: "A reminder when each task starts. Mark it done or snooze it right from the notification.",
      },
      {
        icon: CircleCheck,
        title: "Momentum, not pressure",
        body: "Tick tasks off and watch your day fill in. Gentle streaks and badges celebrate real progress, with no guilt and no nagging.",
      },
      {
        icon: Inbox,
        title: "Capture now, schedule later",
        body: "Park loose ideas in Later, then give them a time when you're ready.",
      },
      {
        icon: Watch,
        title: "On your wrist",
        body: "The Apple Watch app shows your day, lets you tick tasks off and add new ones, and you can ask Tickd from your wrist.",
      },
    ],
    plans: {
      free: [
        "Your timeline and reminders",
        "Momentum streaks",
        "The Later inbox and daily anchors",
        "The Apple Watch app",
        "Up to 10 AI plans a day",
      ],
      proName: "Tickd Pro",
      pro: ["Unlimited AI planning", "Your calendar's events on your timeline"],
      purchase: ANY_PURCHASE,
    },
    privacy: [
      "No sign-up. Your tasks sync across your devices through Tickd's own server.",
      "When you use the AI planner, your request, today's tasks and your Later list are sent to a cloud AI service to build your schedule.",
      "Tickd uses Mixpanel for usage analytics and crash reports, and never sends it the text of your tasks or your AI planner conversations.",
    ],
    links: { privacy: "/tickd/privacy", terms: "/tickd/terms", support: "/tickd/support" },
    theme: themes.tickd,
  }),
  defineApp({
    slug: "streaky",
    appStoreId: "6760764570",
    name: "Streaky",
    tagline: "Build habits that stick.",
    pitch: "Tap once to win the day. Apple Health can check off steps, workouts and sleep for you.",
    description:
      "Build habits that stick, one day at a time. Tap once to win the day and watch your streak grow; Apple Health can check off steps, workouts and sleep for you.",
    intro: [
      "Build habits that stick, one day at a time. Tap once to win the day and watch your streak grow.",
      "Apple Health can check off steps, workouts, sleep and mindful minutes for you, automatically. On iPhone, iPad and Apple Watch, with Home Screen widgets.",
    ],
    features: [
      {
        icon: Flame,
        title: "Win the day",
        body: "Tap a habit to mark it done; every day you show up adds to your streak. Ten milestone celebrations, from 3 days to a full year.",
      },
      {
        icon: Repeat,
        title: "Habits that fit your week",
        body: "Build good habits, break bad ones, or time a session with the built-in timer and its Live Activity. Every day, chosen weekdays, or a few times a week or month.",
      },
      {
        icon: HeartPulse,
        title: "Apple Health does the logging",
        body: "Link a habit to steps, exercise minutes, your Move or Stand ring, sleep, mindful minutes, water, workouts and more. Streaky marks the day done when your data reaches your target.",
      },
      {
        icon: Watch,
        title: "On your wrist and Home Screen",
        body: "See today's habits on Apple Watch and mark one done with a tap. Watch face complications, Home Screen and Lock Screen widgets, and Siri and Shortcuts.",
      },
      {
        icon: LifeBuoy,
        title: "When life gets in the way",
        body: "Streak freezes let a habit skip a day, Vacation Mode pauses your streaks while you're away, and Break It Down suggests smaller steps when a habit keeps beating you.",
      },
      {
        icon: ChartColumn,
        title: "See your progress",
        body: "Your Journey, a Flame Report with weekly charts, a 90-day heatmap and habit rankings, a weekly recap, and 30+ ready-made habit templates.",
      },
    ],
    plans: {
      free: ["Up to 5 habits"],
      proName: "Streaky Premium",
      pro: ["Unlimited habits"],
    },
    privacy: [
      "No account and no ads. Your habits sync through your own iCloud.",
      "Apple Health access is read-only: Streaky does not write data to Apple Health.",
      "Mixpanel receives usage events tied to a device identifier, never your completion notes or Health readings.",
    ],
    links: { privacy: "/streaky/privacy", terms: "/streaky/terms", support: "/streaky/support" },
    theme: themes.streaky,
  }),
  defineApp({
    slug: "billsoon",
    appStoreId: "6761487157",
    name: "Billsoon",
    tagline: "Know what's due before you pay.",
    pitch: "Your subscriptions and bills in one list, with a reminder before every charge. No bank link.",
    description:
      "Know what's due before you pay. Billsoon keeps your subscriptions and bills in one list and reminds you before every charge. No bank link, no account.",
    intro: [
      "Know what's due before you pay. Billsoon keeps your subscriptions and bills in one list, reminds you before every charge, and warns you the day before a trial turns paid.",
      "No bank link. No account.",
    ],
    features: [
      {
        icon: BellRing,
        title: "Know before it charges",
        body: "A reminder 1, 3 or 7 days before each charge, set per subscription, and a second one the day before a free trial becomes a paid subscription.",
      },
      {
        icon: CalendarDays,
        title: "What's coming",
        body: "See what this month commits you to, and what the next seven days will take.",
      },
      {
        icon: LayoutGrid,
        title: "Adding takes seconds",
        body: "A built-in catalogue of nearly 300 services fills in the category, the color and a typical price, or type your own. Weekly, monthly, quarterly, yearly or every N days.",
      },
      {
        icon: Hourglass,
        title: "Free trials",
        body: "A free-trial switch makes the trial's end date the day money moves. With Billsoon Pro, a Live Activity counts down a trial's last day.",
      },
      {
        icon: Smartphone,
        title: "Widgets (Pro)",
        body: "Your next charge on the Lock Screen, plus Home Screen and StandBy widgets with a button that marks it paid without opening the app.",
      },
      {
        icon: Watch,
        title: "Apple Watch",
        body: "This month's total, the next fourteen days and a trial glance, plus a complication with Billsoon Pro.",
      },
    ],
    plans: {
      free: [
        "Up to 5 active subscriptions",
        "Reminders before every charge, and the day before a trial converts",
        "The Apple Watch app",
        "The timeline and this month's total",
      ],
      proName: "Billsoon Pro",
      pro: [
        "Unlimited subscriptions",
        "Every widget: Lock Screen, Home Screen and StandBy",
        "Apple Watch complications",
        "Currency conversion, with live exchange rates",
        "Insights: spending by category, price history and what you have stopped using",
        "A Live Activity counting down the last day of a free trial",
        "iCloud sync between your devices",
        "CSV export and import",
      ],
      purchase: ANY_PURCHASE,
    },
    privacy: [
      "No bank link and no account. Billsoon never connects to a bank and has no server of its own.",
      "It sends product-usage analytics and crash reports to Mixpanel, tied to a device identifier rather than to your name.",
      "It won't cancel a subscription on your behalf, and it shows no ads.",
    ],
    links: { privacy: "/billsoon/privacy", terms: "/billsoon/terms", support: "/billsoon/support" },
    theme: themes.billsoon,
  }),
  defineApp({
    slug: "quitwave",
    appStoreId: "6761487095",
    name: "Quitwave",
    tagline: "Cravings come in waves. Learn to ride them.",
    pitch: "Quit smoking, vaping or nicotine pouches with a three-minute breathing rescue on your wrist.",
    description:
      "Quit smoking, vaping or nicotine pouches one craving at a time. A guided three-minute breathing rescue on iPhone or Apple Watch gets you through each urge.",
    intro: [
      "Quit smoking, vaping or nicotine pouches one craving at a time. When an urge hits, a guided three-minute breathing rescue on your iPhone or Apple Watch gets you through it, free and unlimited.",
      "Quitwave counts your nicotine-free days, the money you have saved and every craving you beat.",
    ],
    features: [
      {
        icon: Wind,
        title: "The rescue is on your wrist",
        body: "Raise your wrist, tap once, and a three-minute breathing session begins, paced by haptics you can feel through a sleeve. It works with no signal and no phone nearby.",
      },
      {
        icon: Activity,
        title: "One ring",
        body: "Days nicotine-free, money saved, units not taken and every craving you rode out, plus today's craving weather compared with last week.",
      },
      {
        icon: Route,
        title: "A milestone ladder",
        body: "From twenty minutes to a year, with a plain, neutral note at each step.",
      },
      {
        icon: Heart,
        title: "“I slipped” is one honest tap",
        body: "It restarts the day count and changes nothing else: your money saved and your cravings beaten stay exactly as they are.",
      },
      {
        icon: ChartColumn,
        title: "Patterns (Pro)",
        body: "An hour-of-day heatmap of your urges, your triggers ranked, intensity before and after a rescue, and a short weekly read written on your device from your own log.",
      },
      {
        icon: Smartphone,
        title: "On every surface",
        body: "Lock Screen and Home Screen widgets, StandBy, a Control Center button that starts a rescue in one press, a Live Activity and a watch face complication; some need Quitwave Pro. In twelve languages.",
      },
    ],
    plans: {
      free: [
        "The day counter, money saved and units not taken",
        "The Watch app with unlimited rescues",
        "The Lock Screen widget",
        "Seven days of history",
        "The milestone ladder",
      ],
      proName: "Quitwave Pro",
      pro: [
        "The Patterns tab: hour-of-day heatmap, triggers and the weekly read",
        "Your full history rather than seven days",
        "Every widget style, plus StandBy and the Live Activity",
        "Custom breathing patterns",
        "CSV export",
      ],
      purchase: ANY_PURCHASE,
    },
    privacy: [
      "There is no account and no sign-in. Your craving log and your quit details stay in the app's own storage on your devices.",
      "Usage events and crash reports go to Mixpanel under an identifier for your device. They note things like when a rescue or slip happens and how long a rescue ran, never what you are quitting, your quit details, or a craving's intensity or trigger.",
      "No ads and no cross-app tracking.",
    ],
    note: "Quitwave is not a medical app. It offers general information and a breathing exercise, not treatment, diagnosis or medical advice.",
    links: { privacy: "/quitwave/privacy", terms: "/quitwave/terms", support: "/quitwave/support" },
    theme: themes.quitwave,
  }),
  defineApp({
    slug: "halfawake",
    appStoreId: "6760845441",
    name: "Half Awake",
    tagline: "Remember your dreams without writing a word.",
    pitch: "Speak your dream with your eyes still closed, and Half Awake writes it up on your device.",
    description:
      "Remember your dreams without writing a word. Speak on your iPhone or Apple Watch, and Half Awake turns your voice into text on the device and keeps your journal.",
    intro: [
      "Remember your dreams without writing a word. Half Awake listens on your iPhone or Apple Watch and keeps your dream journal for you.",
      "Say what you remember out loud, eyes still closed. Your voice is turned into text on the device itself, given a title, a short summary and a handful of tags, and filed under last night.",
    ],
    features: [
      {
        icon: Watch,
        title: "Catch it from your wrist",
        body: "At your wake window the Watch asks “Remember anything?”, and one tap starts recording. A complication puts it on your watch face, or dictate or scribble instead.",
      },
      {
        icon: AudioLines,
        title: "Written up on the device",
        body: "Speech becomes text with the device's own transcription. When a language has no on-device model, the app says so and asks you to type.",
      },
      {
        icon: BookOpen,
        title: "Your journal",
        body: "Night by night with the moon phase of each entry, a month grid of the nights you caught, a streak for mornings in a row, and every word, title, tag and mood yours to edit.",
      },
      {
        icon: Repeat,
        title: "What keeps coming back (Pro)",
        body: "Counts, not readings: which images repeat, how the weeks felt, how often you knew you were dreaming, and a thirty-night recap. Half Awake never tells you what a dream means.",
      },
      {
        icon: Moon,
        title: "Lucid toolkit (Pro)",
        body: "Reality checks at hours you can't predict, a single wake-back-to-bed reminder, and your own recurring images shown back to you as cues. All local notifications; none of it is an alarm clock.",
      },
      {
        icon: Languages,
        title: "Twelve languages",
        body: "English, German, Spanish, French, Italian, Portuguese, Japanese, Korean, Simplified Chinese, Russian, Arabic and Hindi, including right-to-left layout.",
      },
    ],
    plans: {
      free: [
        "Unlimited dreams",
        "Unlimited voice capture and on-device transcription",
        "Watch capture",
        "Titles, summaries and tags for the last 30 days",
        "The streak and the small widget",
      ],
      proName: "Half Awake Pro",
      pro: [
        "Patterns and recurring-image links",
        "The lucid toolkit",
        "Full-text search across every night",
        "Audio playback and keep-audio",
        "Face ID lock",
        "iCloud sync, off by default",
        "Export as Markdown or JSON",
        "All widgets",
      ],
      purchase: "A monthly or yearly subscription, or a one-time lifetime purchase.",
    },
    privacy: [
      "No account, no sign-in, and no server of ours holding your dreams.",
      "Speech becomes text on the device. Half Awake does not send your recordings to a speech server.",
      "Usage analytics and crash reports go to Mixpanel under a pseudonymous device identifier, without your dream audio, transcripts, titles, summaries or tags.",
    ],
    note: "Half Awake is a journal, for reflection rather than treatment. It gives no medical, psychological or therapeutic advice. If your sleep worries you, please speak to a doctor.",
    links: { privacy: "/halfawake/privacy", terms: "/halfawake/terms", support: "/halfawake/support" },
    theme: themes.halfawake,
  }),
  defineApp({
    slug: "watery",
    appStoreId: "6760819320",
    name: "Quench",
    tagline: "Start with a glass, not a form.",
    pitch: "Log a drink in one tap and watch a glass fill toward your daily goal.",
    description:
      "Start with a glass, not a form. Log a drink in one tap, then track your day on iPhone, Apple Watch and the Lock Screen as a glass fills toward your goal.",
    intro: [
      "Start with a glass, not a form. Quench lets you log your first drink in one tap, then track your day on iPhone, Apple Watch and the Lock Screen.",
      "Watch a glass or body silhouette fill toward your daily goal.",
    ],
    features: [
      {
        icon: GlassWater,
        title: "One tap to log",
        body: "Tap the glass to log water. Undo a tap or edit any drink in your history, share a card of your progress, and celebrate reaching your goal.",
      },
      {
        icon: Activity,
        title: "A goal that fits you",
        body: "Start with a simple goal, then personalize it from your weight, activity and climate. Apple Health can supply weight, steps and workouts with your permission.",
      },
      {
        icon: Watch,
        title: "Apple Watch, first class",
        body: "A native watchOS app with your three favorite cups and a More button, plus complications (watchOS 26 and later) that show today's progress.",
      },
      {
        icon: Smartphone,
        title: "Widgets and Live Activities",
        body: "Home Screen and Lock Screen widgets, a Live Activity in the Dynamic Island until you hit your goal, and Control Center controls.",
      },
      {
        icon: HeartPulse,
        title: "Apple Health, both ways",
        body: "Once you allow it, Quench writes water to Apple Health for the drinks you log, at their hydration-adjusted amount (alcohol is skipped), plus caffeine unless you turn that off.",
      },
      {
        icon: Flame,
        title: "Streaks and challenges",
        body: "A streak counter with an automatic streak freeze, and challenges: hit your goal 7 days in a row, go 3 days caffeine-free, or take a Dry Week.",
      },
    ],
    plans: {
      free: [
        "Daily logging, Undo and drink editing",
        "Progress sharing and reminders",
        "Widgets, Live Activities and Apple Watch",
        "Apple Health",
        "The glass and body silhouettes",
        "Basic insights and the three built-in challenges",
      ],
      proName: "Quench Pro",
      pro: [
        "14 mascots and their app icons",
        "5 color themes",
        "A weather-aware goal",
        "Smart reminders",
        "Advanced insights",
        "CSV and PDF export",
        "Custom challenges",
        "A streak freeze every week",
      ],
    },
    privacy: [
      "No account, no sign-up and no ads. Your drink history stays on your devices, and Apple Watch syncs with your iPhone directly.",
      "Quench sends product analytics to Mixpanel. They never include what or how much you drink, your name, weight or biological sex, or your Apple Health readings.",
    ],
    links: { privacy: "/watery/privacy", terms: "/watery/terms", support: "/watery/support" },
    theme: themes.quench,
  }),
  defineApp({
    slug: "screenaway",
    appStoreId: "6761487067",
    name: "Screenaway",
    tagline: "Choose what deserves your attention.",
    pitch: "A focus timer and private field notes, plus Screen Time reports and Shield to block apps and sites.",
    description:
      "Screenaway helps you choose what deserves your attention, with a focus timer, private field notes, Screen Time reports and Shield to block the apps and sites you pick.",
    intro: [
      "A minute for the book you meant to read. A quiet stretch for work. Screenaway helps you choose what deserves your attention and see where your time actually went.",
    ],
    features: [
      {
        icon: Timer,
        title: "Start with one intention",
        body: "Choose a countdown, Pomodoro session or stopwatch, and pause when life interrupts you.",
      },
      {
        icon: NotebookPen,
        title: "Field notes",
        body: "When you finish, leave a private field note and see how your focus week adds up by day or intention. The timer and field notes need no Screen Time permission.",
      },
      {
        icon: Smartphone,
        title: "Today",
        body: "With Screen Time access, see time in apps, pickups and notifications, and switch between the three rankings to see what takes time and what draws you back.",
      },
      {
        icon: ChartColumn,
        title: "A weekly report",
        body: "The free weekly report tells missing days apart from days with zero use.",
      },
      {
        icon: Shield,
        title: "Shield",
        body: "Choose your own apps and sites to block, set a quick block, and keep a recurring schedule and an app group.",
      },
    ],
    plans: {
      free: [
        "The focus timer and field notes",
        "The weekly report",
        "Shield, with one recurring schedule and one app group",
      ],
      proName: "Screenaway Pro",
      pro: ["The 28-day heatmap", "Notification and category reports", "Additional Shield schedules and app groups"],
      purchase: "A monthly or annual subscription, or a one-time lifetime unlock.",
    },
    privacy: [
      "No Screenaway account is required.",
      "Apple provides the Screen Time reports after you grant access, and Screenaway processes them on your device.",
      "Usage analytics go to Mixpanel, without your field notes or individual app-usage reports.",
    ],
    links: { privacy: "/screenaway/privacy", terms: "/screenaway/terms", support: "/screenaway/support" },
    theme: themes.screenaway,
  }),
  defineApp({
    slug: "quillsign",
    appStoreId: "6830153426",
    name: "QuillSign",
    tagline: "Fill and sign, right where the PDF arrives.",
    pitch: "Fill in and sign PDFs from the Share button in Mail, Files, Safari and Photos.",
    description:
      "Sign the lease, the permission slip or the NDA right where it arrived. Fill in a PDF, add your saved signature and send it back from Mail, Files, Safari or Photos.",
    intro: [
      "Sign the lease, the permission slip or the NDA right where it arrived. Tap Share in Mail, Files, Safari or Photos and choose QuillSign to fill in the PDF, drop your saved signature and send it back. With QuillSign Pro, “Sign with QuillSign” does it without leaving the app you’re in.",
    ],
    features: [
      {
        icon: ScanLine,
        title: "Open, import or scan",
        body: "Open a PDF, import a photo, or scan paper with the camera's document scanner. Word, PowerPoint, RTF, text, CSV and web files open too, and so does the first sheet of an Excel workbook, each turned into a PDF on your device.",
      },
      {
        icon: SquarePen,
        title: "Type into the form's own fields",
        body: "Fill a form's fields one at a time, right above the keyboard.",
      },
      {
        icon: PenLine,
        title: "Your saved signature",
        body: "Drop your saved signature, initials and today's date; QuillSign goes to the signature line, even on a PDF with no fields. The signature pad feels like a fountain pen on a desk blotter.",
      },
      {
        icon: FileCheck,
        title: "A flattened PDF",
        body: "Tap Finish and QuillSign exports a flattened PDF, with the fields and signature drawn into the page. Share it, preview it with Quick Look, or send it straight back to the app you signed it from.",
      },
      {
        icon: Share,
        title: "Sign from the Share sheet (Pro)",
        body: "“Sign with QuillSign” in the share sheet of Mail, Files, Safari and Photos signs a document without opening the app.",
      },
      {
        icon: Zap,
        title: "Shortcuts, controls and a widget",
        body: "A Scan & Sign control for Control Center, the Lock Screen and the Action button, “Scan & Sign” and “Sign PDF” actions in Shortcuts (Sign PDF with Pro), and a Home Screen widget with your recent documents.",
      },
    ],
    plans: {
      free: [
        "Unlimited filling and signing, including typing and ticking anywhere on a page",
        "A saved signature and initials",
        "Scanning",
        "One flattened export every calendar month, with no watermark",
      ],
      proName: "QuillSign Pro",
      pro: [
        "Unlimited exports",
        "Signing from Mail, Files, Safari and Photos without opening the app",
        "The Sign PDF Shortcuts action",
        "Strikes and dated stamps",
        "Reusable templates, such as your address block",
        "Library search",
      ],
      purchase: `${ANY_PURCHASE} Need only a few exports? A 5-export pack is a one-time purchase.`,
    },
    privacy: [
      "No account. QuillSign processes your documents, signatures and form values on your device.",
      "Pseudonymous usage analytics go to Mixpanel, without document content, signatures or form values.",
      "It works offline, with no ads.",
    ],
    note: "QuillSign does not verify identities and makes no claim about whether an electronic signature is accepted where you use it.",
    links: { privacy: "/quillsign/privacy", terms: "/quillsign/terms", support: "/quillsign/support" },
    theme: themes.quillsign,
  }),
  defineApp({
    slug: "pocketd",
    appStoreId: "6811137664",
    name: "Pocketd",
    tagline: "Know your day at a glance.",
    pitch: "A private AI assistant that briefs you on your calendar, reminders and Health.",
    description:
      "Know your day at a glance. Pocketd reads your calendar, reminders and Health on your iPhone and tells you what's next, what's due and how you slept. No account.",
    intro: [
      "Know your day at a glance. Pocketd reads your calendar, reminders and Health on your iPhone and tells you what's next, what's due and how you slept, in plain words. Ask about your day, or tell it to add a reminder, and it does.",
      "With a local model, your questions are processed on your iPhone. On eligible devices, you can choose Apple Private Cloud Compute instead. No account, no subscription.",
    ],
    features: [
      {
        icon: LayoutGrid,
        title: "One screen for your day",
        body: "Today opens with a short brief and four tiles: Up next, Due, Sleep and Activity. They're read straight from Calendar, Reminders and Health, so the numbers are exact, not guessed by a model.",
      },
      {
        icon: MessageCircle,
        title: "Ask about your day",
        body: "“What's on tomorrow?” “How did I sleep this week?” “Remind me to call the plumber at 5.” Anything it adds shows as a card you can undo, and it never deletes anything you made.",
      },
      {
        icon: Mic,
        title: "Type or speak",
        body: "Speech is recognized on the device. Ask from Siri, Shortcuts or Control Center, and Pocketd opens straight to the answer.",
      },
      {
        icon: Sunrise,
        title: "Briefed every morning",
        body: "A morning brief, a nudge when something overdue slips, and widgets for the Home Screen and the Lock Screen.",
      },
      {
        icon: Cpu,
        title: "Choose where AI runs",
        body: "Use Apple's on-device model on a compatible iPhone with iOS 26 or later and Apple Intelligence, or download an open model once and run it on your iPhone. Both answer offline after setup. Apple Private Cloud Compute is an option on supported iPhones with iOS 27 or later.",
      },
      {
        icon: Code,
        title: "Open source",
        body: "Pocketd's source code is public on GitHub, under the MIT License.",
      },
    ],
    plans: {
      free: [
        "Today: the brief and its four tiles",
        "Asking about your day, typed or spoken, and from Siri, Shortcuts or Control Center",
        "The morning brief, the overdue nudge and widgets",
        "Apple's built-in model or a compatible open model you download",
        "Apple Private Cloud Compute on supported iPhones",
      ],
      proName: "Pocketd Pro",
      pro: [
        "Use from your laptop: chat with the model on your phone from a browser on the same Wi-Fi, or from developer tools through a local API",
        "More routines: Evening wrap-up, Weekly review and your own",
        "More brains: other open models, and search for more",
      ],
      purchase: "A one-time purchase, not a subscription. If you installed Pocketd before version 1.1.0, Pro is already yours.",
    },
    privacy: [
      "No account and no sign-in.",
      "Pocketd answers on your iPhone by default. Apple Private Cloud Compute is optional; when you select it, iOS can send Apple your prompt and the context needed for the reply.",
      "Usage counts go to Mixpanel by default and contain no chat text, calendar entries, reminders or health values. Turn them off in You › Privacy.",
    ],
    links: {
      privacy: "https://dheerajjha.github.io/pocketd/",
      support: "https://github.com/dheerajjha/pocketd/issues",
      source: "https://github.com/dheerajjha/pocketd",
    },
    theme: themes.pocketd,
  }),
];

export function getApp(slug: string): LiveApp {
  const app = LIVE_APPS.find((a) => a.slug === slug);
  if (!app) throw new Error(`Unknown app: ${slug}`);
  return app;
}

export function isExternal(href: string): boolean {
  return !href.startsWith("/");
}

/** "iOS 17 or later" from the store's minimumOsVersion "17.0". */
export function requiresText(app: LiveApp): string {
  const v = app.store.minimumOsVersion.replace(/\.0$/, "");
  return `Requires iOS ${v} or later`;
}
