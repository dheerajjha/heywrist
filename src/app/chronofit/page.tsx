import type { Metadata } from "next";
import { RetiredNotice } from "../components/RetiredApp";

export const metadata: Metadata = { title: "ChronoFit" };

export default function ChronoFitHome() {
  return <RetiredNotice name="ChronoFit" slug="chronofit" hasPolicies={true} />;
}
