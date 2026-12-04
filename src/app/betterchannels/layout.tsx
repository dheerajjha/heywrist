import type { Metadata } from "next";
import { RetiredShell, retiredMetadata } from "../components/RetiredApp";

// BetterChannels is not on the App Store. Its pages stay up for old links and are
// marked noindex; see components/RetiredApp.tsx.
export const metadata: Metadata = retiredMetadata("BetterChannels");

export default function BetterChannelsLayout({ children }: { children: React.ReactNode }) {
  return (
    <RetiredShell name="BetterChannels" slug="betterchannels">
      {children}
    </RetiredShell>
  );
}
