import type { Metadata } from "next";
import { RetiredShell, retiredMetadata } from "../components/RetiredApp";

// AutoSleepy is not on the App Store. Its pages stay up for old links and are
// marked noindex; see components/RetiredApp.tsx.
export const metadata: Metadata = retiredMetadata("AutoSleepy");

export default function AutoSleepyLayout({ children }: { children: React.ReactNode }) {
  return (
    <RetiredShell name="AutoSleepy" slug="autosleepy">
      {children}
    </RetiredShell>
  );
}
