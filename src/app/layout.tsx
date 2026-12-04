import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import PageTracker from "./components/PageTracker";
import { SITE_URL } from "@/data/site";
import { baseOpenGraph } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HeyWrist - Beautiful Apps for iPhone & Apple Watch",
    template: "%s | HeyWrist",
  },
  description:
    "Hey Wrist makes apps for iPhone and Apple Watch: a voice recorder, an AI assistant, voice notes, a day planner, habit and water trackers, a PDF signer and more.",
  // "./" resolves against each page's own path, so every page (the policy
  // pages included) names itself on heywrist.com as canonical, also when it is
  // served from <slug>.heywrist.com.
  alternates: { canonical: "./" },
  openGraph: {
    ...baseOpenGraph,
    images: [{ url: "/icons/heywrist.png", width: 1024, height: 1024, alt: "HeyWrist" }],
  },
  twitter: { card: "summary" },
  icons: {
    icon: "/icons/heywrist.png",
    apple: "/icons/heywrist.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
        <PageTracker />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
