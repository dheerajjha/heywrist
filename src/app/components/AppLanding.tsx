/* eslint-disable @next/next/no-img-element -- plain <img> keeps every image a
   static file; next/image would add request-time optimization on Vercel. */
import Link from "@/app/components/DocumentLink";
import { isExternal, requiresText, type LiveApp } from "@/data/apps";
import { appJsonLd } from "@/lib/seo";
import AppStoreBadge from "./AppStoreBadge";
import JsonLd from "./JsonLd";

function SmartLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return isExternal(href) ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function platformList(app: LiveApp): string {
  return app.platforms.join(", ").replace(/, ([^,]*)$/, " and $1");
}

function Check({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={`h-4 w-4 shrink-0 ${className}`}>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.58l7.3-7.3a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function AppLanding({ app }: { app: LiveApp }) {
  const t = app.theme;
  const [brand, separator, descriptor] = app.nameParts;
  const shots = app.screenshots;

  return (
    <main>
      <JsonLd data={appJsonLd(app)} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-b via-transparent to-transparent ${t.glowTop}`} />
        <div
          className={`absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br to-transparent blur-3xl ${t.glowBlob}`}
        />
        <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-16 text-center sm:pb-20 sm:pt-24">
          <img
            src={`/icons/${app.slug}.png`}
            alt={`${app.name} app icon`}
            width={96}
            height={96}
            className="mx-auto mb-8 h-20 w-20 rounded-[22%] shadow-2xl shadow-black/50 ring-1 ring-white/10 sm:h-24 sm:w-24"
          />
          <p className={`mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm ${t.badge}`}>
            <span className={`inline-block h-1.5 w-1.5 rounded-full ${t.dot}`} aria-hidden="true" />
            For {platformList(app)}
          </p>
          <h1 className={`text-balance text-4xl font-bold tracking-tight sm:text-6xl ${t.nameFont}`}>
            {brand}
            {descriptor ? (
              <>
                <span className="sr-only">{separator}</span>
                <span className={`mt-2 block bg-gradient-to-r bg-clip-text pb-1 text-transparent ${t.gradientText}`}>
                  {descriptor}
                </span>
              </>
            ) : null}
          </h1>
          <div className="mx-auto mt-6 max-w-2xl space-y-4 text-lg leading-relaxed sm:text-xl">
            {app.intro.map((p) => (
              <p key={p} className={`text-pretty ${t.muted}`}>
                {p}
              </p>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center gap-3">
            <AppStoreBadge href={app.appStoreUrl} appName={app.name} />
            <p className="text-sm text-slate-500">Free to download &middot; In-app purchases</p>
          </div>
        </div>
      </section>

      {/* Screenshots, as published on the App Store */}
      <section aria-label={`${app.name} screenshots`} className="pb-16 sm:pb-24">
        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:thin] sm:gap-5">
          {shots.map((shot, i) => (
            <li key={shot.src} className="shrink-0 snap-center first:ml-auto last:mr-auto">
              <img
                src={shot.src}
                width={shot.width}
                height={shot.height}
                alt={`${app.name} App Store screenshot ${i + 1} of ${shots.length}`}
                loading={i < 2 ? "eager" : "lazy"}
                decoding="async"
                className="h-auto w-[200px] rounded-[1.75rem] border border-white/10 shadow-xl shadow-black/40 sm:w-[230px]"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 border-t border-white/5 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">What {app.name} does</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {app.features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className={`rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition-colors ${t.cardHover}`}
                >
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${t.iconTile}`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
                  <p className={`text-sm leading-relaxed ${t.muted}`}>{f.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Free and Pro, without prices: they differ by storefront */}
      {app.plans ? (
        <section id="plans" className="scroll-mt-20 border-t border-white/5 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-center text-3xl font-bold sm:text-4xl">Free and {app.plans.proName}</h2>
            <p className={`mx-auto mt-4 max-w-2xl text-center ${t.muted}`}>
              {app.name} is free to download. {app.plans.proName} is an in-app purchase, and the App Store shows
              its price in your country before you buy.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <h3 className="text-xl font-bold">Free</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {app.plans.free.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className="mt-0.5 text-slate-400" />
                      <span className={t.muted}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`rounded-3xl border p-8 ${t.proCard}`}>
                <h3 className={`text-xl font-bold ${t.proTitle}`}>{app.plans.proName}</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {app.plans.pro.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className={`mt-0.5 ${t.proTitle}`} />
                      <span className="text-slate-200">{item}</span>
                    </li>
                  ))}
                </ul>
                {app.plans.purchase ? (
                  <p className="mt-6 text-xs leading-relaxed text-slate-400">{app.plans.purchase}</p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Privacy, in the policy's own terms */}
      <section id="privacy" className="scroll-mt-20 border-t border-white/5 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold sm:text-4xl">Privacy</h2>
          <ul className="mt-6 space-y-3">
            {app.privacy.map((line) => (
              <li key={line} className="flex gap-3">
                <Check className={`mt-1.5 ${t.proTitle}`} />
                <span className={`leading-relaxed ${t.muted}`}>{line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-400">
            The details are in the{" "}
            <SmartLink href={app.links.privacy} className={`underline underline-offset-4 ${t.link}`}>
              {app.name} Privacy Policy
            </SmartLink>
            .
          </p>
          {app.note ? (
            <p className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-sm leading-relaxed text-slate-300">
              {app.note}
            </p>
          ) : null}
        </div>
      </section>

      {/* Call to action */}
      <section className="border-t border-white/5 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className={`text-balance text-3xl font-bold sm:text-4xl ${t.nameFont}`}>{app.tagline}</h2>
          <p className={`mt-4 text-lg ${t.muted}`}>
            {app.name} is on the App Store for {platformList(app)}.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <AppStoreBadge href={app.appStoreUrl} appName={app.name} />
            <p className="text-sm text-slate-500">
              Free to download &middot; {requiresText(app)}
            </p>
          </div>
          <nav
            aria-label={`${app.name} help and policies`}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
          >
            <SmartLink href={app.links.support} className={t.link}>
              {app.links.source ? "Questions on GitHub" : "Support"}
            </SmartLink>
            <SmartLink href={app.links.privacy} className={t.link}>
              Privacy Policy
            </SmartLink>
            {app.links.terms ? (
              <SmartLink href={app.links.terms} className={t.link}>
                Terms of Use
              </SmartLink>
            ) : null}
            {app.links.source ? (
              <SmartLink href={app.links.source} className={t.link}>
                Source code on GitHub
              </SmartLink>
            ) : null}
          </nav>
        </div>
      </section>
    </main>
  );
}
