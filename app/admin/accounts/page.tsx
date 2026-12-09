import type { Metadata } from "next";
import Accounts from "./Accounts";

export const metadata: Metadata = { title: "Accounting & GST | Astral Admin", robots: { index: false, follow: false } };

export default function AccountsPage() {
  return <Accounts />;
}
