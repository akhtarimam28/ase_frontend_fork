"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { RiArrowLeftLine, RiArrowRightLine, RiCameraLine, RiCheckLine, RiCompass3Line, RiMapPin2Line, RiSparkling2Line } from "@remixicon/react";
import { remember, toast } from "../../components/ui";
import { askCopilot } from "../../components/CopilotDrawer";
import { loadPricing, pricingSnapshot } from "../../pricing/load";
import * as calc from "../../../lib/solar/calc";

type Survey = {
  gps?: { lat: number; lng: number; at: string };
  roofType: string; lengthM: number; widthM: number; areaSqft: number; tiltDeg: number; azimuthDeg: number; shadePct: number; flush: boolean;
  sanctionedKw: number; phase: 1 | 3; meter: string; earthingSpot: string; dcRunM: number; acRunM: number;
  monthlyUnits: number; backupHours: number; criticalLoadKw: number; systemType: "ongrid" | "hybrid" | "offgrid"; notes: string;
};
const STEPS = ["Arrive", "Roof", "Electrical", "Load & backup", "Photos", "Result"];
const blank: Survey = { roofType: "RCC flat", lengthM: 10, widthM: 6, areaSqft: 0, tiltDeg: 23, azimuthDeg: 180, shadePct: 0, flush: false, sanctionedKw: 5, phase: 1, meter: "Single phase digital", earthingSpot: "", dcRunM: 15, acRunM: 10, monthlyUnits: 400, backupHours: 4, criticalLoadKw: 1.5, systemType: "hybrid", notes: "" };

async function shrink(file: File, max = 1280, quality = 0.7): Promise<string> {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * scale);
  c.height = Math.round(img.height * scale);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", quality);
}

export default function SiteVisit() {
  const { id } = useParams<{ id: string }>();
  const key = `astral-site-${id}`;
  const [step, setStep] = useState(0);
  const [s, setS] = useState<Survey>(blank);
  const [lead, setLead] = useState<{ name: string; phone: string; address?: string; city?: string; siteSurvey?: Survey } | null>(null);
  const [photos, setPhotos] = useState<{ _id: string; url: string; caption?: string }[]>([]);
  const [prices, setPrices] = useState<calc.PriceRow[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore draft / price list after mount
    setPrices(pricingSnapshot(loadPricing()).lines.flatMap((l) => l.rows.map((r) => ({ ...r, line: l.label, gst: l.gst }))));
    fetch(`/api/leads/${id}`, { credentials: "same-origin" }).then((r) => r.json()).then((d) => {
      if (!d.lead) return;
      setLead(d.lead);
      setS({ ...blank, ...(d.lead.siteSurvey ?? {}), ...remember.get<Partial<Survey>>(key, {}), monthlyUnits: d.lead.siteSurvey?.monthlyUnits ?? d.lead.monthlyUnits ?? blank.monthlyUnits });
    }).catch(() => {});
    fetch(`/api/leads/${id}/photos`, { credentials: "same-origin" }).then((r) => r.json()).then((d) => setPhotos(d.photos ?? [])).catch(() => {});
  }, [id, key]);

  const set = <K extends keyof Survey>(k: K, v: Survey[K]) => setS((x) => {
    const next = { ...x, [k]: v };
    remember.set(key, next); // offline-tolerant draft
    return next;
  });

  const r = useMemo(() => {
    const layout = s.areaSqft ? null : calc.roofLayout({ roofLengthM: s.lengthM, roofWidthM: s.widthM, tiltDeg: s.tiltDeg, flush: s.flush });
    const area = s.areaSqft ? calc.roofToKw({ areaSqft: s.areaSqft }) : null;
    const roofKw = layout?.kwp ?? (area && "max_kw" in area ? Number(area.max_kw) : 0);
    const billKw = Math.ceil((s.monthlyUnits / (4.2 * 30)) * 2) / 2;
    const kw = Math.max(1, Math.min(roofKw || billKw, billKw, s.sanctionedKw || billKw));
    const inverterKw = [3, 3.6, 5, 6, 8, 10, 12, 15, 20, 25, 30].find((x) => x >= kw) ?? kw;
    const orient = calc.tiltOrientation({ tiltDeg: s.tiltDeg, azimuthDeg: s.azimuthDeg, shadePct: s.shadePct });
    const bom = calc.buildBom({ kw: inverterKw, systemType: s.systemType, phase: s.phase, batteryKwh: s.systemType === "ongrid" ? undefined : Math.max(5.12, s.criticalLoadKw * s.backupHours * 1.1), prices });
    const strings = calc.stringSizing({ modules: bom.modules });
    const dc = calc.cableSizing({ current: 13.54, lengthM: s.dcRunM, system: "dc", voltage: strings.recommended ? strings.recommended.vmpHot : 220 });
    const ac = calc.cableSizing({ current: (inverterKw * 1000) / (s.phase === 1 ? 230 : 415 * 1.732), lengthM: s.acRunM, system: s.phase === 1 ? "ac1" : "ac3" });
    return { layout, roofKw, billKw, kw: inverterKw, orient, bom, strings, dc, ac, rows: calc.rowSpacing({ tiltDeg: s.tiltDeg }) };
  }, [s, prices]);

  function gps() {
    navigator.geolocation?.getCurrentPosition((p) => { set("gps", { lat: p.coords.latitude, lng: p.coords.longitude, at: new Date().toISOString() }); toast("Location saved"); }, () => toast("Location permission denied", "error"), { enableHighAccuracy: true, timeout: 15000 });
  }
  function compass() {
    const on = (e: DeviceOrientationEvent & { webkitCompassHeading?: number }) => {
      const h = e.webkitCompassHeading ?? (e.alpha !== null ? 360 - e.alpha : null);
      if (h !== null && h !== undefined) { set("azimuthDeg", Math.round(h)); toast(`Facing ${Math.round(h)}°`); }
      window.removeEventListener("deviceorientation", on as EventListener);
    };
    window.addEventListener("deviceorientation", on as EventListener);
    setTimeout(() => window.removeEventListener("deviceorientation", on as EventListener), 4000);
  }
  async function addPhoto(files: FileList | null) {
    for (const f of Array.from(files ?? []).slice(0, 12 - photos.length)) {
      try {
        const data = await shrink(f);
        const res = await fetch(`/api/leads/${id}/photos`, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ data, mime: "image/jpeg", caption: STEPS[step] }) });
        const d = await res.json();
        if (!res.ok) throw new Error(d.error ?? "Upload failed");
        setPhotos((p) => [{ _id: d.photo._id, url: data }, ...p]);
      } catch (e) {
        toast((e as Error).message, "error");
      }
    }
  }
  async function saveSurvey() {
    setSaving(true);
    try {
      const body = { siteSurvey: { ...s, result: { kw: r.kw, modules: r.bom.modules, strings: r.bom.strings, dcCable: r.dc.recommended_sqmm, acCable: r.ac.recommended_sqmm, lossPct: r.orient.estimated_loss_pct } }, roofArea: s.areaSqft || Math.round(s.lengthM * s.widthM * 10.764), requiredKW: r.kw, systemType: s.systemType, connectionType: s.phase === 1 ? "1-phase" : "3-phase", ...(s.gps ? { location: { lat: s.gps.lat, lng: s.gps.lng, mapsUrl: `https://www.google.com/maps?q=${s.gps.lat},${s.gps.lng}` } } : {}) };
      const res = await fetch(`/api/leads/${id}`, { method: "PATCH", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "Save failed");
      await fetch(`/api/leads/${id}/paperwork`, { method: "PATCH", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: "site_survey", done: true }) });
      remember.set(key, null);
      toast("Survey saved to the lead");
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setSaving(false);
    }
  }

  const field = "mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-3 text-base outline-none focus:border-brand-red";
  // Plain function (not a component) so inputs keep focus while typing.
  const N = ({ k, label, step: st = 1 }: { k: keyof Survey; label: string; step?: number }) => (
    <label className="block text-sm text-muted">{label}<input type="number" inputMode="decimal" step={st} value={String(s[k] ?? "")} onChange={(e) => set(k, Number(e.target.value) as never)} className={field} /></label>
  );

  return (
    <div className="mx-auto min-h-screen max-w-xl px-4 pb-32 pt-4">
      <div className="flex items-center justify-between">
        <Link href={`/admin/crm/leads/${id}`} className="flex items-center gap-1 text-sm text-muted"><RiArrowLeftLine className="h-4 w-4" /> Lead</Link>
        <span className="text-xs text-muted">Step {step + 1}/{STEPS.length}</span>
      </div>
      <h1 className="mt-2 font-display text-2xl font-medium text-foreground">Site visit · {lead?.name ?? "…"}</h1>
      <p className="text-sm text-muted">{[lead?.address, lead?.city].filter(Boolean).join(", ")}</p>
      <div className="mt-3 flex gap-1">{STEPS.map((x, i) => <button key={x} type="button" onClick={() => setStep(i)} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-brand-red" : "bg-black/10"}`} aria-label={x} />)}</div>
      <h2 className="mt-5 font-display text-xl font-medium">{STEPS[step]}</h2>

      <div className="mt-3 space-y-3">
        {step === 0 && (
          <>
            <button type="button" onClick={gps} className="flex w-full items-center justify-center gap-2 rounded-xl bg-foreground py-4 text-base font-medium text-white"><RiMapPin2Line className="h-5 w-5" /> {s.gps ? "Update site location" : "I'm at the site — save GPS"}</button>
            {s.gps && <p className="text-sm text-green-700">✓ {s.gps.lat.toFixed(5)}, {s.gps.lng.toFixed(5)} · <a className="underline" href={`https://www.google.com/maps?q=${s.gps.lat},${s.gps.lng}`} target="_blank" rel="noopener noreferrer">map</a></p>}
            <label className="block text-sm text-muted">System type<select value={s.systemType} onChange={(e) => set("systemType", e.target.value as Survey["systemType"])} className={field}><option value="ongrid">On-grid</option><option value="hybrid">Hybrid (backup)</option><option value="offgrid">Off-grid</option></select></label>
            {lead?.phone && <a href={`tel:+91${lead.phone.replace(/\D/g, "").slice(-10)}`} className="block rounded-xl border border-black/10 py-3 text-center text-sm">Call client</a>}
          </>
        )}
        {step === 1 && (
          <>
            <label className="block text-sm text-muted">Roof type<select value={s.roofType} onChange={(e) => { set("roofType", e.target.value); set("flush", /tin|sheet|shed/i.test(e.target.value)); }} className={field}>{["RCC flat", "Tin / metal sheet", "Asbestos", "Ground mount", "Sloped tile"].map((x) => <option key={x}>{x}</option>)}</select></label>
            <div className="grid grid-cols-2 gap-3">{N({ k: "lengthM", label: "Length E–W (m)", step: 0.1 })}{N({ k: "widthM", label: "Depth N–S (m)", step: 0.1 })}</div>
            {N({ k: "areaSqft", label: "…or shadow-free area (sq.ft) — overrides L×W" })}
            <div className="grid grid-cols-2 gap-3">{N({ k: "tiltDeg", label: "Tilt °" })}<div>{N({ k: "azimuthDeg", label: "Facing ° (180 = south)" })}<button type="button" onClick={compass} className="mt-1 flex items-center gap-1 text-xs text-brand-red"><RiCompass3Line className="h-3.5 w-3.5" /> Use phone compass</button></div></div>
            {N({ k: "shadePct", label: "Shade % (trees, tanks, buildings)" })}
            <p className="rounded-xl bg-surface-warm px-3 py-2 text-sm">Roof fits <b>{r.roofKw} kWp</b>{r.layout ? ` (${r.layout.modules} modules, ${r.layout.rows} rows, pitch ${r.rows.row_pitch_m} m)` : ""} · loss {r.orient.estimated_loss_pct}% ({r.orient.verdict})</p>
          </>
        )}
        {step === 2 && (
          <>
            <div className="grid grid-cols-2 gap-3">{N({ k: "sanctionedKw", label: "Sanctioned load kW", step: 0.5 })}<label className="block text-sm text-muted">Phase<select value={s.phase} onChange={(e) => set("phase", Number(e.target.value) as 1 | 3)} className={field}><option value={1}>Single</option><option value={3}>Three</option></select></label></div>
            <label className="block text-sm text-muted">Meter<input value={s.meter} onChange={(e) => set("meter", e.target.value)} className={field} /></label>
            <label className="block text-sm text-muted">Earthing pit location<input value={s.earthingSpot} onChange={(e) => set("earthingSpot", e.target.value)} placeholder="e.g. garden, north-east corner" className={field} /></label>
            <div className="grid grid-cols-2 gap-3">{N({ k: "dcRunM", label: "Roof → inverter (m)" })}{N({ k: "acRunM", label: "Inverter → DB (m)" })}</div>
            <p className="rounded-xl bg-surface-warm px-3 py-2 text-sm">DC cable <b>{r.dc.recommended_sqmm} sq.mm</b> ({r.dc.voltage_drop_pct}% drop) · AC cable <b>{r.ac.recommended_sqmm} sq.mm</b> ({r.ac.voltage_drop_pct}% drop)</p>
          </>
        )}
        {step === 3 && (
          <>
            {N({ k: "monthlyUnits", label: "Monthly units (from bill)" })}
            {s.systemType !== "ongrid" && <div className="grid grid-cols-2 gap-3">{N({ k: "criticalLoadKw", label: "Backup load kW", step: 0.1 })}{N({ k: "backupHours", label: "Backup hours" })}</div>}
            <label className="block text-sm text-muted">Notes<textarea value={s.notes} onChange={(e) => set("notes", e.target.value)} rows={3} className={field} placeholder="Client concerns, access, ladder, parapet height…" /></label>
          </>
        )}
        {step === 4 && (
          <>
            <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-foreground py-4 text-base font-medium text-white">
              <RiCameraLine className="h-5 w-5" /> Take / add photos ({photos.length}/12)
              <input type="file" accept="image/*" capture="environment" multiple className="hidden" onChange={(e) => addPhoto(e.target.files)} />
            </label>
            <p className="text-xs text-muted">Roof, shadow sources, meter, DB, earthing spot, cable route. Photos are compressed before upload.</p>
            <div className="grid grid-cols-3 gap-2">{photos.map((p) => /* eslint-disable-next-line @next/next/no-img-element -- base64 site photos */ <img key={p._id} src={p.url} alt={p.caption ?? "site photo"} className="aspect-square w-full rounded-lg object-cover" />)}</div>
          </>
        )}
        {step === 5 && (
          <>
            <div className="rounded-2xl border border-brand-red/30 bg-white p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-muted">Recommended</p>
              <p className="font-display text-3xl font-medium">{r.kw} kW {s.systemType}</p>
              <p className="text-sm text-muted">Bill needs {r.billKw} kW · roof fits {r.roofKw} kWp · sanctioned {s.sanctionedKw} kW</p>
              <ul className="mt-3 space-y-1 text-sm">
                <li>{r.bom.modules} × Vikram 600 Wp · strings {r.bom.strings}</li>
                <li>DC {r.dc.recommended_sqmm} sq.mm · AC {r.ac.recommended_sqmm} sq.mm · row pitch {r.rows.row_pitch_m} m</li>
                {r.bom.combo_warranty && <li className={r.bom.combo_warranty.startsWith("10") ? "text-green-700" : "text-amber-800"}>{r.bom.combo_warranty}</li>}
                <li>Client price (priced lines): <b>{r.bom.client_incl_gst ? `₹${r.bom.client_incl_gst.toLocaleString("en-IN")}` : "—"}</b> incl. GST{r.bom.missing_rates.length ? ` · ${r.bom.missing_rates.length} rates missing` : ""}</li>
              </ul>
            </div>
            <button type="button" disabled={saving} onClick={saveSurvey} className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red py-4 text-base font-medium text-white disabled:opacity-60"><RiCheckLine className="h-5 w-5" /> Save survey to lead</button>
            <button type="button" onClick={() => askCopilot(`Lead ${lead?.name} (id ${id}, ${lead?.phone}) ka site survey ho gaya: ${r.kw} kW ${s.systemType}, phase ${s.phase}, ${r.bom.modules} modules, battery ${s.systemType === "ongrid" ? "none" : `${Math.max(5.12, s.criticalLoadKw * s.backupHours * 1.1).toFixed(1)} kWh`}, address ${[lead?.address, lead?.city].filter(Boolean).join(", ")}. Pura kaam karo: BOM, quotation, SLD, kal 11 baje follow-up reminder aur client ke liye WhatsApp message.`)} className="flex w-full items-center justify-center gap-2 rounded-xl bg-foreground py-4 text-base font-medium text-white"><RiSparkling2Line className="h-5 w-5" /> Create quote + SLD + reminder (AI)</button>
            <Link href={`/admin/proposal?name=${encodeURIComponent(lead?.name ?? "")}&phone=${encodeURIComponent(lead?.phone ?? "")}&lead=${id}&kw=${r.kw}`} className="block rounded-xl border border-black/10 py-3 text-center text-sm">Open proposal builder (2–3 options)</Link>
          </>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/95 p-3 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-xl gap-2">
          <button type="button" disabled={step === 0} onClick={() => setStep((x) => x - 1)} className="flex-1 rounded-xl border border-black/10 py-3 text-sm disabled:opacity-40"><RiArrowLeftLine className="mr-1 inline h-4 w-4" />Back</button>
          <button type="button" disabled={step === STEPS.length - 1} onClick={() => setStep((x) => x + 1)} className="flex-[2] rounded-xl bg-brand-red py-3 text-sm font-medium text-white disabled:opacity-40">Next<RiArrowRightLine className="ml-1 inline h-4 w-4" /></button>
        </div>
      </div>
      <div className="mt-6 hidden gap-2 md:flex">
        <button type="button" disabled={step === 0} onClick={() => setStep((x) => x - 1)} className="rounded-xl border border-black/10 px-5 py-3 text-sm disabled:opacity-40">Back</button>
        <button type="button" disabled={step === STEPS.length - 1} onClick={() => setStep((x) => x + 1)} className="rounded-xl bg-brand-red px-6 py-3 text-sm font-medium text-white disabled:opacity-40">Next</button>
      </div>
    </div>
  );
}
