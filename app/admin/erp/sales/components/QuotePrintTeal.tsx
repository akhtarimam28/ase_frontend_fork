"use client";

import { Fragment } from "react";
import { inr2, type CompanySettings, type DocItem, type SalesDoc, type TermLine } from "../../lib/sales";
import { autoSubtitle, expandTerms, itemName, totalLabel } from "../../lib/quote";
import { thankYouLine, tr } from "../../lib/quoteI18n";
import DatasheetPages from "./DatasheetPages";

// "Teal" quotation (April–May 2026 refs 0102–0106): teal header band with logo, company address block,
// boxed Date / Quote No. / Valid Till / GSTIN grid, Customer Details | Project Description bar, an Items column,
// GST-rate group blocks (0104) or per-line GST amounts (0102), terms box, contact line and a 2×2 bank table.

const TEAL = "#1fb5b0";
const ordinal = (n: number) => (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th");
function TDate({ iso }: { iso?: string | null }) {
  if (!iso) return null;
  const d = new Date(iso);
  return <>{d.getDate()}<sup>{ordinal(d.getDate())}</sup> -{d.toLocaleString("en-IN", { month: "long" })}-{d.getFullYear()}</>;
}
const category = (i: DocItem) => {
  const n = itemName(i).toLowerCase();
  if (/plant|system/.test(n) && (i.composite || /kw/.test(n))) return "Solar System";
  if (/module|panel|\bwp\b/.test(n)) return "Solar PV Module";
  if (/inverter|pcu/.test(n)) return "Solar Inverter";
  if (/battery/.test(n)) return "Battery";
  if (/structure/.test(n)) return "Solar Structure";
  if (i.subLines?.length || /bos|cable|earthing/.test(n)) return "Other Equipment";
  return "";
};
const HLC: Record<string, string> = { yellow: "bg-[#ffff00]", green: "bg-[#00ff00]", grey: "bg-[#d9d9d9]", cyan: "bg-[#00ffff]" };

function Terms({ lines }: { lines: TermLine[] }) {
  return (
    <ul className="space-y-0.5">
      {lines.map((l, i) => (
        <li key={i} className="flex gap-1.5">
          <span>•</span>
          <span>
            <span className={`${l.highlight ? HLC[l.highlight] : ""} ${l.bold ? "font-semibold" : ""} ${l.color === "red" ? "text-red-600" : ""}`}>{l.text.replace(/\*\*/g, "")}</span>
            {l.children?.map((c, k) => <div key={k} className="pl-2">{c.text.replace(/\*\*/g, "")}</div>)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function QuotePrintTeal({ d, s }: { d: SalesDoc; s: CompanySettings }) {
  const L = d.quoteLayout ?? {};
  const t = (x: string) => tr(L.lang, x);
  const c = d.customer ?? {};
  const subtitle = L.subtitle || autoSubtitle(d);
  const groups = [...new Set(d.items.map((i) => (i.composite ? -1 : i.gstRate)))];
  // 0104: several GST rates → one block per rate with its own Total / GST / Sub Total, then PRODUCT TOTAL.
  const grouped = groups.length > 1 && L.pricingMode !== "lines";
  const terms = [...expandTerms(L.commercialTerms, d), ...expandTerms(L.terms, d)];
  const custRows: [string, React.ReactNode][] = [
    ["Name", c.name],
    ["Company", c.company],
    ["Address", c.billingAddress],
    ["Site Location", c.shippingAddress && c.shippingAddress !== c.billingAddress ? c.shippingAddress : undefined],
    ["Contact no.", c.phone],
    ["Email ID", c.email],
    ["GSTIN", c.gstin],
  ].filter(([, v]) => v) as [string, React.ReactNode][];
  const th = "border border-slate-400 px-2 py-1.5 text-left font-normal";
  const td = "px-2 py-2 align-top";

  const itemCells = (i: DocItem, n: number, amount: React.ReactNode) => (
    <tr key={n}>
      <td className={`${td} text-center`}>{n + 1}.</td>
      <td className={td}>{category(i)}</td>
      <td className={td}>
        <div>{itemName(i)}</div>
        {i.title && i.description !== i.title && <div className="whitespace-pre-line">{i.description}</div>}
        {i.specLines?.map((l, k) => <div key={k}>{l}</div>)}
        {i.subLines?.length ? (
          <div className="grid grid-cols-[1fr_auto] gap-x-4">
            {i.subLines.map((l, k) => (
              <Fragment key={k}>
                <span>{l.text}</span>
                <span className="font-semibold">{l.qty}</span>
              </Fragment>
            ))}
          </div>
        ) : null}
      </td>
      {!grouped && <td className={`${td} text-right font-semibold tabular-nums`}>{inr2(i.rate)}</td>}
      <td className={`${td} text-center`}>{i.qtyDisplayOnly ? i.qty : `${String(i.qty).padStart(2, "0")}-${i.unit && i.unit !== "nos" ? i.unit : "Nos."}`}</td>
      <td className={`${td} text-right tabular-nums`}>{amount}</td>
    </tr>
  );

  return (
    <div className="mx-auto w-[210mm] bg-white p-[10mm] font-[Lato,'Segoe_UI',Arial,sans-serif] text-[13px] text-[#1f2a44] shadow-md print:shadow-none" style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}>
      <style>{`@page { size: A4; margin: 8mm }`}</style>
      <div className="flex items-end justify-between px-3 py-2" style={{ background: TEAL }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {s.logoUrl ? <img src={s.logoUrl} alt={s.companyName} className="h-16 w-auto" /> : <div className="text-2xl font-black uppercase">{s.companyName}</div>}
        <div className="text-[34px] font-bold [font-variant:small-caps]">{t("Quotation")}</div>
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-4 border border-t-0 border-slate-400 px-3 py-2">
        <div className="grid grid-cols-[90px_1fr] gap-x-2 text-[14px]">
          {s.address && <><span>Address</span><span className="whitespace-pre-line">: {s.address}</span></>}
          {s.phone && <><span>Phone</span><span>: {s.phone}</span></>}
          {s.email && <><span>E-Mail ID</span><span>: <span className="text-blue-700 underline">{s.email}</span></span></>}
        </div>
        <div className="grid grid-cols-[auto_170px] items-center gap-x-2 text-[14px]">
          <span className="text-right">{t("Date")} :</span><span className="border border-slate-500 px-2"><TDate iso={d.date} /></span>
          <span className="text-right">Quote No. :</span><span className="border border-slate-500 px-2">{d.docNo}</span>
          <span className="text-right">{t("Valid Till")} :</span><span className="border border-slate-500 px-2"><TDate iso={d.validTill} /></span>
          {s.gstin && <><span className="text-right">GSTIN :</span><span className="border border-slate-500 px-2">{s.gstin}</span></>}
        </div>
      </div>

      <div className="mt-4 border border-slate-400">
        <div className="grid grid-cols-[35%_1fr] text-[15px]" style={{ background: TEAL }}>
          <div className="border-r border-slate-500 px-2 py-1">{t("Customer Details").toUpperCase()}:</div>
          <div className="px-2 py-1">Project Description: Quotation for {subtitle}</div>
        </div>
        <div className="grid grid-cols-[110px_1fr] gap-x-2 px-3 py-3 text-[14px]">
          {custRows.map(([k, v]) => <Fragment key={k}><span>{k}</span><span>: {v}</span></Fragment>)}
        </div>
      </div>

      {grouped ? (
        <>
          {groups.map((g, gi) => {
            const items = d.items.filter((i) => (i.composite ? -1 : i.gstRate) === g);
            const taxable = items.reduce((a, i) => a + (i.taxable ?? 0), 0);
            const tax = items.reduce((a, i) => a + (i.taxAmount ?? 0), 0);
            return (
              <Fragment key={g}>
                <table className={`w-full border-collapse border border-slate-400 text-[14px] ${gi ? "mt-4" : "mt-4"}`}>
                  {gi === 0 && (
                    <thead style={{ background: TEAL }}>
                      <tr><th className={`${th} w-[6%]`}>Sl. No.</th><th className={`${th} w-[13%]`}>Items</th><th className={th}>{t("Description")}</th><th className={`${th} w-[15%] text-center`}>{t("Qty")}</th><th className={`${th} w-[17%] text-center`}>{t("Amount")}</th></tr>
                    </thead>
                  )}
                  <tbody>
                    {items.map((i, n) => itemCells(i, d.items.indexOf(i), n === 0 ? <span className="text-[15px]">{inr2(taxable)}</span> : null))}
                  </tbody>
                </table>
                <div className="ml-auto grid w-[38%] grid-cols-[1fr_1fr] border border-t-0 border-slate-400 text-[14px]">
                  <span className="border-b border-r border-slate-400 px-2">{t("Total")}</span><span className="border-b border-slate-400 px-2 text-right tabular-nums">{inr2(taxable)}</span>
                  <span className="border-b border-r border-slate-400 px-2">{t("GST")} @ {g < 0 ? "70:30" : `${Math.round(g * 100)}%`}</span><span className="border-b border-slate-400 px-2 text-right tabular-nums">{inr2(tax)}</span>
                  <span className="border-r border-slate-400 px-2 font-semibold">{t("Sub Total")}</span><span className="px-2 text-right text-[16px] font-semibold tabular-nums">{inr2(taxable + tax)}</span>
                </div>
              </Fragment>
            );
          })}
          <div className="ml-auto grid w-[38%] grid-cols-[1fr_1fr] border border-t-0 border-slate-400 text-[15px] font-semibold" style={{ background: TEAL }}>
            <span className="px-2">PRODUCT TOTAL</span><span className="px-2 text-right text-[18px] tabular-nums">{inr2(d.total)}</span>
          </div>
          {Math.abs(d.roundOff) >= 0.01 && <div className="mt-1 text-right text-[11px] text-slate-500">Includes round-off {inr2(d.roundOff)}</div>}
        </>
      ) : (
        <table className="mt-4 w-full border-collapse border border-slate-400 text-[14px]">
          <thead style={{ background: TEAL }}>
            <tr><th className={`${th} w-[6%]`}>Sl. No</th><th className={`${th} w-[12%]`}>Items</th><th className={th}>{t("Description")}</th><th className={`${th} w-[13%] text-center`}>{t("Rate")}</th><th className={`${th} w-[11%] text-center`}>{t("Qty")}</th><th className={`${th} w-[19%] text-center`}>{t("Amount")} ({t("(including GST)").replace(/[()]/g, "")})</th></tr>
          </thead>
          <tbody>
            {d.items.map((i, n) => itemCells(i, n, <><span className="bg-[#00ff00] text-[16px]">{inr2(i.amount)}</span><div className="text-[11px]">(GST@{i.composite ? "70:30" : `${Math.round(i.gstRate * 100)}%`})</div></>))}
            {/* Round-off and lump-sum discount, so the line amounts add up to the quoted total. */}
            {(Math.abs(d.roundOff) >= 0.01 || (d.afterTaxDiscount ?? 0) > 0) && (
              <tr className="border-t border-slate-400 text-[13px]">
                <td colSpan={5} className="px-2 py-1 text-right">{(d.afterTaxDiscount ?? 0) > 0 ? t("Discount") : "Round off"}</td>
                <td className="px-2 py-1 text-right tabular-nums">{(() => { const x = d.total - d.items.reduce((a, i) => a + (i.amount ?? 0), 0); return `${x < 0 ? "−" : ""}${inr2(Math.abs(x))}`; })()}</td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      <div className="mt-4 flex items-baseline justify-between bg-[#ffff00] px-2 text-[16px]">
        <span>• {totalLabel(d).replace("Total Product Cost (Including GST)", "Total product cost including GST")}</span>
        <span className="text-[18px]">@ Rs. {inr2(d.total)} /-</span>
      </div>

      {terms.length > 0 && (
        <div className="mt-5 border border-slate-400 text-[14px]">
          <div className="px-2 py-0.5" style={{ background: TEAL }}>{t("Terms & Conditions")}:</div>
          <div className="px-3 py-2"><Terms lines={terms} /></div>
          <div className="border-t border-slate-400 px-2 py-1 text-center text-[12px]">
            For questions concerning this quotation, please contact – {s.signatory || s.companyName}: {s.phone}
            <br />Email ID: {s.email}
          </div>
        </div>
      )}

      <table className="mt-4 w-full break-inside-avoid border-collapse border border-slate-400 text-[15px] font-semibold">
        <thead><tr><th colSpan={4} className="px-2 py-1 text-left" style={{ background: TEAL }}>Bank Details:</th></tr></thead>
        <tbody>
          <tr><td className="border border-slate-400 px-2">{t("Account No.")}</td><td className="border border-slate-400 px-2">{s.bank?.accountNo}</td><td className="border border-slate-400 px-2">{t("IFSC Code")}</td><td className="border border-slate-400 px-2">{s.bank?.ifsc}</td></tr>
          <tr><td className="border border-slate-400 px-2">Bank Name</td><td className="border border-slate-400 px-2">{s.bank?.name?.toUpperCase()}</td><td className="border border-slate-400 px-2">{t("Branch")}</td><td className="border border-slate-400 px-2">{s.bank?.branch?.toUpperCase()}</td></tr>
        </tbody>
      </table>

      <div className="mt-10 break-inside-avoid border-y-2 border-slate-400 py-2 text-center text-[20px] font-black uppercase">{thankYouLine(L.lang, s.companyName.replace(/ and /i, " & "))}…!!</div>
      <DatasheetPages d={d} />
    </div>
  );
}
