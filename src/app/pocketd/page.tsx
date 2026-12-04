import type { Metadata } from "next";
import AppLanding from "../components/AppLanding";
import { getApp } from "@/data/apps";
import { appPageMetadata } from "@/lib/seo";

const app = getApp("pocketd");

export const metadata: Metadata = appPageMetadata(app);

export default function PocketdHome() {
  return <AppLanding app={app} />;
}
