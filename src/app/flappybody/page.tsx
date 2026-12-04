import type { Metadata } from "next";
import { RetiredNotice } from "../components/RetiredApp";

export const metadata: Metadata = { title: "FlappyBody" };

export default function FlappyBodyHome() {
  return <RetiredNotice name="FlappyBody" slug="flappybody" hasPolicies={true} />;
}
