import type { Metadata } from "next";
import { RetiredShell, retiredMetadata } from "../components/RetiredApp";

// FlappyBody is not on the App Store. Its pages stay up for old links and are
// marked noindex; see components/RetiredApp.tsx.
export const metadata: Metadata = retiredMetadata("FlappyBody");

export default function FlappyBodyLayout({ children }: { children: React.ReactNode }) {
  return (
    <RetiredShell name="FlappyBody" slug="flappybody">
      {children}
    </RetiredShell>
  );
}
