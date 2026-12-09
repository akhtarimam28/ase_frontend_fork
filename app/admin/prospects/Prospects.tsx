"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RiExternalLinkLine, RiPhoneLine, RiSearchLine, RiUserAddLine, RiWhatsappLine } from "@remixicon/react";
import AdminHero from "../components/AdminHero";
import { EmptyState, toast } from "../components/ui";
import { PROSPECT_TYPES, gmapsLink, type Prospect, type TypeId } from "../../lib/solar/prospects";

const TIER = { Hot: "bg-red-100 text-red-700", Warm: "bg-amber-100 text-amber-800", Cold: "bg-sky-100 text-sky-700" };
type Saved = { _id: string; osmId?: string; name: string; status: string; lead?: string };

export default function Prospects() {
  const [q, setQ] = useState("Ranchi");
  const [radius, setRadius] = useState(5);
  const [types, setTypes] = useState<TypeId[]>(["factory", "warehouse", "hospital", "hotel", "school", "mall"]);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<{ place: { label: string }; prospects: Prospect[]; source: string } | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<Saved[]>([]);
  const [filter, setFilter] = useState<"all" | "Hot" | "Warm" | "phone">("all");
  const [phones, setPhones] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/prospects", { credentials: "same-origin" }).then((r) => (r.ok ? r.json() : null)).then((d) => d && setSaved(d.prospects)).catch(() => {});
  }, []);

  async function search(e?: React.FormEvent) {
    e?.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await fetch(`/api/prospect-search?q=${encodeURIComponent(q)}&radius=${radius}&types=${types.join(",")}`, { credentials: "same-origin" });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error ?? "Search failed");
      setRes(d);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function addAsLead(p: Prospect) {
    const phone = p.mobile ?? phones[p.id] ?? p.phone?.replace(/\D/g, "");
    try {
      const s = await fetch("/api/prospects", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ osmId: p.id, name: p.name, type: p.type, phone: p.mobile ?? p.phone, website: p.website, address: p.addr, city: p.city, lat: p.lat, lng: p.lon, roofAreaSqm: p.roofM2, estKw: p.estKw, score: p.score, tier: p.tier }) }).then((r) => r.json());
      if (!s.prospect) throw new Error(s.error ?? "Could not save");
      const c = await fetch(`/api/prospects/${s.prospect._id}/convert`, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(phone ? { phone } : {}) });
      const d = await c.json();
      if (!c.ok) throw new Error(d.error ?? "Could not convert");
      setSaved((xs) => [...xs.filter((x) => x._id !== d.prospect._id), d.prospect]);
      toast(`Lead created — ${d.lead.leadNo ?? d.lead.name}`);
    } catch (err) {
      toast((err as Error).message, "error");
    }
  }

  const list = (res?.prospects ?? []).filter((p) => filter === "all" || (filter === "phone" ? Boolean(p.mobile || p.phone) : p.tier === filter));
  const isSaved = (p: Prospect) => saved.find((s) => s.osmId === p.id);

  return (
    <div className="min-h-screen pb-16">
      <AdminHero eyebrow="Sales · Prospect finder" title="Find solar prospects" subtitle="Factories, warehouses, hospitals, hotels, schools and more near any city or pincode — scored by roof size and contact info, from OpenStreetMap." image="/services/industrial-solar-solutions.webp" />
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <form onSubmit={search} className="rounded-2xl border border-black/5 bg-white p-4">
          <div className="flex flex-wrap gap-2">
            <label className="flex min-w-[14rem] flex-1 items-center gap-2 rounded-xl bg-surface px-3">
              <RiSearchLine className="h-4 w-4 text-muted" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="City, area, pincode or lat,lon" className="h-11 flex-1 bg-transparent text-sm outline-none" />
            </label>
            <select value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="rounded-xl border border-black/10 px-3 text-sm">{[2, 3, 5, 8, 10, 15].map((r) => <option key={r} value={r}>{r} km radius</option>)}</select>
            <button type="submit" disabled={busy || !types.length} className="rounded-xl bg-brand-red px-5 text-sm font-medium text-white disabled:opacity-60">{busy ? "Searching…" : "Find prospects"}</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {PROSPECT_TYPES.map((t) => (
              <button key={t.id} type="button" onClick={() => setTypes((xs) => (xs.includes(t.id) ? xs.filter((x) => x !== t.id) : [...xs, t.id]))} className={`rounded-full px-3 py-1.5 text-xs ${types.includes(t.id) ? "bg-foreground text-white" : "bg-surface text-foreground/80"}`}>{t.emoji} {t.label}</button>
            ))}
          </div>
        </form>
        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}{/log in/i.test(error) && <Link href="/admin/crm/login" className="ml-2 underline">Log in</Link>}</p>}
        {!res ? (
          <EmptyState title="Search an area to find businesses" hint="Free OpenStreetMap data — some businesses may be missing or have no phone; Google Maps link is one click away for each." />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-muted"><b className="text-foreground">{res.prospects.length}</b> businesses near {res.place.label}{res.source === "cache" ? " (cached)" : ""}</p>
              <div className="flex gap-1.5">{(["all", "Hot", "Warm", "phone"] as const).map((f) => <button key={f} type="button" onClick={() => setFilter(f)} className={`rounded-full px-3 py-1.5 text-xs ${filter === f ? "bg-foreground text-white" : "bg-white"}`}>{f === "phone" ? "Has phone" : f === "all" ? "All" : f}</button>)}</div>
            </div>
            <ul className="grid gap-3 md:grid-cols-2">
              {list.map((p) => {
                const s = isSaved(p);
                const t = PROSPECT_TYPES.find((x) => x.id === p.type)!;
                return (
                  <li key={p.id} className="rounded-2xl border border-black/5 bg-white p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display text-lg font-medium text-foreground">{t.emoji} {p.name}</p>
                        <p className="text-xs text-muted">{t.label}{p.addr ? ` · ${p.addr}` : ""}</p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${TIER[p.tier]}`}>{p.tier} · {p.score}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs">
                      {p.roofM2 && <span className="rounded-full bg-surface px-2 py-0.5">Roof ≈ {p.roofM2.toLocaleString("en-IN")} m²</span>}
                      {p.estKw && <span className="rounded-full bg-surface-warm px-2 py-0.5 text-brand-red">~{p.estKw} kW potential</span>}
                    </div>
                    <ul className="mt-2 list-disc pl-4 text-xs text-muted">{p.reasons.slice(0, 3).map((r) => <li key={r}>{r}</li>)}</ul>
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {p.mobile && <a href={`tel:+91${p.mobile}`} className="flex items-center gap-1 rounded-lg bg-foreground px-2.5 py-1.5 text-xs text-white"><RiPhoneLine className="h-3.5 w-3.5" /> {p.mobile}</a>}
                      {p.mobile && <a href={`https://wa.me/91${p.mobile}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-lg bg-green-600 px-2.5 py-1.5 text-xs text-white"><RiWhatsappLine className="h-3.5 w-3.5" /></a>}
                      {!p.mobile && p.phone && <a href={`tel:${p.phone.replace(/\s/g, "")}`} className="rounded-lg bg-surface px-2.5 py-1.5 text-xs">{p.phone}</a>}
                      <a href={gmapsLink(p)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-lg border border-black/10 px-2.5 py-1.5 text-xs">Google Maps <RiExternalLinkLine className="h-3 w-3" /></a>
                      {s?.lead ? (
                        <Link href={`/admin/crm/leads/${s.lead}`} className="ml-auto rounded-lg bg-green-50 px-2.5 py-1.5 text-xs font-medium text-green-700">✓ Lead added →</Link>
                      ) : (
                        <span className="ml-auto flex items-center gap-1.5">
                          {!p.mobile && <input value={phones[p.id] ?? ""} onChange={(e) => setPhones((x) => ({ ...x, [p.id]: e.target.value }))} placeholder="Phone (from Google)" className="w-32 rounded-lg border border-black/10 px-2 py-1.5 text-xs" />}
                          <button type="button" onClick={() => addAsLead(p)} className="flex items-center gap-1 rounded-lg bg-brand-red px-2.5 py-1.5 text-xs font-medium text-white"><RiUserAddLine className="h-3.5 w-3.5" /> Add as lead</button>
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs text-muted">Data © OpenStreetMap contributors (ODbL). Roof size comes from mapped building outlines; kW potential is a rough estimate — verify on site.</p>
          </>
        )}
      </div>
    </div>
  );
}
