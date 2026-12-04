import type { Metadata } from "next";
import AppLanding from "../components/AppLanding";
import { getApp } from "@/data/apps";
import { appPageMetadata } from "@/lib/seo";

const app = getApp("billsoon");

export const metadata: Metadata = appPageMetadata(app);

export default function BillsoonHome() {
  return <AppLanding app={app} />;
}
