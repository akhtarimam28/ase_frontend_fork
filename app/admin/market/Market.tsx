"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { RiAddLine, RiDeleteBinLine, RiRefreshLine, RiSearchEyeLine } from "@remixicon/react";
import AdminHero from "../components/AdminHero";
import { Sparkline } from "../components/charts";
import { EmptyState, Skeleton, toast } from "../components/ui";
import Markdown from "../assistant/Markdown";

type Item = { _id: string; item: string; unit?: string; ourCost?: number; ourClient?: number; points: { at: string; min: number; max: number; avg: number; sources: string[]; note?: string }[] };
const DIGESTS = [["news", "Solar news"], ["policy", "Subsidy & net metering"], ["tenders", "Tenders"], ["prices", "Price trend"]] as const;
const inr = (n?: number) => (n ? `₹${Math.round(n).toLocaleString("en-IN")}` : "—");
const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };

export default function Market() {
  const [tab, setTab] = useState<(typeof DIGESTS)[number][0]>("news");
  const [digest, setDigest] = useState<Record<string, { findings?: string; sources?: { url: string }[]; error?: string; cached?: boolean } | "loading">>({});
  const [items, setItems] = useState<Item[] | null>(null);
  const [authed, setAuthed] = useState(true);
  const [form, setForm] = useState({ item: "", ourCost: "", ourClient: "" });
  const [checking, setChecking] = useState<string | null>(null);

  const loadItems = useCallback(() => {
    fetch("/api/market", { credentials: "same-origin" }).then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => setItems(d.items)).catch(() => (setAuthed(false), setItems([])));
  }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load
    loadItems();
  }, [loadItems]);

  async function loadDigest(k: string) {
    setDigest((d) => ({ ...d, [k]: "loading" }));
    const r = await fetch(`/api/market-intel?kind=${k}`, { credentials: "same-origin" });
    const d = await r.json().catch(() => ({ error: "Failed" }));
    setDigest((x) => ({ ...x, [k]: r.ok ? d : { error: d.error ?? "Failed" } }));
  }
  const dg = digest[tab];

  async function addItem(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/market", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ item: form.item, ourCost: Number(form.ourCost) || undefined, ourClient: Number(form.ourClient) || undefined }) });
    if (!r.ok) return toast("Could not add", "error");
    setForm({ item: "", ourCost: "", ourClient: "" });
    loadItems();
  }
  async function check(it: Item) {
    setChecking(it._id);
    try {
      const r = await fetch("/api/market-intel", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: it._id, item: it.item }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error ?? "Check failed");
      toast(d.saved ? `Market avg ${inr(d.avg)} (${inr(d.min)}–${inr(d.max)})` : d.note ?? "No reliable numbers found", d.saved ? "success" : "info");
      loadItems();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setChecking(null);
    }
  }

  return (
    <div className="min-h-screen pb-16">
      <AdminHero eyebrow="Sales · Market intelligence" title="Market intelligence" subtitle="Solar news, subsidy & net-metering changes, tenders and live market prices — every point with its source." image="/hero/plant-3.webp" />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:px-8">
        <section className="min-w-0 rounded-2xl border border-black/5 bg-white p-5">
          <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1">
            {DIGESTS.map(([k, l]) => <button key={k} type="button" onClick={() => setTab(k)} className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm ${tab === k ? "bg-foreground text-white" : "bg-surface text-foreground/80"}`}>{l}</button>)}
          </div>
          <div className="mt-4">
            {!dg ? (
              <button type="button" onClick={() => loadDigest(tab)} className="flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-medium text-white"><RiSearchEyeLine className="h-4 w-4" /> Research now (live web, ~30 s)</button>
            ) : dg === "loading" ? (
              <div className="space-y-2"><Skeleton className="h-5 w-3/4" /><Skeleton className="h-5 w-2/3" /><Skeleton className="h-5 w-4/5" /><p className="text-xs text-muted">Searching the web…</p></div>
            ) : dg.error ? (
              <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800">⚠ {dg.error} <button type="button" onClick={() => loadDigest(tab)} className="ml-2 underline">Retry</button></p>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-muted"><span>{dg.cached ? "Cached (refreshes every few hours)" : "Fresh"}</span><button type="button" onClick={() => loadDigest(tab)} className="flex items-center gap-1 hover:text-brand-red"><RiRefreshLine className="h-3.5 w-3.5" /> Refresh</button></div>
                <div className="mt-2"><Markdown text={dg.findings ?? ""} /></div>
                {!!dg.sources?.length && <div className="mt-3 flex flex-wrap gap-1.5 border-t border-black/5 pt-3">{dg.sources.map((s, i) => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-black/10 px-2.5 py-1 text-xs text-muted hover:text-brand-red">{i + 1}. {host(s.url)}</a>)}</div>}
              </>
            )}
          </div>
          <p className="mt-4 text-[11px] text-muted">AI-summarised from the linked sources — open the source before acting on any rule or amount.</p>
        </section>

        <section className="min-w-0 space-y-4">
          <div className="rounded-2xl border border-black/5 bg-white p-5">
            <p className="font-display text-xl font-medium">Price tracker</p>
            <p className="text-sm text-muted">Track market rates vs your cost & client price.</p>
            {!authed ? (
              <p className="mt-3 text-sm">Log in to track prices. <Link href="/admin/crm/login" className="text-brand-red underline">Log in</Link></p>
            ) : (
              <form onSubmit={addItem} className="mt-3 grid grid-cols-2 gap-2">
                <input required value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })} placeholder="Item, e.g. Deye 5 kW hybrid inverter" className="col-span-2 rounded-lg border border-black/10 px-3 py-2 text-sm" />
                <input type="number" value={form.ourCost} onChange={(e) => setForm({ ...form, ourCost: e.target.value })} placeholder="Our cost ₹" className="rounded-lg border border-black/10 px-3 py-2 text-sm" />
                <input type="number" value={form.ourClient} onChange={(e) => setForm({ ...form, ourClient: e.target.value })} placeholder="Our client price ₹" className="rounded-lg border border-black/10 px-3 py-2 text-sm" />
                <button type="submit" className="col-span-2 flex items-center justify-center gap-1 rounded-lg bg-foreground px-3 py-2 text-sm font-medium text-white"><RiAddLine className="h-4 w-4" /> Track item</button>
              </form>
            )}
          </div>
          {items === null ? <Skeleton className="h-32" /> : items.length === 0 ? (
            authed && <EmptyState title="No tracked items yet" hint="Add a product or a system size to watch its market price." />
          ) : (
            items.map((it) => {
              const last = it.points[it.points.length - 1];
              const room = last && it.ourClient ? Math.round(((last.avg - it.ourClient) / last.avg) * 100) : null;
              return (
                <div key={it._id} className="rounded-2xl border border-black/5 bg-white p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium text-foreground">{it.item}</p>
                    <button type="button" aria-label="Remove" onClick={() => fetch(`/api/market/${it._id}`, { method: "DELETE", credentials: "same-origin" }).then(loadItems)} className="text-muted hover:text-red-600"><RiDeleteBinLine className="h-4 w-4" /></button>
                  </div>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <div className="text-sm">
                      <p>Market: <b>{last ? `${inr(last.min)} – ${inr(last.max)}` : "not checked"}</b>{last ? ` · avg ${inr(last.avg)}` : ""}</p>
                      <p className="text-xs text-muted">Our cost {inr(it.ourCost)} · client {inr(it.ourClient)}{room !== null ? ` · we are ${Math.abs(room)}% ${room >= 0 ? "below" : "above"} market avg` : ""}</p>
                    </div>
                    <Sparkline data={it.points.map((p) => p.avg)} />
                  </div>
                  {last?.sources?.length ? <p className="mt-1 truncate text-[11px] text-muted">Sources: {last.sources.slice(0, 3).map(host).join(", ")} · {new Date(last.at).toLocaleDateString("en-IN")}</p> : null}
                  <button type="button" disabled={checking === it._id} onClick={() => check(it)} className="mt-2 flex items-center gap-1 rounded-lg border border-black/10 px-3 py-1.5 text-xs hover:border-brand-red disabled:opacity-60"><RiRefreshLine className={`h-3.5 w-3.5 ${checking === it._id ? "animate-spin" : ""}`} /> {checking === it._id ? "Checking…" : "Check price now"}</button>
                </div>
              );
            })
          )}
        </section>
      </div>
    </div>
  );
}
