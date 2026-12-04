import type { Metadata } from "next";
import { RetiredShell, retiredMetadata } from "../components/RetiredApp";

// Hey Wrist PDF is not on the App Store. Its pages stay up for old links and are
// marked noindex; see components/RetiredApp.tsx.
export const metadata: Metadata = retiredMetadata("Hey Wrist PDF");

export default function HeyWristPdfLayout({ children }: { children: React.ReactNode }) {
  return (
    <RetiredShell name="Hey Wrist PDF" slug="pdf">
      {children}
    </RetiredShell>
  );
}
