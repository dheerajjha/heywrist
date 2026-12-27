// Pages for apps that are not on the App Store. Their routes stay up because
// old builds, old store records and the <slug>.heywrist.com hosts may still
// link to them, but their layouts mark every page noindex (see retiredMetadata)
// and the landing page says plainly that the app is not available.
import type { Metadata } from "next";
import Link from "@/app/components/DocumentLink";
import { SITE_URL } from "@/data/site";

export function retiredMetadata(name: string): Metadata {
  return {
    title: { default: name, template: `%s | ${name}` },
    description: `${name} is not available on the App Store.`,
    robots: { index: false, follow: true },
  };
}

export function RetiredShell({
  name,
  slug,
  children,
}: {
  name: string;
  slug: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link href={`/${slug}`} className="text-lg font-bold">
            {name}
          </Link>
          <a href={SITE_URL} className="text-sm text-slate-400 transition-colors hover:text-white">
            Hey Wrist apps
          </a>
        </div>
      </header>
      {children}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Hey Wrist. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export function RetiredNotice({
  name,
  slug,
  hasPolicies,
}: {
  name: string;
  slug: string;
  hasPolicies: boolean;
}) {
  const link = "text-indigo-300 underline underline-offset-4 hover:text-white";
  return (
    <main className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold sm:text-4xl">{name}</h1>
      <p className="mt-5 text-lg text-slate-300">{name} is not available on the App Store.</p>
      <p className="mt-3 text-slate-400">
        See the apps Hey Wrist makes today at{" "}
        <a href={SITE_URL} className={link}>
          heywrist.com
        </a>
        .
      </p>
      {hasPolicies ? (
        <p className="mt-10 text-sm text-slate-500">
          Its{" "}
          <Link href={`/${slug}/privacy`} className={link}>
            privacy policy
          </Link>
          ,{" "}
          <Link href={`/${slug}/terms`} className={link}>
            terms
          </Link>{" "}
          and{" "}
          <Link href={`/${slug}/support`} className={link}>
            support
          </Link>{" "}
          pages remain available.
        </p>
      ) : null}
    </main>
  );
}
