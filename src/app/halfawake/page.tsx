import type { Metadata } from "next";
import AppLanding from "../components/AppLanding";
import { getApp } from "@/data/apps";
import { appPageMetadata } from "@/lib/seo";

const app = getApp("halfawake");

export const metadata: Metadata = appPageMetadata(app);

export default function HalfAwakeHome() {
  return <AppLanding app={app} />;
}
