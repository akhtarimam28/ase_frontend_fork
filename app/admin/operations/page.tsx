import type { Metadata } from "next";
import Operations from "./Operations";

export const metadata: Metadata = { title: "Operations | Astral Admin", robots: { index: false, follow: false } };

export default function OperationsPage() {
  return <Operations />;
}
