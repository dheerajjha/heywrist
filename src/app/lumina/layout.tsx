import type { Metadata } from "next";
import { RetiredShell, retiredMetadata } from "../components/RetiredApp";

// Lumina is not on the App Store. Its pages stay up for old links and are
// marked noindex; see components/RetiredApp.tsx.
export const metadata: Metadata = retiredMetadata("Lumina");

export default function LuminaLayout({ children }: { children: React.ReactNode }) {
  return (
    <RetiredShell name="Lumina" slug="lumina">
      {children}
    </RetiredShell>
  );
}
