import type { Metadata } from "next";
import Today from "./Today";

export const metadata: Metadata = { title: "Today | Astral Admin", robots: { index: false, follow: false } };

export default function TodayPage() {
  return <Today />;
}
