import type { Metadata } from "next";
import Proposal from "./Proposal";

export const metadata: Metadata = { title: "Proposal Builder | Astral Admin", robots: { index: false, follow: false } };

export default function ProposalPage() {
  return <Proposal />;
}
