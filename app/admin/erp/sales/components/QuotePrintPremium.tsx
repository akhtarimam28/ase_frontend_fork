"use client";

import QRCode from "qrcode";
import { Fragment, useEffect, useState } from "react";
import { inr2, type CompanySettings, type KV, type SalesDoc, type SectionId } from "../../lib/sales";
import { itemName } from "../../lib/quote";
import { QUOTE_TYPES, SECTION_LABELS, resolvePremium, sectionsFor, typeSubtitle } from "../../lib/quoteTypes";
import DatasheetPages from "./DatasheetPages";
import { tr } from "../../lib/quoteI18n";
import { PREMIUM_DEFAULTS, backupLabel, environment, generation, inr0, lakh, pumpOutput, roi, usableKwh } from "../../lib/premiumCalc";

// "Vrindavan" premium quotation (ref ASE/26-27/212, 213, 215): navy + gold A4, cover with at-a-glance tiles,
// then numbered sections picked by quote type (lib/quoteTypes.ts). Running header and "n / N" come from @page margin boxes.

const NAVY = "#0f1f3d";
const GOLD = "#b08a4a";
const CREAM = "#f7f3ec";

const ordinal = (n: number) => (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th");
function PDate({ iso }: { iso?: string | null }) {
  if (!iso) return null;
  const d = new Date(iso);
  return <>{d.getDate()}<sup>{ordinal(d.getDate())}</sup> {d.toLocaleString("en-IN", { month: "short" })} {d.getFullYear()}</>;
}
const plainDate = (iso?: string | null) => (iso ? new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");
const rs = (n: number) => `₹ ${inr2(n)}`;
const gstPct = (r: number) => `${Math.round(r * 1000) / 10}%`;

const label = "text-[10px] font-semibold uppercase tracking-[0.22em]";

function Tile({ title, value, sub }: { title: string; value: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="break-inside-avoid border-t-[3px] p-4" style={{ borderColor: GOLD, background: CREAM }}>
      <div className={label} style={{ color: GOLD }}>{title}</div>
      <div className="mt-1 text-[28px] font-light leading-tight" style={{ color: NAVY }}>{value}</div>
      {sub && <div className="mt-1 text-[11px] leading-snug text-slate-500">{sub}</div>}
    </div>
  );
}
const Tiles = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>{children}</div>
);

function Table({ head, rows, align, foot }: { head: React.ReactNode[]; rows: React.ReactNode[][]; align?: ("l" | "r" | "c")[]; foot?: React.ReactNode[] }) {
  const a = (i: number) => (align?.[i] === "r" ? "text-right" : align?.[i] === "c" ? "text-center" : "text-left");
  return (
    <table className="w-full border-collapse text-[12.5px]">
      <thead style={{ display: "table-header-group" }}>
        <tr style={{ background: NAVY, borderBottom: `3px solid ${GOLD}` }}>
          {head.map((h, i) => <th key={i} className={`px-3 py-2.5 ${label} ${a(i)}`} style={{ color: "#e7c98f" }}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="break-inside-avoid border-b" style={{ borderColor: "#e6dccb" }}>
            {r.map((c, j) => <td key={j} className={`px-3 py-2 align-top ${a(j)}`}>{c}</td>)}
          </tr>
        ))}
        {foot && (
          <tr className="break-inside-avoid border-b font-semibold" style={{ borderColor: "#e6dccb" }}>
            {foot.map((c, j) => <td key={j} className={`px-3 py-2 align-top ${a(j)}`}>{c}</td>)}
          </tr>
        )}
      </tbody>
    </table>
  );
}

function KVTable({ rows }: { rows: KV[] }) {
  return (
    <table className="w-full border-collapse text-[12.5px]">
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="break-inside-avoid border-b" style={{ borderColor: "#e6dccb" }}>
            <td className="w-[28%] px-3 py-2 align-top" style={{ color: NAVY }}>{r.k}</td>
            <td className="px-3 py-2 align-top text-slate-700">{r.v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Numbered({ rows }: { rows: { k?: string; v: string }[] }) {
  return (
    <ol className="space-y-2 text-[12.5px] text-slate-700">
      {rows.map((r, i) => (
        <li key={i} className="flex break-inside-avoid gap-3">
          <span className="w-6 shrink-0 font-serif" style={{ color: GOLD }}>{i + 1}.</span>
          <span>{r.k && <b className="mr-1.5 text-slate-900">{r.k}</b>}{r.v}</span>
        </li>
      ))}
    </ol>
  );
}

const Note = ({ children }: { children: React.ReactNode }) => <p className="mt-3 text-[11.5px] italic leading-relaxed text-slate-500">{children}</p>;

function Section({ no, title, children }: { no: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <div className="flex items-baseline gap-5 border-b pb-3" style={{ borderColor: GOLD, breakAfter: "avoid" }}>
        <span className="text-[34px] font-light leading-none" style={{ color: GOLD }}>{String(no).padStart(2, "0")}</span>
        <h2 className="text-[15px] font-bold uppercase tracking-[0.18em]" style={{ color: NAVY }}>{title}</h2>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Banner({ s }: { s: CompanySettings }) {
  const [broken, setBroken] = useState(false);
  if (broken)
    return (
      <div className="px-[14mm] py-6 text-white" style={{ background: NAVY, borderBottom: `4px solid ${GOLD}` }}>
        <div className="text-2xl font-bold uppercase tracking-wide">{s.companyName}</div>
        <div className="mt-1 text-xs">{[s.phone, s.address, s.website, s.email].filter(Boolean).join("  |  ")}</div>
      </div>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={s.letterheadUrl || "/letterhead.jpg"} alt={s.companyName} onError={() => setBroken(true)} className="block w-full" style={{ borderBottom: `3px solid ${GOLD}` }} />;
}

export default function QuotePrintPremium({ d, s }: { d: SalesDoc; s: CompanySettings }) {
  const L = d.quoteLayout ?? {};
  const P = resolvePremium(L);
  const qt = QUOTE_TYPES[L.quoteType ?? "hybrid"];
  const c = d.customer ?? {};
  const t = (x: string) => tr(L.lang, x);
  const subtitle = L.subtitle || typeSubtitle(L) || itemName(d.items[0] ?? { description: "" });
  const kwp = Number(P.kwp) || 0;
  const batt = Number(P.batteryKwh) || 0;
  const usableWh = usableKwh(batt) * 1000;
  const total = d.total;
  const gen = kwp ? generation({ kwp, yieldPerKwp: P.yieldPerKwp, tariff: P.tariff, escalation: P.escalation, degradation: P.degradation }) : null;
  const ret = gen ? roi(total, gen.rows) : null;
  const env = gen ? environment(gen.lifetimeUnits) : null;
  const tariff = P.tariff ?? PREMIUM_DEFAULTS.tariff;
  const yld = P.yieldPerKwp ?? PREMIUM_DEFAULTS.yieldPerKwp;
  const nm = P.netMetering ?? {};
  // Sections without data (no kWp → no generation/ROI, no battery → no backup) drop out so numbering stays continuous.
  const ids = sectionsFor(L).filter((id) => (["generation", "roi", "environment"].includes(id) ? Boolean(gen) : id === "backup" ? batt > 0 : id === "alternatives" ? Boolean(L.alternatives?.length) : true));
  const pkg = L.pricingMode === "package" || (P.gstMode ?? "7030") === "7030" && qt.system;
  const brands = [...new Set(d.items.map((i) => (i.specLines ?? []).concat(i.description.split("\n")).join(" ").match(/Make:\s*([A-Za-z][\w ]+?)(?:[|/,\n]|$)/)?.[1]?.trim()).filter(Boolean))].join(" · ") || "Vikram Solar · Deye · Polycab";

  // Section numbers follow the enabled list; text tokens can point at them.
  const no = (id: SectionId) => ids.indexOf(id) + 1;
  const fill = (t: string) =>
    t
      .replace("{roof}", kwp ? `${Math.round((kwp * 69) / 10) * 10}–${Math.round((kwp * 75) / 10) * 10}` : "—")
      .replace("{netmeter}", nm.included ? "Included — net-metering charges (registration, documentation, agreement, application, net-meter and testing) are covered in the project cost under Installation & Commissioning." : "Net-metering cost (application fees, net-meter, testing charges and any DISCOM-mandated equipment) is not included in this quotation and will be charged separately, as per actual.")
      .replace("{netmeterShort}", nm.included ? "Net-metering charges (registration, documentation, agreement) are included in the project cost, under Installation & Commissioning." : "Net-metering cost is not included in this quotation and will be charged separately, as per actual.")
      .replace("{total}", rs(total))
      .replace("{gstNo}", String(no("gst")).padStart(2, "0"))
      .replace("{valid}", plainDate(d.validTill))
      .replace("{brands}", brands);

  const [qr, setQr] = useState("");
  useEffect(() => {
    if (!s.bank?.upi) return;
    const payee = encodeURIComponent((s.bank.accountName || s.companyName).toUpperCase());
    QRCode.toDataURL(`upi://pay?pa=${encodeURIComponent(s.bank.upi)}&pn=${payee}&cu=INR`, { margin: 0, width: 240 }).then(setQr);
  }, [s.bank?.upi, s.bank?.accountName, s.companyName]);

  const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  const footer = esc([s.phone, s.website, s.email, s.address?.split("\n")[0]].filter(Boolean).join("  ·  ").toUpperCase());
  const pageCss = `
@media print {
  @page { size: A4; margin: 16mm 0 16mm 0;
    @top-left { content: "${esc(s.companyName.toUpperCase())}"; padding-left: 14mm; font: 9pt Inter, Arial, sans-serif; letter-spacing: .2em; color: ${NAVY}; border-bottom: 1px solid ${GOLD}; }
    @top-right { content: "QUOTATION · ${esc(subtitle.split("·")[0].trim().toUpperCase())}"; padding-right: 14mm; font: bold 8pt Inter, Arial, sans-serif; letter-spacing: .15em; color: ${GOLD}; border-bottom: 1px solid ${GOLD}; }
    @bottom-left { content: "${footer}"; padding-left: 14mm; font: 7pt Inter, Arial, sans-serif; letter-spacing: .12em; color: #64748b; border-top: 1px solid ${GOLD}; }
    @bottom-right { content: counter(page) " / " counter(pages); padding-right: 14mm; font: 10pt Georgia, serif; color: ${GOLD}; border-top: 1px solid ${GOLD}; }
  }
  @page :first { margin-top: 0; @top-left { content: none; border: 0 } @top-right { content: none; border: 0 } }
}`;

  const items = d.items;
  const qtyText = (i: SalesDoc["items"][number]) => `${i.qty} ${i.unit || (i.qty > 1 ? "Nos." : "No.")}`;
  const bosLines = items.flatMap((i) => {
    let group = "";
    return (i.subLines ?? []).filter((l) => l.text).map((l) => ({ group: (group = l.group || group), text: l.text, qty: l.qty || "As required" }));
  });

  const glance = qt.system
    ? [
        <Tile key="a" title="Solar capacity" value={kwp ? `${kwp} kWp` : "—"} sub={items[0] ? itemName(items[0]) : ""} />,
        <Tile key="b" title="Est. generation" value={gen ? `${(Math.round(gen.daily * 10) / 10).toString()} units` : "—"} sub={gen ? <>per day ({Math.round(yld / 365 * 10) / 10} units per kW) · ≈ {inr0(gen.monthly)} per month</> : null} />,
        batt ? <Tile key="c" title="Battery backup" value={`${batt} kWh`} sub={`${backupLabel(usableWh, 1000)} for a 1 kW home load`} /> : <Tile key="c" title="Year-1 savings" value={gen ? `₹ ${inr0(gen.year1Savings)}` : "—"} sub={`at ₹ ${tariff}/unit`} />,
        <Tile key="d" title="Payback" value={ret?.payback ? `${ret.payback.toFixed(1)} Yrs` : "—"} sub={ret ? `${lakh(ret.lifetimeSavings)} savings over 25 years` : null} />,
      ]
    : [
        <Tile key="a" title="Total (incl. GST)" value={`₹ ${inr0(total)}`} sub={d.amountInWords} />,
        <Tile key="b" title="Items" value={items.length} sub={items.map(itemName).slice(0, 2).join(", ")} />,
        <Tile key="c" title={P.warranty[0]?.k ?? "Warranty"} value={P.warranty[0]?.v ?? "—"} sub={P.warranty[0]?.x} />,
        <Tile key="d" title="Valid till" value={<PDate iso={d.validTill} />} sub="Prices subject to validity" />,
      ];

  const sections: Partial<Record<SectionId, () => React.ReactNode>> = {
    investment: () => (
      <>
        {pkg ? (
          <Table
            head={["Sl.", "Description", "Qty.", "Amount (incl. GST)"]}
            align={["l", "l", "c", "r"]}
            rows={[[
              <span key="n" style={{ color: GOLD }} className="font-semibold">01</span>,
              <div key="d"><div className="text-[13.5px] text-slate-900">{P.headline || `${subtitle.split("·")[0].trim()} — complete supply, installation & commissioning${nm.included ? " & net metering" : ""}`}</div><div className="mt-1 text-[11.5px] text-slate-500">Includes {items.map((i) => `${i.qty > 1 ? `${i.qty} ` : ""}${itemName(i)}`).join(", ")}.</div></div>,
              <b key="q" style={{ color: GOLD }}>{L.packageQty || "1 Set"}</b>,
              <span key="a" className="text-[15px]">{rs(total)}</span>,
            ]]}
          />
        ) : (
          <Table
            head={["Sl.", "Description", "Qty.", "Rate ₹", "Taxable ₹", "GST", "Amount ₹"]}
            align={["l", "l", "c", "r", "r", "c", "r"]}
            rows={items.map((i, n) => [
              <span key="n" style={{ color: GOLD }} className="font-semibold">{String(n + 1).padStart(2, "0")}</span>,
              <div key="d"><div className="text-slate-900">{itemName(i)}</div><div className="mt-0.5 whitespace-pre-line text-[11px] text-slate-500">{[...(i.specLines ?? []), ...i.description.split("\n").slice(i.title ? 0 : 1)].filter(Boolean).join("\n")}</div></div>,
              <b key="q" style={{ color: GOLD }}>{qtyText(i)}</b>,
              inr2(i.rate),
              inr2(i.taxable ?? 0),
              <b key="g" style={{ color: GOLD }}>{i.composite ? "70:30" : gstPct(i.gstRate)}</b>,
              <span key="a" className="text-[14px]">{inr2(i.amount ?? 0)}</span>,
            ])}
            foot={["", "Total", "", "", inr2(d.taxableTotal), "", inr2(total)]}
          />
        )}
        <div className="mt-5 flex break-inside-avoid text-white" style={{ background: NAVY }}>
          <div className="flex-1 px-7 py-5" style={{ borderRight: "1px solid #ffffff33" }}>
            <div className="text-[17px] font-semibold uppercase tracking-[0.2em]">{t("Total Project Cost")}</div>
            <div className={`${label} mt-1`} style={{ color: "#e7c98f" }}>Inclusive of GST {rs(d.taxTotal)}{ids.includes("gst") ? ` · breakup in section ${String(no("gst")).padStart(2, "0")}` : ""}</div>
          </div>
          <div className="flex items-center px-7 text-[30px] font-light" style={{ color: "#e7c98f" }}>{rs(total)}</div>
        </div>
        <p className="mt-3 text-[12px] text-slate-600"><b>{t("Amount in words")}:</b> {d.amountInWords}</p>
        {qt.system && <p className="mt-1 text-[12px] text-slate-600"><b>Note:</b> {fill("{netmeterShort}")}</p>}
      </>
    ),
    scope: () => (
      <Table
        head={["Component", "Specification / Scope", "Qty."]}
        align={["l", "l", "c"]}
        rows={items.map((i) => [
          itemName(i).replace(/\s*\(.*$/, ""),
          <span key="s" className="whitespace-pre-line text-slate-700">{[...(i.specLines ?? []), ...i.description.split("\n").slice(i.title ? 0 : 1)].filter(Boolean).join(". ") || itemName(i)}</span>,
          <b key="q" style={{ color: GOLD }}>{i.subLines?.length ? `As mentioned in point no. ${no("bos")}` : qtyText(i)}</b>,
        ])}
      />
    ),
    bos: () =>
      bosLines.length ? (
        <>
          <Note>The following materials are included in the quoted project scope, subject to final site requirements and confirmation of the inverter configuration.</Note>
          <div className="mt-3"><Table head={["Category", "Item / Specification", "Qty."]} align={["l", "l", "c"]} rows={bosLines.map((l) => [l.group, l.text, <b key="q" style={{ color: GOLD }}>{l.qty}</b>])} /></div>
        </>
      ) : <Note>Add BOS lines on an item (▸ more → BOS lines) to fill this table.</Note>,
    warranty: () => (
      <>
        <Tiles n={Math.min(4, P.warranty.length || 1)}>{P.warranty.map((w, i) => <Tile key={i} title={w.k} value={w.v} sub={w.x} />)}</Tiles>
        <Note>Equipment warranties are provided by the respective manufacturers and are subject to product registration and their terms. {s.companyName} coordinates every warranty claim on your behalf.</Note>
        {P.warranty.some((w) => w.v.includes("*")) && <Note>* Warranty of inverter is subjected to same capacity of connected batteries.</Note>}
      </>
    ),
    gst: () => {
      const inter = d.interState;
      const rows = d.taxSummary.map((t) => {
        const svc = t.hsn === "9954" || t.hsn.startsWith("9954");
        const share = items.some((i) => i.composite);
        const name = share ? (svc ? "Installation services" : "Supply of goods") : items.filter((i) => (i.hsn ?? "") === t.hsn && Math.abs(i.gstRate - t.rate) < 1e-9).map(itemName).join(", ") || "Goods";
        const tax = t.cgst + t.sgst + t.igst;
        return [
          <div key="n"><div className="text-slate-900">{name}</div><div className="text-[11px] text-slate-500">{share ? `${svc ? "30" : "70"}% of value · ` : ""}GST {gstPct(t.rate)}</div></div>,
          svc && t.hsn === "9954" ? "995461" : t.hsn || "—",
          inr2(t.taxable),
          ...(inter ? [inr2(t.igst)] : [inr2(t.cgst), inr2(t.sgst)]),
          inr2(t.taxable + tax),
        ];
      });
      if (Math.abs(d.roundOff) >= 0.01) rows.push(["Round off", "", "", ...(inter ? [""] : ["", ""]), inr2(d.roundOff)]);
      const eff = d.taxableTotal ? (d.taxTotal / d.taxableTotal) * 100 : 0;
      return (
        <>
          <Table
            head={["Component", "HSN / SAC", "Taxable ₹", ...(inter ? ["IGST ₹"] : ["CGST ₹", "SGST ₹"]), "Total ₹"]}
            align={["l", "l", "r", "r", "r", "r"]}
            rows={rows}
            foot={[<div key="t"><div>Total</div><div className="text-[11px] font-normal text-slate-500">Effective GST ≈ {eff.toFixed(1)}% · GST amount {rs(d.taxTotal)}</div></div>, "", inr2(d.taxableTotal), ...(inter ? [inr2(d.igst)] : [inr2(d.cgst), inr2(d.sgst)]), inr2(total)]}
          />
          <Note>
            {items.some((i) => i.composite)
              ? "Indicative breakup based on the 70:30 deemed valuation for solar power generating systems (goods at 5%, services at 18%) as per prevailing GST notifications."
              : "Item-wise GST as quoted."}{" "}
            {inter ? "Inter-state supply attracts IGST." : `Intra-state supply (${s.state || "Jharkhand"}) attracts CGST + SGST; IGST applies for inter-state supply.`} The final tax invoice will follow the law in force on the invoice date.
          </Note>
          <div className={`${label} mt-6 mb-2`} style={{ color: NAVY }}>GST registration details</div>
          <KVTable rows={[
            { k: "Supplier (our) GSTIN", v: `${s.gstin ?? "—"} · ${s.companyName}, ${s.state ?? ""}${s.stateCode ? ` (State code ${s.stateCode})` : ""}` },
            { k: "Recipient (customer) GSTIN", v: c.gstin || "Not provided (unregistered / not applicable) · provide your GSTIN if the invoice should carry it" },
            { k: "Place of supply", v: `${c.state || s.state || ""}${c.stateCode || s.stateCode ? ` (State code ${c.stateCode || s.stateCode})` : ""}` },
          ]} />
        </>
      );
    },
    generation: () =>
      gen && (
        <>
          <Tiles n={4}>
            <Tile title="Annual generation" value={inr0(gen.annual)} sub="units (kWh) in year 1" />
            <Tile title="Monthly average" value={inr0(gen.monthly)} sub="units per month" />
            <Tile title="Daily average" value={Math.round(gen.daily * 10) / 10} sub="units per day" />
            <Tile title="Year-1 savings" value={`₹ ${inr0(gen.year1Savings)}`} sub={`≈ ₹ ${inr0(gen.year1Savings / 12)} per month`} />
          </Tiles>
          {!!P.images?.length && (
            <>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {P.images.slice(0, 4).map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src={src} alt="" className="aspect-[16/10] w-full break-inside-avoid object-cover" />
                ))}
              </div>
              <p className="mt-2 text-center text-[11.5px] italic text-slate-500">Indicative 3D visualisation of the proposed rooftop solar system. The final layout is confirmed after the site survey.</p>
            </>
          )}
          <Note>Assumptions: specific yield {inr0(yld)} units/kWp/year (about {(yld / 365).toFixed(1)} units per kWp per day, typical for India); electricity tariff ₹ {tariff.toFixed(2)}/unit; 100% of solar units offset grid purchase. Actual generation depends on shading, orientation, weather, cleaning and consumption pattern. Estimates are not guaranteed.</Note>
        </>
      ),
    backup: () =>
      batt > 0 && (
        <>
          <p className="text-[15px] leading-relaxed" style={{ color: NAVY }}>Your {batt} kWh battery stores about {(usableWh / 1000).toFixed(1)} units of usable energy. During a power cut at night, this is roughly how long it keeps your home running:</p>
          <div className="mt-4"><Tiles n={Math.min(4, P.backupLoads.length)}>{P.backupLoads.map((b, i) => <Tile key={i} title={`${b.k} · ~${inr0(Number(b.v))} W`} value={backupLabel(usableWh, Number(b.v))} sub={b.x} />)}</Tiles></div>
          <Note>Simple rule: backup hours ≈ {inr0(usableWh)} ÷ running load in watts. During the day, solar runs your home and charges the battery together. Geysers and induction cooktops drain it quickly and are not recommended. Usable energy assumes 90% depth of discharge and 95% inverter efficiency.</Note>
        </>
      ),
    pump: () => {
      const lpd = pumpOutput({ kwp, head: P.pumpHead, lpd: P.pumpLpd, yieldPerKwp: P.yieldPerKwp });
      const diesel = (P.dieselLitresPerDay ?? 0) * (P.dieselPrice ?? 0) * 300;
      return (
        <>
          <Tiles n={4}>
            <Tile title="Pump rating" value={P.pumpHp ? `${P.pumpHp} HP` : "—"} sub={kwp ? `${kwp} kWp solar array` : ""} />
            <Tile title="Total head" value={P.pumpHead ? `${P.pumpHead} m` : "—"} sub="Suction + delivery" />
            <Tile title="Water per day" value={lpd ? `${inr0(lpd)} L` : "—"} sub="On a clear sunny day" />
            <Tile title="Diesel saving / yr" value={diesel ? `₹ ${inr0(diesel)}` : "—"} sub={P.dieselLitresPerDay ? `${P.dieselLitresPerDay} L/day × 300 days` : "Enter diesel use to estimate"} />
          </Tiles>
          <Note>Water output is indicative and depends on solar irradiance, borewell yield, pipe size and total dynamic head. Final pump selection follows the site survey.</Note>
        </>
      );
    },
    roi: () => {
      if (!gen || !ret) return null;
      const W = 640, H = 260, max = Math.ceil(ret.lifetimeSavings / 1e6) * 10;
      const x = (y: number) => 40 + (y / 25) * (W - 160);
      const y = (v: number) => H - 30 - (v / 1e5 / max) * (H - 50);
      const path = [`M${x(0)},${y(0)}`, ...gen.rows.map((r) => `L${x(r.year)},${y(r.cumulative)}`)].join(" ");
      return (
        <>
          <Tiles n={4}>
            <Tile title="Payback period" value={ret.payback ? `${ret.payback.toFixed(1)} Yrs` : "—"} sub="investment recovered" />
            <Tile title="25-year savings" value={lakh(ret.lifetimeSavings)} sub="cumulative bill savings" />
            <Tile title="Net gain" value={lakh(ret.netGain)} sub="savings minus investment" />
            <Tile title="ROI · IRR" value={`${Math.round(ret.roiPct)}%`} sub={`25-year ROI · IRR ≈ ${ret.irr ? (ret.irr * 100).toFixed(1) : "—"}%`} />
          </Tiles>
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto mt-6 block w-[88%] break-inside-avoid" fontFamily="Inter, Arial" fontSize="10">
            {Array.from({ length: max / 10 + 1 }, (_, i) => i * 10).map((v) => (
              <g key={v}><line x1={x(0)} x2={x(25)} y1={y(v * 1e5)} y2={y(v * 1e5)} stroke="#ece6da" /><text x={x(0) - 8} y={y(v * 1e5) + 3} textAnchor="end" fill="#94a3b8">{v}</text></g>
            ))}
            {[0, 5, 10, 15, 20, 25].map((t) => <text key={t} x={x(t)} y={H - 14} textAnchor="middle" fill="#94a3b8">{t}</text>)}
            <text x={x(12.5)} y={H} textAnchor="middle" fill="#64748b">Years after commissioning</text>
            <text transform={`translate(12 ${H / 2}) rotate(-90)`} textAnchor="middle" fill="#64748b">Cumulative savings (₹ lakh)</text>
            <line x1={x(0)} x2={x(25)} y1={y(total)} y2={y(total)} stroke={GOLD} strokeDasharray="6 4" strokeWidth="1.5" />
            <text x={x(25) + 8} y={y(total) + 3} fill={GOLD} fontWeight="bold">Investment {lakh(total)}</text>
            <path d={path} fill="none" stroke={NAVY} strokeWidth="2.5" />
            <text x={x(25) + 8} y={y(ret.lifetimeSavings) + 3} fill={NAVY} fontWeight="bold">{lakh(ret.lifetimeSavings)} saved in 25 yrs</text>
            {ret.payback && (
              <g><circle cx={x(ret.payback)} cy={y(total)} r="4.5" fill={GOLD} /><text x={x(ret.payback) + 30} y={y(total) + 26} fill={NAVY} fontWeight="bold">Payback ≈ {ret.payback.toFixed(1)} years</text></g>
            )}
          </svg>
          <div className="mt-4">
            <Table
              head={["Year", "Generation (units)", "Tariff ₹/unit", "Annual savings ₹", "Cumulative ₹"]}
              align={["c", "r", "r", "r", "r"]}
              rows={gen.rows.filter((r) => [1, 5, 10, 15, 20, 25].includes(r.year)).map((r) => [
                <b key="y" style={{ color: GOLD }}>{r.year}</b>, inr0(r.units), r.tariff.toFixed(2), inr0(r.savings), <span key="c" className={r.year >= 10 ? "font-bold" : ""}>{inr0(r.cumulative)}</span>,
              ])}
            />
          </div>
          <Note>Assumptions: tariff escalation {((P.escalation ?? PREMIUM_DEFAULTS.escalation) * 100).toFixed(0)}% per year; module degradation {((P.degradation ?? PREMIUM_DEFAULTS.degradation) * 100).toFixed(1)}% per year. Excludes battery replacement (typically after 10–15 years), maintenance, financing cost and any subsidy. Illustrative estimate only.</Note>
        </>
      );
    },
    environment: () =>
      env && (
        <>
          <Tiles n={3}>
            <Tile title="CO₂ reduction" value={`${env.co2T.toFixed(1)} t`} sub={`over 25 years · ≈ ${inr0(env.co2Kg)} kg`} />
            <Tile title="Equivalent trees" value={`${inr0(env.trees)} Nos.`} sub="tree plantations" />
            <Tile title="Water saving" value={`${inr0(env.waterKl)} kL`} sub="over 25 years vs thermal power" />
          </Tiles>
          <Note>Indicative estimates based on 0.82 kg CO₂ per unit of grid electricity, 21 kg CO₂ absorbed per tree per year and 1.6 litres of water used per unit of thermal power. Actual values vary.</Note>
          <div className={`${label} mt-6 mb-3`} style={{ color: NAVY }}>Other benefits</div>
          <Numbered rows={P.benefits} />
        </>
      ),
    timeline: () => (
      <>
        <Table head={["Milestone", "What happens", "Payment"]} align={["l", "l", "c"]} rows={P.timeline.map((t) => [t.k, t.v, <b key="p" style={{ color: GOLD }}>{t.x || "—"}</b>])} />
        <Note>Indicative timeline — not a committed schedule. Actual dates may vary with material availability, site readiness, weather, approvals and payment milestones. Net-metering / DISCOM approvals (if applicable) follow the DISCOM&apos;s own timelines.</Note>
      </>
    ),
    payment: () => (
      <Tiles n={Math.min(4, P.payments.length)}>
        {P.payments.map((p, i) => (
          <Tile key={i} title={p.k} value={`${p.v}%`} sub={<><span className="block text-[15px]" style={{ color: GOLD }}>{rs((total * Number(p.v)) / 100)}</span>{p.x}</>} />
        ))}
      </Tiles>
    ),
    customerScope: () => (
      <>
        <p className="mb-2 text-[13px] text-slate-700">To keep your project on schedule, we request the customer to arrange the following:</p>
        <KVTable rows={P.customerScope.map((r) => ({ ...r, v: fill(r.v) }))} />
      </>
    ),
    exclusions: () => (
      <>
        <p className="mb-2 text-[13px] text-slate-700">The quoted price covers the scope listed in Sections {String(no("scope") || 1).padStart(2, "0")}–{String(no("bos") || no("scope") || 1).padStart(2, "0")}. The items below are not included; where required, they will be charged at actuals after your written approval.</p>
        <KVTable rows={P.exclusions.map((r) => ({ ...r, v: fill(r.v) }))} />
      </>
    ),
    commercial: () => <KVTable rows={P.commercial.map((r) => ({ ...r, v: fill(r.v) }))} />,
    why: () => (
      <>
        <Tiles n={Math.min(3, P.why.length)}>{P.why.map((w, i) => <Tile key={i} title={w.k} value={w.v} sub={w.x ? fill(w.x) : undefined} />)}</Tiles>
        <div className={`${label} mt-6 mb-3`} style={{ color: NAVY }}>Our commitments</div>
        <Numbered rows={P.commitments} />
      </>
    ),
    agreement: () => <Numbered rows={P.agreement.map((r) => ({ ...r, v: fill(r.v) }))} />,
    notes: () => <Numbered rows={P.notes.map((v) => ({ v: fill(v) }))} />,
    photos: () =>
      P.photos?.length ? (
        <div className="grid grid-cols-3 gap-3">
          {P.photos.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt="" className="aspect-[3/4] w-full break-inside-avoid object-cover" />
          ))}
        </div>
      ) : <Note>Add installation photos in the editor (System setup → Photos).</Note>,
    alternatives: () =>
      L.alternatives?.length ? (
        <Table
          head={["#", "Alternative", "Price ₹", "GST"]}
          align={["l", "l", "r", "c"]}
          rows={L.alternatives.map((a, i) => [<b key="n" style={{ color: GOLD }}>{String(i + 1).padStart(2, "0")}</b>, a.text, inr2(a.price), <span key="g">+ {Math.round(a.gstRate * 100)}% extra</span>])}
        />
      ) : null,
    company: () => (
      <>
        <KVTable rows={[
          { k: "Legal name", v: s.companyName },
          { k: "Registered office", v: (s.address ?? "").replace(/\n/g, ", ") },
          { k: "GSTIN · PAN", v: [s.gstin, s.pan].filter(Boolean).join(" · ") },
          { k: "Contact", v: [s.phone, s.email, s.website].filter(Boolean).join(" · ") },
        ]} />
        <div className="mt-6 grid break-inside-avoid grid-cols-[1.6fr_1fr] gap-6">
          <div>
            <div className={`${label} mb-2`} style={{ color: NAVY }}>Bank &amp; UPI</div>
            <KVTable rows={[
              { k: "Beneficiary", v: s.bank?.accountName || s.companyName },
              { k: "Bank · Branch", v: [s.bank?.name, s.bank?.branch].filter(Boolean).join(" · ") },
              { k: "Account type", v: "Current Account" },
              { k: "Account no.", v: s.bank?.accountNo ?? "" },
              { k: "IFSC code", v: s.bank?.ifsc ?? "" },
              { k: "UPI ID", v: s.bank?.upi ?? "" },
            ]} />
          </div>
          {qr && (
            <div className="flex flex-col items-center border-t-[3px] p-4 text-center" style={{ borderColor: GOLD, background: CREAM }}>
              <div className={label} style={{ color: GOLD }}>Scan to pay · UPI</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qr} alt="UPI QR" className="mt-2 h-36 w-36" />
              <div className="mt-2 text-[11px] text-slate-500">Verify payee name “{(s.bank?.accountName || s.companyName).toUpperCase()}” before paying.</div>
            </div>
          )}
        </div>
      </>
    ),
    acceptance: () => (
      <div className="break-inside-avoid">
        <p className="text-[13px] text-slate-700">Kindly review this quotation and provide your confirmation for further processing. For any queries, please contact {s.companyName}.</p>
        <div className="mt-4 grid grid-cols-2 gap-8">
          <div>
            <div className={label} style={{ color: GOLD }}>Customer acceptance</div>
            <div className="mt-1 text-[12px] italic text-slate-500">I/We accept this quotation and its terms.</div>
            <div className="mt-24 border-t-2 pt-2" style={{ borderColor: NAVY }}><span className={label} style={{ color: GOLD }}>Customer signature · name · date</span></div>
          </div>
          <div className="text-right">
            <div className={label} style={{ color: GOLD }}>For {s.companyName}</div>
            <div className="flex h-28 items-end justify-end">
              {s.signatureUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.signatureUrl} alt="" className="h-28 w-auto" />
              )}
            </div>
            <div className="border-t-2 pt-2" style={{ borderColor: NAVY }}><span className={label} style={{ color: GOLD }}>Authorised signatory</span></div>
          </div>
        </div>
        <div className="mt-10 text-[44px] font-light" style={{ color: NAVY }}>{L.lang === "hi" ? "धन्यवाद।" : "Thank you."}</div>
        <div className={`${label} text-[12px]`} style={{ color: GOLD }}>For choosing {s.companyName}{s.tagline ? ` · ${s.tagline}` : ""}</div>
      </div>
    ),
  };

  return (
    <div className="mx-auto w-[210mm] bg-white font-[Inter,'Segoe_UI',Arial,sans-serif] text-[13px] text-slate-800 shadow-md print:w-auto print:shadow-none" style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}>
      <style>{pageCss}</style>
      <Banner s={s} />
      <div className="px-[14mm] pb-[14mm]">
        <h1 className="mt-10 text-[56px] font-light leading-none tracking-[0.12em]" style={{ color: NAVY }}>{t("QUOTATION")}</h1>
        <div className="mt-5 text-[13px] font-semibold uppercase tracking-[0.3em]" style={{ color: GOLD }}>{subtitle}</div>

        <div className="mt-6 grid grid-cols-[1.4fr_1fr] border-t-[3px]" style={{ borderColor: GOLD, background: CREAM }}>
          <div className="space-y-3 p-6" style={{ borderRight: "1px solid #e6dccb" }}>
            <div className={label} style={{ color: NAVY }}>{t("Prepared for")}</div>
            <Field k="Customer" v={c.company && c.name ? `${c.company} (${c.name})` : c.company || c.name} />
            {(c.contactPerson || c.phone) && <Field k="Contact person" v={<>{c.contactPerson || c.name} {c.phone && <span className="text-[14px]">({c.phone})</span>}</>} />}
            {c.email && <Field k="Email" v={c.email} />}
            {c.gstin && <Field k="GSTIN" v={c.gstin} />}
            {(c.shippingAddress || c.billingAddress) && <Field k="Site address" v={c.shippingAddress || c.billingAddress} small />}
          </div>
          <div className="space-y-3 p-6">
            <div className={label} style={{ color: NAVY }}>Quotation</div>
            <Field k="Quote no." v={d.docNo} />
            <Field k="Date of issue" v={<PDate iso={d.date} />} small />
            {d.validTill && <Field k="Valid till" v={<span className="font-semibold text-[#b3261e]"><PDate iso={d.validTill} /></span>} small />}
          </div>
        </div>

        <div className={`${label} mt-8 mb-3`} style={{ color: GOLD }}>Your {qt.system ? "system" : "quote"} at a glance</div>
        <Tiles n={4}>{glance}</Tiles>

        {ids.map((id, i) => {
          const body = sections[id]?.();
          if (!body) return null;
          return (
            <Fragment key={id}>
              <Section no={i + 1} title={id === "why" ? (L.lang === "hi" ? "हम ही क्यों" : `Why ${s.companyName.replace(/ and /i, " & ")}`) : t(SECTION_LABELS[id])}>{body}</Section>
            </Fragment>
          );
        })}
      </div>
      <DatasheetPages d={d} />
    </div>
  );
}

function Field({ k, v, small }: { k: string; v: React.ReactNode; small?: boolean }) {
  if (!v) return null;
  return (
    <div>
      <div className={label} style={{ color: GOLD }}>{k}</div>
      <div className={small ? "text-[14px]" : "text-[19px]"} style={{ color: NAVY }}>{v}</div>
    </div>
  );
}
