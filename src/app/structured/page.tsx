import type { Metadata } from "next";
import { RetiredNotice } from "../components/RetiredApp";

export const metadata: Metadata = { title: "Structured" };

export default function StructuredHome() {
  return <RetiredNotice name="Structured" slug="structured" hasPolicies={true} />;
}
