import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getApp } from "@/data/apps";
import { guidePath, recordyGuides } from "@/data/recordyGuide";

export const dynamicParams = false;

export function generateStaticParams() {
  return recordyGuides.map(({ lang }) => ({ locale: lang.toLowerCase() }));
}

type Props = { params: Promise<{ locale: string }> };

async function guideFor(params: Props["params"]) {
  const { locale } = await params;
  return recordyGuides.find(({ lang }) => lang.toLowerCase() === locale) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, description, lang } = await guideFor(params);
  return {
    title,
    description,
    alternates: {
      canonical: guidePath(lang),
      languages: Object.fromEntries(recordyGuides.map(({ lang }) => [lang, guidePath(lang)])),
    },
  };
}

export default async function Guide({ params }: Props) {
  const guide = await guideFor(params);
  return (
    <main lang={guide.lang} className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <nav className="mb-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {recordyGuides.map(({ lang, language }) => (
          <a key={lang} href={guidePath(lang)} hrefLang={lang} lang={lang}
            aria-current={lang === guide.lang ? "page" : undefined}
            className="py-2 text-slate-300 underline-offset-4 hover:underline aria-[current=page]:text-red-300 aria-[current=page]:underline">
            {language}
          </a>
        ))}
      </nav>
      <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">{guide.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-300">{guide.description}</p>
      <p className="mt-6 border-l-2 border-red-400 pl-4 leading-relaxed text-red-100">{guide.limit}</p>
      <ol className="my-10 list-decimal space-y-7 pl-6 marker:font-bold marker:text-red-300">
        {guide.steps.map(([title, detail]) => (
          <li key={title} className="pl-2">
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-2 leading-7 text-slate-300">{detail}</p>
          </li>
        ))}
      </ol>
      <p className="mb-7 text-sm leading-6 text-slate-400">{guide.privacy}</p>
      <a href={getApp("recordy").appStoreUrl} className="inline-block rounded-full bg-red-600 px-6 py-3 text-center font-semibold text-white hover:bg-red-500">
        {guide.download}
      </a>
    </main>
  );
}
