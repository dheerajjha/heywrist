import type { Metadata } from "next";
import { RetiredShell, retiredMetadata } from "../components/RetiredApp";

// Structured is not on the App Store. Its pages stay up for old links and are
// marked noindex; see components/RetiredApp.tsx.
export const metadata: Metadata = retiredMetadata("Structured");

export default function StructuredLayout({ children }: { children: React.ReactNode }) {
  return (
    <RetiredShell name="Structured" slug="structured">
      {children}
    </RetiredShell>
  );
}
