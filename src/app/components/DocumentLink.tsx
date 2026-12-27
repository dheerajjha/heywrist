import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

// Cloudflare counts document requests. Avoid speculative prefetches and
// client transitions that would need a separate analytics beacon.
export default function DocumentLink({ href, ...props }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  return process.env.HEYWRIST_STATIC === "1" ? <a {...props} href={href} /> : <Link {...props} href={href} />;
}
