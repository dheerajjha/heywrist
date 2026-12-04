// Accent palettes for the app pages. Each app keeps the colors of its icon and
// store screenshots on the site's dark base. Every class is written out in full
// so Tailwind can find it; never build one from a variable.
export type Theme = {
  /** Page background and text color, also behind the policy pages. */
  page: string;
  header: string;
  footer: string;
  navLink: string;
  /** Solid call-to-action button. */
  button: string;
  link: string;
  /** Hero eyebrow pill and its dot. */
  badge: string;
  dot: string;
  /** Hero glows: a top wash and a blurred blob. */
  glowTop: string;
  glowBlob: string;
  /** Gradient for the descriptive half of the store name in the hero. */
  gradientText: string;
  /** Feature icon tile: gradient stops plus the icon color. */
  iconTile: string;
  cardHover: string;
  /** The Pro plan card and its heading. */
  proCard: string;
  proTitle: string;
  /** Body copy that is not white. */
  muted: string;
  /** Extra classes for the app name in the header and footer. */
  nameFont: string;
};

const slate = {
  page: "bg-slate-950 text-white",
  header: "bg-slate-950/80",
  footer: "bg-slate-950",
  muted: "text-slate-400",
  nameFont: "",
};

export const themes = {
  recordy: {
    ...slate,
    navLink: "text-red-100/70 hover:text-white",
    button: "bg-red-600 text-white hover:bg-red-500",
    link: "text-red-400 hover:text-red-300",
    badge: "border-red-500/30 bg-red-500/10 text-red-300",
    dot: "bg-red-400",
    glowTop: "from-red-600/20",
    glowBlob: "from-red-500/30 via-rose-500/20",
    gradientText: "from-red-400 via-rose-400 to-orange-400",
    iconTile: "from-red-500 to-orange-500 text-white",
    cardHover: "hover:border-red-500/30",
    proCard: "border-red-500/30 bg-red-500/[0.06]",
    proTitle: "text-red-300",
  },
  sona: {
    ...slate,
    navLink: "text-purple-100/70 hover:text-white",
    button: "bg-purple-600 text-white hover:bg-purple-500",
    link: "text-purple-300 hover:text-purple-200",
    badge: "border-purple-500/30 bg-purple-500/10 text-purple-300",
    dot: "bg-purple-400",
    glowTop: "from-purple-600/20",
    glowBlob: "from-purple-500/30 via-fuchsia-500/20",
    gradientText: "from-purple-400 via-violet-400 to-fuchsia-400",
    iconTile: "from-purple-500 to-fuchsia-500 text-white",
    cardHover: "hover:border-purple-500/30",
    proCard: "border-purple-500/30 bg-purple-500/[0.06]",
    proTitle: "text-purple-300",
  },
  dexter: {
    ...slate,
    navLink: "text-violet-100/70 hover:text-white",
    button: "bg-violet-600 text-white hover:bg-violet-500",
    link: "text-violet-300 hover:text-violet-200",
    badge: "border-violet-500/30 bg-violet-500/10 text-violet-300",
    dot: "bg-violet-400",
    glowTop: "from-violet-600/25",
    glowBlob: "from-violet-500/30 via-fuchsia-500/20",
    gradientText: "from-violet-400 via-fuchsia-300 to-orange-200",
    iconTile: "from-violet-600 to-fuchsia-500 text-white",
    cardHover: "hover:border-violet-500/30",
    proCard: "border-violet-500/30 bg-violet-500/[0.06]",
    proTitle: "text-violet-300",
  },
  tickd: {
    ...slate,
    navLink: "text-rose-100/70 hover:text-white",
    button: "bg-rose-500 text-white hover:bg-rose-400",
    link: "text-rose-300 hover:text-rose-200",
    badge: "border-rose-400/30 bg-rose-400/10 text-rose-200",
    dot: "bg-rose-300",
    glowTop: "from-rose-500/20",
    glowBlob: "from-rose-400/25 via-orange-300/15",
    gradientText: "from-rose-300 via-orange-200 to-amber-100",
    iconTile: "from-rose-400 to-orange-300 text-white",
    cardHover: "hover:border-rose-400/30",
    proCard: "border-rose-400/30 bg-rose-400/[0.06]",
    proTitle: "text-rose-200",
  },
  streaky: {
    ...slate,
    navLink: "text-orange-100/70 hover:text-white",
    button: "bg-orange-600 text-white hover:bg-orange-500",
    link: "text-orange-400 hover:text-orange-300",
    badge: "border-orange-500/30 bg-orange-500/10 text-orange-300",
    dot: "bg-orange-400",
    glowTop: "from-orange-600/20",
    glowBlob: "from-orange-500/30 via-red-500/20",
    gradientText: "from-orange-400 via-amber-400 to-red-400",
    iconTile: "from-red-500 to-amber-500 text-white",
    cardHover: "hover:border-orange-500/30",
    proCard: "border-orange-500/30 bg-orange-500/[0.06]",
    proTitle: "text-orange-300",
  },
  billsoon: {
    page: "bg-[#141414] text-white",
    header: "bg-[#141414]/85",
    footer: "bg-[#141414]",
    muted: "text-neutral-400",
    nameFont: "tracking-tight",
    navLink: "text-neutral-400 hover:text-white",
    button: "bg-[#C6FF3D] text-black hover:bg-[#D4FF66]",
    link: "text-[#C6FF3D] hover:text-[#D4FF66]",
    badge: "border-[#C6FF3D]/30 bg-[#C6FF3D]/10 text-[#C6FF3D]",
    dot: "bg-[#C6FF3D]",
    glowTop: "from-[#C6FF3D]/10",
    glowBlob: "from-[#C6FF3D]/20 via-lime-500/10",
    gradientText: "from-[#C6FF3D] via-lime-200 to-white",
    iconTile: "from-[#C6FF3D] to-lime-400 text-black",
    cardHover: "hover:border-[#C6FF3D]/30",
    proCard: "border-[#C6FF3D]/30 bg-[#C6FF3D]/[0.05]",
    proTitle: "text-[#C6FF3D]",
  },
  quitwave: {
    page: "bg-[#04161C] text-white",
    header: "bg-[#04161C]/80",
    footer: "bg-[#04161C]",
    muted: "text-slate-300",
    nameFont: "",
    navLink: "text-teal-100/70 hover:text-white",
    button: "bg-[#2EC4B6] text-[#04161C] hover:bg-[#3FD8C6]",
    link: "text-[#2EC4B6] hover:text-[#3FD8C6]",
    badge: "border-[#2EC4B6]/30 bg-[#2EC4B6]/10 text-[#2EC4B6]",
    dot: "bg-[#2EC4B6]",
    glowTop: "from-[#2EC4B6]/15",
    glowBlob: "from-[#2EC4B6]/25 via-teal-500/10",
    gradientText: "from-[#2EC4B6] via-teal-200 to-cyan-100",
    iconTile: "from-[#1E817D] to-[#2EC4B6] text-white",
    cardHover: "hover:border-[#2EC4B6]/30",
    proCard: "border-[#2EC4B6]/40 bg-[#2EC4B6]/[0.06]",
    proTitle: "text-[#2EC4B6]",
  },
  halfawake: {
    page: "bg-[#07061A] text-white",
    header: "bg-[#07061A]/85",
    footer: "bg-[#07061A]",
    muted: "text-slate-400",
    nameFont: "tracking-tight",
    navLink: "text-slate-400 hover:text-white",
    button: "bg-[#A9A6FF] text-[#07061A] hover:bg-[#BFBDFF]",
    link: "text-[#A9A6FF] hover:text-[#BFBDFF]",
    badge: "border-[#A9A6FF]/30 bg-[#A9A6FF]/10 text-[#A9A6FF]",
    dot: "bg-[#A9A6FF]",
    glowTop: "from-[#3B3775]/40",
    glowBlob: "from-[#A9A6FF]/20 via-indigo-500/15",
    gradientText: "from-[#A9A6FF] via-indigo-200 to-[#F2E9C9]",
    iconTile: "from-[#3B3775] to-[#6E68C9] text-[#F2E9C9]",
    cardHover: "hover:border-[#A9A6FF]/30",
    proCard: "border-[#A9A6FF]/30 bg-[#A9A6FF]/[0.06]",
    proTitle: "text-[#A9A6FF]",
  },
  quench: {
    ...slate,
    navLink: "text-blue-100/70 hover:text-white",
    button: "bg-blue-600 text-white hover:bg-blue-500",
    link: "text-blue-400 hover:text-blue-300",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    dot: "bg-blue-400",
    glowTop: "from-blue-600/20",
    glowBlob: "from-blue-500/30 via-cyan-500/20",
    gradientText: "from-blue-400 via-cyan-400 to-teal-300",
    iconTile: "from-blue-600 to-sky-400 text-white",
    cardHover: "hover:border-blue-500/30",
    proCard: "border-blue-500/30 bg-blue-500/[0.06]",
    proTitle: "text-blue-300",
  },
  screenaway: {
    page: "bg-[#150A10] text-white",
    header: "bg-[#150A10]/85",
    footer: "bg-[#150A10]",
    muted: "text-rose-100/60",
    nameFont: "",
    navLink: "text-rose-100/70 hover:text-white",
    button: "bg-[#FFD084] text-[#3A1022] hover:bg-[#FFDDA3]",
    link: "text-[#FFD084] hover:text-[#FFDDA3]",
    badge: "border-[#FFD084]/30 bg-[#FFD084]/10 text-[#FFD084]",
    dot: "bg-[#FFD084]",
    glowTop: "from-[#78294C]/40",
    glowBlob: "from-[#A33D68]/35 via-[#FFD084]/10",
    gradientText: "from-[#FFD084] via-orange-200 to-rose-200",
    iconTile: "from-[#78294C] to-[#A33D68] text-[#FFD084]",
    cardHover: "hover:border-[#FFD084]/30",
    proCard: "border-[#FFD084]/30 bg-[#FFD084]/[0.05]",
    proTitle: "text-[#FFD084]",
  },
  quillsign: {
    page: "bg-[#111318] text-[#EFE7D6]",
    header: "bg-[#111318]/85",
    footer: "bg-[#111318]",
    muted: "text-[#BDB5A4]",
    nameFont: "font-serif",
    navLink: "text-[#EFE7D6]/70 hover:text-[#EFE7D6]",
    button: "bg-[#C9A86A] text-[#111318] hover:bg-[#D8BC85]",
    link: "text-[#86A8E6] hover:text-white",
    badge: "border-[#C9A86A]/30 bg-[#C9A86A]/10 text-[#E5CF9F]",
    dot: "bg-[#C9A86A]",
    glowTop: "from-[#1D2B4C]/60",
    glowBlob: "from-[#C9A86A]/20 via-[#86A8E6]/10",
    gradientText: "from-[#E5CF9F] via-[#C9A86A] to-[#86A8E6]",
    iconTile: "from-[#1D2B4C] to-[#2E4A7E] text-[#E5CF9F]",
    cardHover: "hover:border-[#C9A86A]/30",
    proCard: "border-[#C9A86A]/30 bg-[#C9A86A]/[0.06]",
    proTitle: "text-[#E5CF9F]",
  },
  pocketd: {
    page: "bg-[#070B14] text-white",
    header: "bg-[#070B14]/85",
    footer: "bg-[#070B14]",
    muted: "text-slate-400",
    nameFont: "",
    navLink: "text-sky-100/70 hover:text-white",
    button: "bg-sky-400 text-[#070B14] hover:bg-sky-300",
    link: "text-sky-300 hover:text-sky-200",
    badge: "border-sky-400/30 bg-sky-400/10 text-sky-300",
    dot: "bg-sky-300",
    glowTop: "from-[#0B203B]/80",
    glowBlob: "from-sky-500/25 via-cyan-400/10",
    gradientText: "from-sky-300 via-cyan-200 to-white",
    iconTile: "from-[#0B203B] to-sky-700 text-sky-200",
    cardHover: "hover:border-sky-400/30",
    proCard: "border-sky-400/30 bg-sky-400/[0.06]",
    proTitle: "text-sky-300",
  },
} satisfies Record<string, Theme>;
