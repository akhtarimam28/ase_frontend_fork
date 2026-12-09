"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { api } from "../lib/api";
import { btnPrimary, card, inputCls, labelCls } from "../lib/constants";
import { ErrorText } from "../components/ui";

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api("/auth/login", { body: { email, password } });
      // Back to the page that sent us here; only same-site /admin paths (no open redirect).
      const next = search.get("next") ?? "";
      router.replace(/^\/admin(\/|$|\?)/.test(next) && !next.startsWith("//") && !next.startsWith("/admin/crm/login") ? next : "/admin");
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={submit} className={`${card} w-full max-w-sm space-y-4 p-8`}>
        <div>
          <div className="text-sm font-medium uppercase tracking-[0.12em] text-foreground">Astral Solar</div>
          <h1 className="font-display text-2xl font-medium text-brand-red">CRM Login</h1>
        </div>
        <ErrorText error={error} />
        <div>
          <label className={labelCls}>Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} autoFocus />
        </div>
        <div>
          <label className={labelCls}>Password</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
        </div>
        <button type="submit" disabled={busy} className={`${btnPrimary} w-full`}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
