import type { Metadata } from "next";
import Link from "@/app/components/DocumentLink";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with the Dexter Notes app",
};

const faqs = [
  {
    q: "How does AI auto-categorization work?",
    a: "Organize Inbox sorts the notes in your Inbox into a category (work, personal, finance, ideas, learning, health, shopping, travel or general). With Notes Pro and cloud AI turned on, each note\u2019s title and text go to our AI service, which picks the category and suggests tags; otherwise the category is chosen on your device. You can change a note\u2019s category at any time.",
  },
  {
    q: "How do I use voice recording?",
    a: "Tap the microphone button to start recording. You\u2019ll see a live waveform visualization. When done, the recording is automatically transcribed using Apple Speech. With Notes Pro and cloud AI turned on, AI then cleans up filler words and fixes grammar (Settings \u2192 Intelligence \u2192 AI-enhance transcriptions).",
  },
  {
    q: "What can I do with Ask AI?",
    a: "Ask AI is your \u201cSecond Brain\u201d chat interface. Ask anything about your notes and get contextual answers. For example: \u201cWhat did I write about the marketing meeting?\u201d or \u201cSummarize my notes from last week.\u201d",
  },
  {
    q: "How does the Apple Watch app work?",
    a: "The Watch app provides a morning digest with task counts and top priorities, one-tap voice recording, task management with haptic feedback, and quick capture via dictation. Data syncs bidirectionally with your iPhone via WatchConnectivity.",
  },
  {
    q: "Does Dexter Notes sync across devices?",
    a: "Yes. Your notes, tasks, folders, tags, people and transcripts sync through our own server, starting with an anonymous account the first time you open the app. To use the same library on another device, add an email address and password in Settings \u2192 Sync & Account. Your Apple Watch syncs with your iPhone via WatchConnectivity. Voice recordings themselves are not uploaded to our server; a recording made on Apple Watch is copied to your iPhone.",
  },
  {
    q: "What AI service does Dexter Notes use?",
    a: "Dexter Notes uses a secure enterprise cloud AI service (Microsoft Azure OpenAI Service), accessed through our own proxy, for AI features like Ask AI, AI Creations, voice note titles, transcript clean-up and inbox organizing. Cloud AI features are opt-in \u2014 the app asks for your explicit permission the first time you invoke an AI feature, and you can revoke it any time in Settings \u2192 Intelligence. We keep what you send to AI features and the replies; the Privacy Policy has the details. A heuristic fallback engine handles supported requests locally when the AI service is unavailable or you have declined cloud AI.",
  },
];

export default function NotesSupport() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <nav className="mb-8 text-sm text-slate-500 flex gap-2">
        <Link href="/notes" className="hover:text-white transition-colors">Dexter Notes</Link>
        <span>/</span>
        <span className="text-white">Support</span>
      </nav>

      <h1 className="text-3xl font-bold mb-2">Support</h1>
      <p className="text-slate-400 mb-12">Find answers to common questions or reach out to us directly.</p>

      <section className="mb-16">
        <h2 className="text-xl font-semibold mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <details key={i} className="group rounded-xl border border-white/10 bg-slate-900/50 open:bg-slate-900/80 transition-colors">
              <summary className="flex cursor-pointer items-center justify-between p-5 text-sm font-medium list-none [&::-webkit-details-marker]:hidden">
                <span>{faq.q}</span>
                <svg className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </summary>
              <p className="px-5 pb-5 text-sm text-slate-400 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 text-center">
        <h2 className="text-xl font-semibold mb-2">Still need help?</h2>
        <p className="text-sm text-slate-400 mb-6">We typically respond within 24 hours.</p>
        <a href="mailto:founder@heywrist.com" className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
          </svg>
          founder@heywrist.com
        </a>
      </section>

      <footer className="mt-16 pt-8 border-t border-white/10 text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} Hey Wrist. All rights reserved.</p>
        <p className="mt-1">Contact: <a href="mailto:founder@heywrist.com" className="text-indigo-400 hover:text-indigo-300">founder@heywrist.com</a></p>
      </footer>
    </main>
  );
}
