import type { Metadata } from "next";
import Assistant from "./Assistant";

export const metadata: Metadata = {
  title: "AI Copilot | Astral Admin",
  robots: { index: false, follow: false },
};

export default function AssistantPage() {
  return <Assistant />;
}
