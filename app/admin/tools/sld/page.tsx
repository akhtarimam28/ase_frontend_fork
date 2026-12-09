import type { Metadata } from "next";
import SldDesigner from "./SldDesigner";

export const metadata: Metadata = { title: "SLD Designer | Astral Admin", robots: { index: false, follow: false } };

export default function SldPage() {
  return <SldDesigner />;
}
