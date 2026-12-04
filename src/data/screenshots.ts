// The iPhone screenshots of each live app, downloaded from its App Store
// listing on 5 December 2026 (600 px wide, WebP) in store order. They are
// imported rather than served from public/ so their URLs live under /_next/,
// which src/middleware.ts never rewrites: the same <img> then works on
// heywrist.com/<slug> and on <slug>.heywrist.com.
import type { StaticImageData } from "next/image";

import recordy1 from "@/assets/screens/recordy/1.webp";
import recordy2 from "@/assets/screens/recordy/2.webp";
import recordy3 from "@/assets/screens/recordy/3.webp";
import recordy4 from "@/assets/screens/recordy/4.webp";
import recordy5 from "@/assets/screens/recordy/5.webp";
import chatty1 from "@/assets/screens/chatty/1.webp";
import chatty2 from "@/assets/screens/chatty/2.webp";
import chatty3 from "@/assets/screens/chatty/3.webp";
import chatty4 from "@/assets/screens/chatty/4.webp";
import chatty5 from "@/assets/screens/chatty/5.webp";
import notes1 from "@/assets/screens/notes/1.webp";
import notes2 from "@/assets/screens/notes/2.webp";
import notes3 from "@/assets/screens/notes/3.webp";
import notes4 from "@/assets/screens/notes/4.webp";
import notes5 from "@/assets/screens/notes/5.webp";
import notes6 from "@/assets/screens/notes/6.webp";
import tickd1 from "@/assets/screens/tickd/1.webp";
import tickd2 from "@/assets/screens/tickd/2.webp";
import tickd3 from "@/assets/screens/tickd/3.webp";
import tickd4 from "@/assets/screens/tickd/4.webp";
import tickd5 from "@/assets/screens/tickd/5.webp";
import tickd6 from "@/assets/screens/tickd/6.webp";
import streaky1 from "@/assets/screens/streaky/1.webp";
import streaky2 from "@/assets/screens/streaky/2.webp";
import streaky3 from "@/assets/screens/streaky/3.webp";
import streaky4 from "@/assets/screens/streaky/4.webp";
import streaky5 from "@/assets/screens/streaky/5.webp";
import streaky6 from "@/assets/screens/streaky/6.webp";
import streaky7 from "@/assets/screens/streaky/7.webp";
import streaky8 from "@/assets/screens/streaky/8.webp";
import billsoon1 from "@/assets/screens/billsoon/1.webp";
import billsoon2 from "@/assets/screens/billsoon/2.webp";
import billsoon3 from "@/assets/screens/billsoon/3.webp";
import billsoon4 from "@/assets/screens/billsoon/4.webp";
import billsoon5 from "@/assets/screens/billsoon/5.webp";
import billsoon6 from "@/assets/screens/billsoon/6.webp";
import billsoon7 from "@/assets/screens/billsoon/7.webp";
import quitwave1 from "@/assets/screens/quitwave/1.webp";
import quitwave2 from "@/assets/screens/quitwave/2.webp";
import quitwave3 from "@/assets/screens/quitwave/3.webp";
import quitwave4 from "@/assets/screens/quitwave/4.webp";
import quitwave5 from "@/assets/screens/quitwave/5.webp";
import quitwave6 from "@/assets/screens/quitwave/6.webp";
import quitwave7 from "@/assets/screens/quitwave/7.webp";
import halfawake1 from "@/assets/screens/halfawake/1.webp";
import halfawake2 from "@/assets/screens/halfawake/2.webp";
import halfawake3 from "@/assets/screens/halfawake/3.webp";
import halfawake4 from "@/assets/screens/halfawake/4.webp";
import halfawake5 from "@/assets/screens/halfawake/5.webp";
import halfawake6 from "@/assets/screens/halfawake/6.webp";
import halfawake7 from "@/assets/screens/halfawake/7.webp";
import watery1 from "@/assets/screens/watery/1.webp";
import watery2 from "@/assets/screens/watery/2.webp";
import watery3 from "@/assets/screens/watery/3.webp";
import watery4 from "@/assets/screens/watery/4.webp";
import watery5 from "@/assets/screens/watery/5.webp";
import watery6 from "@/assets/screens/watery/6.webp";
import watery7 from "@/assets/screens/watery/7.webp";
import screenaway1 from "@/assets/screens/screenaway/1.webp";
import screenaway2 from "@/assets/screens/screenaway/2.webp";
import screenaway3 from "@/assets/screens/screenaway/3.webp";
import screenaway4 from "@/assets/screens/screenaway/4.webp";
import screenaway5 from "@/assets/screens/screenaway/5.webp";
import quillsign1 from "@/assets/screens/quillsign/1.webp";
import quillsign2 from "@/assets/screens/quillsign/2.webp";
import quillsign3 from "@/assets/screens/quillsign/3.webp";
import quillsign4 from "@/assets/screens/quillsign/4.webp";
import quillsign5 from "@/assets/screens/quillsign/5.webp";
import quillsign6 from "@/assets/screens/quillsign/6.webp";
import quillsign7 from "@/assets/screens/quillsign/7.webp";
import pocketd1 from "@/assets/screens/pocketd/1.webp";
import pocketd2 from "@/assets/screens/pocketd/2.webp";
import pocketd3 from "@/assets/screens/pocketd/3.webp";
import pocketd4 from "@/assets/screens/pocketd/4.webp";
import pocketd5 from "@/assets/screens/pocketd/5.webp";
import pocketd6 from "@/assets/screens/pocketd/6.webp";
import pocketd7 from "@/assets/screens/pocketd/7.webp";

export const screenshots: Record<string, StaticImageData[]> = {
  recordy: [recordy1, recordy2, recordy3, recordy4, recordy5],
  chatty: [chatty1, chatty2, chatty3, chatty4, chatty5],
  notes: [notes1, notes2, notes3, notes4, notes5, notes6],
  tickd: [tickd1, tickd2, tickd3, tickd4, tickd5, tickd6],
  streaky: [streaky1, streaky2, streaky3, streaky4, streaky5, streaky6, streaky7, streaky8],
  billsoon: [billsoon1, billsoon2, billsoon3, billsoon4, billsoon5, billsoon6, billsoon7],
  quitwave: [quitwave1, quitwave2, quitwave3, quitwave4, quitwave5, quitwave6, quitwave7],
  halfawake: [halfawake1, halfawake2, halfawake3, halfawake4, halfawake5, halfawake6, halfawake7],
  watery: [watery1, watery2, watery3, watery4, watery5, watery6, watery7],
  screenaway: [screenaway1, screenaway2, screenaway3, screenaway4, screenaway5],
  quillsign: [quillsign1, quillsign2, quillsign3, quillsign4, quillsign5, quillsign6, quillsign7],
  pocketd: [pocketd1, pocketd2, pocketd3, pocketd4, pocketd5, pocketd6, pocketd7],
};
