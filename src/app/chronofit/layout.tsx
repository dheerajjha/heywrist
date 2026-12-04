import type { Metadata } from "next";
import { RetiredShell, retiredMetadata } from "../components/RetiredApp";

// ChronoFit is not on the App Store. Its pages stay up for old links and are
// marked noindex; see components/RetiredApp.tsx.
export const metadata: Metadata = retiredMetadata("ChronoFit");

export default function ChronoFitLayout({ children }: { children: React.ReactNode }) {
  return (
    <RetiredShell name="ChronoFit" slug="chronofit">
      {children}
    </RetiredShell>
  );
}
