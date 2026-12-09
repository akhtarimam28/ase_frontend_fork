import type { Metadata } from "next";
import { Suspense } from "react";
import AdminHeader from "./components/AdminHeader";
import AuthGate from "./components/AuthGate";
import CommandPalette from "./components/CommandPalette";
import CopilotDrawer from "./components/CopilotDrawer";
import Dock from "./components/Dock";
import { Toaster } from "./components/ui";

// Private back office: never index or follow, overriding the public site's defaults.
export const metadata: Metadata = {
  title: { absolute: "Admin | Astral Solar" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

// Shared admin chrome, styled like the public site's header, plus the Ctrl+K palette and toasts.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center text-sm text-muted">Checking login…</div>}>
    <AuthGate>
      <div className="flex min-h-svh flex-col bg-surface">
        <AdminHeader />
        <div className="flex-1 md:pb-24">{children}</div>
        <CommandPalette />
        <CopilotDrawer />
        <Dock />
        <Toaster />
      </div>
    </AuthGate>
    </Suspense>
  );
}
