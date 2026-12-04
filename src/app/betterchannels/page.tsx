import type { Metadata } from "next";
import { RetiredNotice } from "../components/RetiredApp";

export const metadata: Metadata = { title: "BetterChannels" };

export default function BetterChannelsHome() {
  return <RetiredNotice name="BetterChannels" slug="betterchannels" hasPolicies={true} />;
}
