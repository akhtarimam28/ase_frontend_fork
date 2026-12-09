"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../../crm/lib/api";
import { btnPrimary, fmtDate, inr } from "../../../crm/lib/constants";
import { ErrorText } from "../../../crm/components/ui";
import { SYSTEM_TYPES } from "../../lib/constants";
import { docHref, inr2, type CompanySettings, type SalesDoc } from "../../lib/sales";
import { BankBlock, Letterhead, Signature } from "./Letterhead";

const DEGRADATION = 0.005; // panel output loss per year
const ESCALATION = 0.03; // grid tariff rise per year
const YEARS = 25;

// Year-by-year savings with panel degradation and tariff escalation.
function projection(annualUnits: number, tariff: number) {
  let cumulative = 0;
  return Array.from({ length: YEARS }, (_, y) => {
    const units = annualUnits * (1 - DEGRADATION) ** y;
    const saving = units * tariff * (1 + ESCALATION) ** y;
    cumulative += saving;
    return { year: y + 1, units, saving, cumulative };
  });
}

const page = "mx-auto mb-6 min-h-[270mm] max-w-[210mm] rounded-xl border border-slate-200 bg-white p-10 shadow-sm print:mb-0 print:min-h-0 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none print:break-after-page";
const h2 = "mb-3 mt-6 font-display text-lg font-bold uppercase text-[#0a1e3f]";

export default function ProposalPrint() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<{ doc: SalesDoc; settings: CompanySettings } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ doc: SalesDoc; settings: CompanySettings }>(`/sales-docs/${id}`).then(setData).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <ErrorText error={error} />;
  if (!data) return <p className="text-sm text-slate-500">Loading…</p>;
  const { doc: d, settings: s } = data;
  const sp = d.solarSpec ?? {};
  const net = d.total - (sp.subsidy ?? 0);
  const rows = projection(sp.annualUnits ?? 0, sp.tariff ?? 0);
  const lifetime = rows.at(-1)?.cumulative ?? 0;
  const breakeven = rows.find((r) => r.cumulative >= net)?.year;
  const systemLabel = SYSTEM_TYPES.find((t) => t.value === sp.systemType)?.label ?? "";
  const co2 = Math.round(((sp.annualUnits ?? 0) * 0.82 * YEARS) / 1000); // tonnes, CEA grid factor ~0.82 kg/kWh
  const major = d.items.filter((i) => typeof i.product === "object" && ["panel", "inverter", "battery"].includes(i.product?.category ?? ""));

  return (
    <>
      <div className="mb-4 flex justify-between print:hidden">
        <Link href={docHref(d)} className="text-sm text-blue-600">← {d.docNo}</Link>
        <button onClick={() => window.print()} className={btnPrimary}>Print / PDF</button>
      </div>

      {/* 1. Cover */}
      <section className={page}>
        <Letterhead s={s} title="Solar Proposal" meta={<><div className="font-semibold">Ref: {d.docNo}</div><div>{fmtDate(d.date)}</div></>} />
        <div className="mt-24 text-center">
          <div className="text-sm uppercase tracking-[0.3em] text-amber-600">Rooftop Solar Power System</div>
          <h1 className="mt-3 font-display text-5xl font-bold uppercase text-[#0a1e3f]">{sp.kw} kWp</h1>
          <div className="mt-2 text-lg text-slate-600">{systemLabel} Solar System</div>
          <div className="mx-auto mt-16 max-w-md rounded-xl border border-slate-200 p-6 text-left">
            <div className="text-xs font-semibold uppercase text-slate-500">Prepared for</div>
            <div className="text-xl font-semibold">{d.customer?.name}</div>
            {d.customer?.shippingAddress || d.customer?.billingAddress ? <div className="text-sm text-slate-600">{d.customer.shippingAddress || d.customer.billingAddress}</div> : null}
            {d.customer?.phone && <div className="text-sm text-slate-600">{d.customer.phone}</div>}
          </div>
          <div className="mx-auto mt-12 grid max-w-xl grid-cols-3 gap-4">
            <Big k="Annual generation" v={`${(sp.annualUnits ?? 0).toLocaleString("en-IN")} units`} />
            <Big k="Yearly savings" v={inr(sp.annualSavings)} />
            <Big k="Payback" v={`${sp.paybackYears ?? "—"} yrs`} />
          </div>
        </div>
      </section>

      {/* 2. About + system design */}
      <section className={page}>
        {d.proposal?.coverNote && <p className="whitespace-pre-wrap text-sm text-slate-700">{d.proposal.coverNote}</p>}
        <h2 className={h2}>About {s.companyName}</h2>
        <p className="text-sm text-slate-700">{s.about}</p>
        <h2 className={h2}>System Design</h2>
        <table className="w-full text-sm">
          <tbody>
            {[
              ["System capacity", `${sp.kw} kWp (${systemLabel})`],
              ["Solar modules", `${sp.panelCount} × ${sp.panelWp} Wp — ${sp.panelName ?? ""}`],
              ["Inverter", sp.inverterName],
              ["Battery", sp.batteryName],
              ["Roof type", d.proposal?.roofType],
              ["Shadow-free area needed", d.proposal?.shadowFreeArea ?? (sp.kw ? `~${Math.round(sp.kw * 100)} sq ft` : undefined)],
              ["Site details", d.proposal?.siteDetails],
              ["Expected generation", `~${(sp.annualUnits ?? 0).toLocaleString("en-IN")} units/year (${s.solar?.unitsPerKwDay ?? 4} units/kW/day)`],
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <tr key={k} className="border-b border-slate-100"><td className="w-56 py-2 font-semibold text-slate-600">{k}</td><td className="py-2">{v}</td></tr>
              ))}
          </tbody>
        </table>
        {major.length > 0 && (
          <>
            <h2 className={h2}>Warranty</h2>
            <ul className="list-disc pl-5 text-sm text-slate-700">
              {major.map((i, n) => {
                const p = i.product as { name: string; category?: string; warrantyYears?: number };
                return <li key={n}>{i.description}{p.warrantyYears ? ` — ${p.warrantyYears} years product warranty` : ""}</li>;
              })}
              <li>Workmanship warranty on installation — 5 years</li>
            </ul>
          </>
        )}
        <h2 className={h2}>Scope of Work</h2>
        <ul className="list-disc pl-5 text-sm text-slate-700">
          <li>Site survey, shadow analysis and structural assessment</li>
          <li>Supply and installation of modules, inverter, mounting structure, cabling, ACDB/DCDB, earthing and lightning arrester</li>
          <li>Testing and commissioning</li>
          {sp.systemType !== "offgrid" && <li>Net-metering application and DISCOM liaison{sp.subsidy ? ", PM Surya Ghar subsidy paperwork" : ""}</li>}
          <li>Customer training and after-sales support</li>
        </ul>
      </section>

      {/* 3. Commercials */}
      <section className={page}>
        <h2 className={`${h2} mt-0`}>Commercial Offer</h2>
        <table className="w-full text-left text-xs">
          <thead><tr className="border-y border-slate-300 bg-slate-100 font-bold uppercase text-slate-600"><th className="px-2 py-2">#</th><th className="px-2 py-2">Item</th><th className="px-2 py-2 text-right">Qty</th><th className="px-2 py-2 text-right">Amount</th></tr></thead>
          <tbody>
            {d.items.map((i, n) => (
              <tr key={n} className="border-b border-slate-100"><td className="px-2 py-1.5">{n + 1}</td><td className="px-2 py-1.5">{i.description}</td><td className="px-2 py-1.5 text-right">{i.qty} {i.unit}</td><td className="px-2 py-1.5 text-right tabular-nums">{inr2(i.amount)}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="ml-auto mt-4 w-80 space-y-1 text-sm">
          <Kv k="Taxable value" v={inr2(d.taxableTotal)} />
          <Kv k="GST" v={inr2(d.taxTotal)} />
          <div className="flex justify-between border-t pt-1 text-base font-bold"><span>Total (incl. GST)</span><span>{inr2(d.total)}</span></div>
          {sp.subsidy ? (
            <>
              <Kv k="PM Surya Ghar subsidy*" v={`− ${inr2(sp.subsidy)}`} />
              <div className="flex justify-between rounded bg-emerald-50 px-2 py-1 font-bold text-emerald-800"><span>Effective cost</span><span>{inr2(net)}</span></div>
            </>
          ) : null}
        </div>
        {sp.subsidy ? <p className="mt-2 text-[10px] text-slate-500">*Subsidy is credited by the Government directly to the customer after commissioning and inspection.</p> : null}

        <h2 className={h2}>Savings & Payback (25 years)</h2>
        <SavingsChart rows={rows} cost={net} />
        <div className="mt-4 grid grid-cols-4 gap-3">
          <Big k="Payback" v={breakeven ? `~${breakeven} yrs` : "—"} />
          <Big k="25-yr savings" v={inr(lifetime)} />
          <Big k="Net gain" v={inr(lifetime - net)} />
          <Big k="CO₂ avoided" v={`~${co2} t`} />
        </div>
        <p className="mt-2 text-[10px] text-slate-500">Assumes {ESCALATION * 100}% yearly tariff increase from ₹{sp.tariff}/unit and {DEGRADATION * 100}% yearly panel degradation. Actual generation depends on weather, orientation and shading.</p>
      </section>

      {/* 4. Terms + acceptance */}
      <section className={page}>
        <h2 className={`${h2} mt-0`}>Terms & Conditions</h2>
        <p className="whitespace-pre-wrap text-sm text-slate-700">{d.terms}</p>
        <div className="mt-6"><BankBlock s={s} /></div>
        <h2 className={h2}>Acceptance</h2>
        <p className="text-sm text-slate-700">I/We accept this proposal ({d.docNo}) for a {sp.kw} kWp solar system at {inr2(d.total)} including GST.</p>
        <div className="mt-16 grid grid-cols-2 gap-10">
          <div className="text-xs"><div className="h-14" /><div className="border-t border-slate-400 pt-1">Customer signature & date</div></div>
          <Signature s={s} />
        </div>
      </section>
    </>
  );
}

function Big({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3 text-center">
      <div className="text-[10px] font-semibold uppercase text-slate-500">{k}</div>
      <div className="mt-1 text-base font-bold text-[#0a1e3f]">{v}</div>
    </div>
  );
}

function Kv({ k, v }: { k: string; v: React.ReactNode }) {
  return <div className="flex justify-between"><span className="text-slate-600">{k}</span><span className="tabular-nums">{v}</span></div>;
}

// Cumulative savings bars against the net system cost line; green once the system has paid for itself.
function SavingsChart({ rows, cost }: { rows: { year: number; cumulative: number }[]; cost: number }) {
  const W = 640;
  const H = 220;
  const pad = { l: 56, b: 24, t: 10, r: 8 };
  const max = Math.max(cost, rows.at(-1)?.cumulative ?? 0) * 1.05 || 1;
  const bw = (W - pad.l - pad.r) / rows.length;
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - v / max);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max);
  const lakh = (v: number) => `₹${(v / 1e5).toFixed(v >= 1e6 ? 0 : 1)}L`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Cumulative savings over 25 years compared with system cost">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#e2e8f0" />
          <text x={pad.l - 6} y={y(t) + 3} textAnchor="end" fontSize="9" fill="#64748b">{lakh(t)}</text>
        </g>
      ))}
      {rows.map((r, i) => (
        <g key={r.year}>
          <rect x={pad.l + i * bw + 2} y={y(r.cumulative)} width={bw - 4} height={y(0) - y(r.cumulative)} rx="2" fill={r.cumulative >= cost ? "#059669" : "#94a3b8"} />
          {(r.year === 1 || r.year % 5 === 0) && <text x={pad.l + i * bw + bw / 2} y={H - 8} textAnchor="middle" fontSize="9" fill="#64748b">Y{r.year}</text>}
        </g>
      ))}
      <line x1={pad.l} x2={W - pad.r} y1={y(cost)} y2={y(cost)} stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" />
      <text x={W - pad.r} y={y(cost) - 4} textAnchor="end" fontSize="10" fontWeight="600" fill="#b45309">System cost {lakh(cost)}</text>
    </svg>
  );
}
