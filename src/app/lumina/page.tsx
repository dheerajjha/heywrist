import type { Metadata } from "next";
import { RetiredNotice } from "../components/RetiredApp";

export const metadata: Metadata = { title: "Lumina" };

export default function LuminaHome() {
  return <RetiredNotice name="Lumina" slug="lumina" hasPolicies={true} />;
}
