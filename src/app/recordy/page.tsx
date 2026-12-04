import type { Metadata } from "next";
import AppLanding from "../components/AppLanding";
import { getApp } from "@/data/apps";
import { appPageMetadata } from "@/lib/seo";

const app = getApp("recordy");

export const metadata: Metadata = appPageMetadata(app);

export default function RecordyHome() {
  return <AppLanding app={app} />;
}
