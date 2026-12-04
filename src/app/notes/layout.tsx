import type { Metadata } from "next";
import AppShell from "../components/AppShell";
import { getApp } from "@/data/apps";
import { appLayoutMetadata } from "@/lib/seo";

const app = getApp("notes");

export const metadata: Metadata = appLayoutMetadata(app);

export default function DexterLayout({ children }: { children: React.ReactNode }) {
  return <AppShell app={app}>{children}</AppShell>;
}
