/* eslint-disable @next/next/no-img-element -- plain <img> keeps every image a
   static file; next/image would add request-time optimization on Vercel. */
import Link from "@/app/components/DocumentLink";
import WaitlistForm from "./components/WaitlistForm";
import JsonLd from "./components/JsonLd";
import { LIVE_APPS } from "@/data/apps";
import { X_HANDLE, X_URL } from "@/data/site";
import { siteJsonLd } from "@/lib/seo";

const XLogo = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <JsonLd data={siteJsonLd(LIVE_APPS)} />

      {/* Subtle gradient backdrop */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.08),transparent_60%)]" />

      <main className="relative mx-auto max-w-5xl px-6 py-16 sm:py-24">
        {/* Hero */}
        <div className="mb-20 flex flex-col items-center text-center">
          <img
            src="/icons/heywrist.png"
            alt="HeyWrist"
            width={80}
            height={80}
            className="mb-6 rounded-2xl shadow-lg shadow-indigo-500/20"
          />
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Hey<span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Wrist</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
            A team of developers building Apple Watch-first apps. Testing every AI tool so you don&apos;t waste tokens. Shipping products that actually work.
          </p>

          <WaitlistForm source="home" />

          <a
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            aria-label={`Follow @${X_HANDLE} on X`}
          >
            <XLogo size={14} />
            <span>Follow @{X_HANDLE} on X</span>
          </a>
        </div>

        {/* Apps */}
        <section aria-labelledby="apps-heading">
          <div className="mb-8 text-center">
            <h2 id="apps-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
              Our apps
            </h2>
            <p className="mt-3 text-slate-400">
              {LIVE_APPS.length} apps on the App Store, all free to download.
            </p>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LIVE_APPS.map((app) => (
              <li
                key={app.slug}
                className="group relative flex flex-col rounded-2xl border border-white/[0.06] bg-white/[0.03] p-5 backdrop-blur-sm transition-all duration-200 hover:border-white/15 hover:bg-white/[0.06]"
              >
                <div className="mb-3 flex items-center gap-3.5">
                  <img
                    src={`/icons/${app.slug}.png`}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-[12px] shadow-md shadow-black/30"
                  />
                  <h3 className="text-balance text-base font-semibold leading-snug text-slate-200 transition-colors group-hover:text-white">
                    {/* The whole card opens the app's page; the App Store link sits above it. */}
                    <Link href={`/${app.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                      {app.storeName}
                    </Link>
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">{app.pitch}</p>
                <ul aria-label="Runs on" className="mt-4 flex flex-wrap gap-1.5">
                  {app.platforms.map((p) => (
                    <li
                      key={p}
                      className="rounded-full px-2 py-0.5 text-[11px] font-medium text-slate-400 ring-1 ring-white/10"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs">
                  <span className="inline-flex items-center gap-1 text-slate-400 transition-colors group-hover:text-white" aria-hidden="true">
                    Learn more
                    <svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" aria-hidden="true">
                      <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z" />
                    </svg>
                  </span>
                  <a
                    href={app.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${app.storeName} on the App Store`}
                    className="relative z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-slate-300 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    App Store
                    <svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" aria-hidden="true">
                      <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z" />
                    </svg>
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-center text-sm text-slate-400">
            Coming soon:{" "}
            <Link href="/typeroster" className="text-slate-200 underline underline-offset-4 transition-colors hover:text-white">
              TypeRoster
            </Link>
            , a font manager for Mac.
          </p>
        </section>

        {/* Footer */}
        <footer className="mt-24 border-t border-white/[0.06] pt-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <img
              src="/icons/heywrist.png"
              alt=""
              width={28}
              height={28}
              loading="lazy"
              className="rounded-lg opacity-40"
            />
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} Hey Wrist. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <a
                href="mailto:founder@heywrist.com"
                className="text-slate-500 transition-colors hover:text-slate-300"
              >
                founder@heywrist.com
              </a>
              <span className="text-slate-700">&middot;</span>
              <a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-500 transition-colors hover:text-slate-300"
                aria-label={`@${X_HANDLE} on X`}
              >
                <XLogo size={12} />
                <span>@{X_HANDLE}</span>
              </a>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Apple, Apple Watch, iPhone, iPad, Mac and App Store are trademarks of Apple Inc.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
