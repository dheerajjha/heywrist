import type { Metadata } from "next";
import { RetiredNotice } from "../components/RetiredApp";

export const metadata: Metadata = { title: "AutoSleepy" };

export default function AutoSleepyHome() {
  return <RetiredNotice name="AutoSleepy" slug="autosleepy" hasPolicies={true} />;
}
