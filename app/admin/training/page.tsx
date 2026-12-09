import type { Metadata } from "next";
import { Hind } from "next/font/google";
import TrainingAdmin from "./TrainingAdmin";

// Inter/Oswald have no Devanagari glyphs — Hind covers both Latin and Devanagari.
const hind = Hind({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Solar Sales Academy | Astral Solar and Engineering",
  robots: { index: false, follow: false },
};

export default function AdminTrainingPage() {
  return (
    <div className={hind.className}>
      <TrainingAdmin />
    </div>
  );
}
