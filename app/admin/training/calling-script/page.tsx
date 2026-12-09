import type { Metadata } from "next";
import CallingScriptAdmin from "./CallingScriptAdmin";

export const metadata: Metadata = {
  title: "Calling Script Training | Astral Solar and Engineering",
  robots: { index: false, follow: false },
};

export default function AdminCallingScriptPage() {
  return <CallingScriptAdmin />;
}
