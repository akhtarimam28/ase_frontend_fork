"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

// Client-side half of the /admin login guard (the server half is proxy.ts). Nothing under /admin renders
// until /auth/me confirms the session; an expired or invalid cookie sends the user to the login page.
export type AdminUser = { _id: string; name: string; email: string; role: string };
const LOGIN = "/admin/crm/login";
const PUBLIC = new Set([LOGIN]);
const Ctx = createContext<{ user: AdminUser | null; logout: () => Promise<void> }>({ user: null, logout: async () => {} });
export const useAdminUser = () => useContext(Ctx);

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const onLogin = PUBLIC.has(pathname);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [state, setState] = useState<"checking" | "ok" | "out">("checking");

  useEffect(() => {
    if (onLogin) return;
    let live = true;
    fetch("/api/auth/me", { credentials: "same-origin" })
      .then(async (r) => {
        if (!live) return;
        if (r.ok) {
          setUser((await r.json()).user);
          setState("ok");
        } else if (r.status === 401) {
          setState("out");
          // Clear the stale/expired cookie first, otherwise proxy.ts would keep treating us as logged in.
          await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }).catch(() => {});
          router.replace(`${LOGIN}?next=${encodeURIComponent(pathname)}`);
        } else setState("ok"); // backend hiccup: pages still need the API, which re-checks every call
      })
      .catch(() => live && setState("ok"));
    return () => {
      live = false;
    };
  }, [onLogin, pathname, router]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }).catch(() => {});
    setUser(null);
    router.replace(LOGIN);
  }

  if (!onLogin && state !== "ok")
    return <div className="flex min-h-[60vh] items-center justify-center text-sm text-muted">{state === "out" ? "Redirecting to login…" : "Checking login…"}</div>;
  return <Ctx.Provider value={{ user: onLogin ? null : user, logout }}>{children}</Ctx.Provider>;
}
