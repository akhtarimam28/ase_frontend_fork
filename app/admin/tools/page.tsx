import type { Metadata } from "next";
import Toolbox from "./Toolbox";

export const metadata: Metadata = { title: "Solar Toolbox | Astral Admin", robots: { index: false, follow: false } };

export default function ToolsPage() {
  return <Toolbox />;
}
