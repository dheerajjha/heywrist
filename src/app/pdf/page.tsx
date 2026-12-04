import type { Metadata } from "next";
import { RetiredNotice } from "../components/RetiredApp";

export const metadata: Metadata = { title: "Hey Wrist PDF" };

export default function HeyWristPdfHome() {
  return <RetiredNotice name="Hey Wrist PDF" slug="pdf" hasPolicies={false} />;
}
