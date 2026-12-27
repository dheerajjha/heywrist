/* eslint-disable @next/next/no-img-element -- plain <img> keeps every image a
   static file; next/image would add request-time optimization on Vercel. */
import Link from "@/app/components/DocumentLink";
import { isExternal, type LiveApp } from "@/data/apps";
import { CONTACT_EMAIL, SITE_URL } from "@/data/site";
import AppStoreBadge from "./AppStoreBadge";

// Links that work on heywrist.com/<slug> and on <slug>.heywrist.com: site
// paths go through the middleware, external URLs are left alone. A link to
// the Hey Wrist homepage must be absolute, because "/" on a subdomain is the
// app's own landing page.
function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (isExternal(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

const footerLink = "text-sm text-slate-400 transition-colors hover:text-white";

export default function AppShell({ app, children }: { app: LiveApp; children: React.ReactNode }) {
  const t = app.theme;
  const year = new Date().getFullYear();
  return (
    <div className={`min-h-screen ${t.page}`}>
      <header className={`sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl ${t.header}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link href={`/${app.slug}`} className="flex min-w-0 items-center gap-2">
            <img src={`/icons/${app.slug}.png`} alt="" width={32} height={32} className="rounded-lg" />
            <span className={`truncate text-lg font-bold ${t.nameFont}`}>{app.name}</span>
          </Link>
          <nav aria-label={app.name} className="flex shrink-0 items-center gap-6">
            <Link href={`/${app.slug}#features`} className={`hidden text-sm transition-colors sm:inline ${t.navLink}`}>
              Features
            </Link>
            <SmartLink href={app.links.support} className={`hidden text-sm transition-colors sm:inline ${t.navLink}`}>
              Support
            </SmartLink>
            <SmartLink href={app.links.privacy} className={`hidden text-sm transition-colors sm:inline ${t.navLink}`}>
              Privacy
            </SmartLink>
            <a
              href={app.appStoreUrl}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${t.button}`}
            >
              Download
            </a>
          </nav>
        </div>
      </header>

      {children}

      <footer className={`border-t border-white/10 ${t.footer}`}>
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <img src={`/icons/${app.slug}.png`} alt="" width={28} height={28} className="rounded-lg" />
                <span className={`font-bold ${t.nameFont}`}>{app.name}</span>
              </div>
              <p className="text-sm text-slate-400">
                {app.tagline}
                <br />
                Built by{" "}
                <a href={SITE_URL} className={t.link}>
                  Hey Wrist
                </a>
              </p>
            </div>
            <div>
              <h2 className="mb-3 text-sm font-semibold text-slate-300">Legal</h2>
              <div className="flex flex-col gap-2">
                <SmartLink href={app.links.privacy} className={footerLink}>
                  Privacy Policy
                </SmartLink>
                {app.links.terms ? (
                  <SmartLink href={app.links.terms} className={footerLink}>
                    Terms of Use
                  </SmartLink>
                ) : null}
              </div>
            </div>
            <div>
              <h2 className="mb-3 text-sm font-semibold text-slate-300">Support</h2>
              <div className="flex flex-col gap-2">
                {app.links.source ? (
                  <>
                    <SmartLink href={app.links.support} className={footerLink}>
                      Questions and issues on GitHub
                    </SmartLink>
                    <SmartLink href={app.links.source} className={footerLink}>
                      Source code
                    </SmartLink>
                  </>
                ) : (
                  <>
                    <SmartLink href={app.links.support} className={footerLink}>
                      FAQ &amp; Help
                    </SmartLink>
                    <a href={`mailto:${CONTACT_EMAIL}`} className={footerLink}>
                      {CONTACT_EMAIL}
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <div className="text-sm text-slate-500">
              <p>&copy; {year} Hey Wrist. All rights reserved.</p>
              <p className="mt-1 text-xs text-slate-500">
                Apple, Apple Watch, iPhone, iPad and App Store are trademarks of Apple Inc.
              </p>
            </div>
            <AppStoreBadge href={app.appStoreUrl} appName={app.name} className="h-10" />
          </div>
        </div>
      </footer>
    </div>
  );
}
