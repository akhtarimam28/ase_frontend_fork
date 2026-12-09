"use client";

import QRCode from "qrcode";
import { Fragment, useEffect, useState } from "react";
import { inr2, type CompanySettings, type Highlight, type QuoteColumnKey, type SalesDoc, type TermLine } from "../../lib/sales";
import { autoSubtitle, closingName, expandTerms, resolveColumns } from "../../lib/quote";
import { thankYouLine, tr } from "../../lib/quoteI18n";
import DatasheetPages from "./DatasheetPages";

// "Astral Classic" quotation: letterhead banner on every A4 page, customer/quote blocks, item table,
// commercial terms on page 1; terms, bank + UPI QR and the thank-you on page 2 (bank optionally on page 3).

const HL: Record<Exclude<Highlight, "">, string> = { yellow: "bg-[#ffff00]", green: "bg-[#00ff00]", grey: "bg-[#d9d9d9]", cyan: "bg-[#00ffff]" };
const hl = (h?: Highlight) => (h ? HL[h] : "");
const BLUE = "text-[#1f4e79]";
const COL_W: Partial<Record<QuoteColumnKey, string>> = { sl: "w-[6%]", mrp: "w-[11%]", gst: "w-[11%]", rate: "w-[13%]", qty: "w-[9%]", discount: "w-[11%]", discounted: "w-[13%]", taxable: "w-[14%]", amount: "w-[16%]" };

const ordinal = (n: number) => (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th");
function QDate({ iso }: { iso?: string | null }) {
  if (!iso) return null;
  const d = new Date(iso);
  const day = d.getDate();
  return (
    <>
      {day}
      <sup>{ordinal(day).toUpperCase()}</sup> {d.toLocaleString("en-IN", { month: "long" })} {d.getFullYear()}
    </>
  );
}

function Page({ s, children, last }: { s: CompanySettings; children: React.ReactNode; last?: boolean }) {
  return (
    <section
      className={`relative mx-auto mb-6 flex min-h-[297mm] w-[210mm] flex-col bg-white font-[Lato,'Segoe_UI',Arial,sans-serif] text-[13px] text-black shadow-md print:mb-0 print:shadow-none ${last ? "" : "print:break-after-page"}`}
    >
      <Banner s={s} />
      <div className="flex flex-1 flex-col px-[12mm] pb-[12mm] pt-6">{children}</div>
    </section>
  );
}

// Letterhead image (Settings → letterheadUrl, default /letterhead.jpg); a plain text header if it is missing.
function Banner({ s }: { s: CompanySettings }) {
  const [broken, setBroken] = useState(false);
  if (broken)
    return (
      <div className="border-b-4 border-[#f39c12] bg-[#0a1e3f] px-[12mm] py-5 text-white">
        <div className="text-2xl font-bold uppercase tracking-wide">{s.companyName}</div>
        {s.tagline && <div className="text-xs tracking-[0.3em]">{s.tagline}</div>}
        <div className="mt-2 text-xs">{[s.phone, s.address, s.website, s.email].filter(Boolean).join("  |  ")}</div>
      </div>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={s.letterheadUrl || "/letterhead.jpg"} alt={s.companyName} onError={() => setBroken(true)} className="block w-full" />;
}

function Terms({ lines, sub }: { lines: TermLine[]; sub?: boolean }) {
  return (
    <ul className={sub ? "ml-10 list-[square] space-y-0.5" : "ml-6 list-disc space-y-1"}>
      {lines.map((l, i) => (
        <li key={i} className="pl-1 leading-snug">
          <span className={`${hl(l.highlight)} ${l.bold ? "font-semibold" : ""} ${l.color === "red" ? "text-red-600" : ""}`}>
            {l.text.split(/(Rs\. [\d,]+\.?\d*\/- only|\*\*[^*]+\*\*)/).map((part, k) =>
              part.startsWith("Rs.") ? <span key={k} className="text-[1.25em]">{part}</span> : part.startsWith("**") ? <b key={k}>{part.slice(2, -2)}</b> : <Fragment key={k}>{part}</Fragment>
            )}
          </span>
          {l.children?.length ? <Terms lines={l.children} sub /> : null}
        </li>
      ))}
    </ul>
  );
}

function KV({ rows, wide }: { rows: [React.ReactNode, React.ReactNode][]; wide?: boolean }) {
  return (
    <table className="w-full border-collapse text-[14px]">
      <tbody>
        {rows.map(([k, v], i) => (
          <tr key={i} className={i % 2 === 0 ? "[&>td:last-child]:bg-[#f2f2f2]" : ""}>
            <td className={`whitespace-nowrap border-r border-slate-400 pr-2 text-right align-top ${wide ? "w-[24%]" : "w-[38%]"}`}>{k}</td>
            <td className="pl-2 align-top">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function QuotePrintClassic({ d, s }: { d: SalesDoc; s: CompanySettings }) {
  const L = d.quoteLayout ?? {};
  const lang = L.lang;
  const t = (x: string) => tr(lang, x);
  const c = d.customer ?? {};
  const pkg = L.pricingMode === "package";
  // bundle: every row keeps its own qty, but Rate and Amount are one merged price for the set (0154).
  const bundle = L.pricingMode === "bundle";
  // Visible columns in print order; package and bundle merge some of them, so drop the ones they cannot fill.
  const cols = resolveColumns(L, d.items).filter((c) => c.show && !((pkg || bundle) && ["discount", "discounted", "taxable", "mrp", "gst"].includes(c.key)) && !(pkg && c.key === "rate"));
  // Water-heater style (0209): a separate GST column → "GRAND TOTAL" and the gst note moves into its own column.
  const taxCols = cols.some((c) => c.key === "gst");
  const showTotal = !L.hideGrandTotal;
  const [qr, setQr] = useState<string>("");

  useEffect(() => {
    if (!s.bank?.upi) return;
    const payee = encodeURIComponent((s.bank.accountName || s.companyName).toUpperCase());
    QRCode.toDataURL(`upi://pay?pa=${encodeURIComponent(s.bank.upi)}&pn=${payee}&cu=INR`, { margin: 0, width: 240 }).then(setQr);
  }, [s.bank?.upi, s.bank?.accountName, s.companyName]);

  // Customer rows: only filled ones, company first when there is no person name.
  const person = c.name;
  const custRows: [React.ReactNode, React.ReactNode][] = [];
  if (person) custRows.push([t(c.company ? "Customer Name:" : "Name:"), <b key="n">{person}</b>]);
  if (c.company) custRows[person ? "push" : "unshift"]([L.companyLabel ? `${L.companyLabel}:` : t(person ? "Company:" : "Company Name:"), <b key="c">{c.company}</b>]);
  if (c.contactPerson) custRows.push([t("Contact Person"), c.contactPerson]);
  if (c.gstin) custRows.push(["GSTIN", c.gstin]);
  if (c.phone) custRows.push([t("Mobile No:"), c.phone]);
  if (c.email) custRows.push([t("Email:"), <a key="e" href={`mailto:${c.email}`} className="text-[#467886] underline">{c.email}</a>]);
  if (c.billingAddress) custRows.push([t("Address:"), c.billingAddress]);
  // Site Location (0104): shown when the site differs from the billing address.
  if (c.shippingAddress && c.shippingAddress.trim() !== (c.billingAddress ?? "").trim()) custRows.push([t("Site Location:"), c.shippingAddress]);

  const subtitle = L.subtitle || autoSubtitle(d);
  const commercial = expandTerms(L.commercialTerms, d);
  const terms = expandTerms(L.terms, d);
  const gstNote = (i: SalesDoc["items"][number]) => (i.composite ? "(GST 70:30)" : `(GST@${Math.round(i.gstRate * 1000) / 10}%)`);
  const th = "border border-slate-300 px-2 py-1.5 text-center font-semibold leading-tight";
  const tdc = "border-x border-slate-300 px-2 py-1.5 align-middle";
  const colCount = cols.length;
  const goodsTax = d.taxSummary.filter((r) => r.hsn !== "9954").reduce((a, r) => a + r.cgst + r.sgst + r.igst, 0);
  const serviceTax = d.taxSummary.filter((r) => r.hsn === "9954").reduce((a, r) => a + r.cgst + r.sgst + r.igst, 0);

  const closing = (
    <div className="mt-auto pt-10 text-center uppercase">
      {L.closing?.style === "personal" ? (
        <>
          <div className="text-[26px]">{t("Thank You")}</div>
          <div className="text-[34px] text-[#1ba1e2] normal-case">{closingName(d)}</div>
          <div className="text-[26px]">For contacting {s.companyName}</div>
        </>
      ) : (
        <div className={`text-[24px] ${L.closing?.style === "plain" ? "" : "underline"} ${lang === "hi" ? "font-bold normal-case text-[#3fa535]" : ""}`}>{thankYouLine(lang, s.companyName)}</div>
      )}
    </div>
  );

  const bank = (
    <div className="mt-6">
      <div className={`border-b border-slate-400 pb-0.5 text-right uppercase ${L.bankOnOwnPage ? "text-[28px]" : "text-[15px] font-semibold"}`}>{t("Payment Information")}</div>
      <KV
        wide
        rows={[
          [t("Beneficiary Name"), s.bank?.accountName || s.companyName],
          [t("Bank"), s.bank?.name],
          [t("Account Type"), t("Current Account")],
          [t("Account No."), s.bank?.accountNo],
          [t("IFSC Code"), s.bank?.ifsc],
          [t("Branch"), s.bank?.branch?.toUpperCase()],
          [t("UPI ID"), s.bank?.upi],
          [t("UPI Payee Name"), (s.bank?.accountName || s.companyName).toUpperCase()],
          // eslint-disable-next-line @next/next/no-img-element
          [t("QR Code"), qr ? <img src={qr} alt="UPI QR" className="my-1 h-28 w-28" /> : null],
        ]}
      />
    </div>
  );

  return (
    <div className="print:m-0">
      <style>{`@page { size: A4; margin: 0 } @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact } }`}</style>
      <Page s={s}>
        <div className="text-right">
          <div className="text-[34px] leading-none">{t("QUOTATION")}</div>
          <div className={`mt-1 text-[16px] font-semibold uppercase [font-variant:small-caps] ${BLUE}`}>{subtitle}</div>
        </div>

        <div className="mt-6 grid grid-cols-[52%_1fr] gap-8">
          <div>
            <div className="mb-1 pl-2 text-[17px] uppercase">{t("Customer Details")}</div>
            <div className="border-t border-slate-400"><KV rows={custRows} /></div>
          </div>
          <div>
            <div className="mb-1 pr-2 text-right text-[17px] uppercase">{t("Quotation Details")}</div>
            <div className="border-t border-slate-400">
              <KV
                rows={[
                  [t("Quote No:"), <b key="q">{d.docNo}</b>],
                  [t("Date"), <QDate key="d" iso={d.date} />],
                  [<span key="v" className="text-red-600">{t("Valid Till")}</span>, <span key="vv" className="text-red-600"><QDate iso={d.validTill} /></span>],
                  ["GSTIN", s.gstin],
                ]}
              />
            </div>
          </div>
        </div>

        <table className="mt-6 w-full border-collapse border border-slate-300 text-[14px]">
          <thead>
            <tr>
              {cols.map((c) => (
                <th key={c.key} className={`${th} ${COL_W[c.key] ?? ""}`}>
                  {t(c.label)}
                  {c.key === "amount" && !/incl/i.test(c.label) && <div className={`text-[11px] font-normal ${taxCols ? "text-red-600" : ""}`}>{t("(including GST)")}</div>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.items.map((i, n) => {
              const unitDisc = i.discountAmt || (i.rate * (i.discountPct || 0)) / 100;
              const qtyText = `${i.qty}${i.unit === "—" || i.unit === "-" ? "" : ` ${i.unit && i.unit.toLowerCase() !== "nos" ? i.unit : "Nos"}`}`;
              const span = d.items.length;
              const merged = (content: React.ReactNode, cls: string) => (n === 0 ? <td rowSpan={span} className={`${tdc} border-b ${cls}`}>{content}</td> : null);
              const cell = (key: QuoteColumnKey) => {
                switch (key) {
                  case "sl":
                    return <td className={`${tdc} text-center font-semibold`}>{n + 1}.</td>;
                  case "desc":
                    return (
                      <td className={`${tdc} text-left`}>
                        <div className="text-[15px] font-semibold leading-tight">{i.title || i.description}</div>
                        {i.title && i.description && i.description !== i.title && <div className="whitespace-pre-line text-[12.5px] leading-snug">{i.description}</div>}
                        {i.specLines?.map((l, k) => <div key={k} className="leading-snug">{l}</div>)}
                        {i.subLines?.length ? (
                          <div className="text-[12.5px] leading-snug">
                            {i.subLines.map((sl, k) => (
                              <Fragment key={k}>
                                {sl.group && (k === 0 || i.subLines![k - 1].group !== sl.group) && <div className="font-semibold">{sl.group}:</div>}
                                <div className="flex justify-between gap-3"><span>{sl.text}</span>{pkg && sl.qty && <span className="shrink-0">{sl.qty}</span>}</div>
                              </Fragment>
                            ))}
                          </div>
                        ) : null}
                      </td>
                    );
                  case "rate":
                    if (pkg) return null;
                    if (bundle) return merged(inr2(d.taxableTotal), "text-center text-[16px] tabular-nums");
                    return <td className={`${tdc} text-right tabular-nums ${L.boldRate ? "font-semibold" : ""}`}>{inr2(i.rate)}</td>;
                  case "mrp":
                    return pkg || bundle ? null : <td className={`${tdc} text-right tabular-nums`}>{i.mrp ? inr2(i.mrp) : ""}</td>;
                  case "gst":
                    return pkg || bundle ? null : <td className={`${tdc} text-right tabular-nums`}>{inr2(i.taxAmount)}<div className="text-[11px] text-red-600">({Math.round(i.gstRate * 1000) / 10}% GST)</div></td>;
                  case "discount":
                    return pkg || bundle ? null : <td className={`${tdc} text-right tabular-nums`}>{unitDisc ? inr2(unitDisc) : "—"}</td>;
                  case "discounted":
                    return pkg || bundle ? null : <td className={`${tdc} text-right font-semibold tabular-nums`}>{inr2(i.rate - unitDisc)}</td>;
                  case "qty":
                    return pkg ? merged(L.packageQty || "1 Set", "text-center") : <td className={`${tdc} text-center`}>{qtyText}</td>;
                  case "taxable":
                    if (pkg || bundle) return null;
                    return <td className={`${tdc} text-right tabular-nums`}>{inr2(i.taxable)}</td>;
                  case "amount":
                    if (pkg) return merged(inr2(L.showGstSplit ? d.taxableTotal : d.total), "text-right tabular-nums");
                    if (bundle)
                      return merged(<>{inr2(d.total)}<div className="text-[11px]">{gstNote(i)}</div></>, "text-right text-[16px] tabular-nums");
                    return (
                      <td className={`${tdc} text-right tabular-nums`}>
                        <span className={`${hl(i.highlight)} ${L.boldRate || taxCols ? "text-[18px] font-semibold" : ""}`}>{inr2(i.amount)}</span>
                        {!taxCols && <div className="text-[11px]">{gstNote(i)}</div>}
                      </td>
                    );
                }
              };
              return (
                <tr key={n} className={`border-b border-slate-300 ${n % 2 === 0 ? "bg-[#f2f2f2]" : ""}`}>
                  {cols.map((c) => <Fragment key={c.key}>{cell(c.key)}</Fragment>)}
                </tr>
              );
            })}
            {pkg && L.showGstSplit && (
              <>
                <SumRow cols={colCount} label="Taxable value" value={d.taxableTotal} />
                {goodsTax > 0 && <SumRow cols={colCount} label={`GST @${Math.round((d.items.find((i) => i.composite)?.gstRate ?? 0.05) * 100)}% on 70% of project value`} value={goodsTax} />}
                {serviceTax > 0 && <SumRow cols={colCount} label={`GST @${Math.round((d.serviceGstRate ?? 0.18) * 100)}% on 30% of project value`} value={serviceTax} />}
              </>
            )}
            {!pkg && (d.afterTaxDiscount ?? 0) > 0 && (
              <>
                <SumRow cols={colCount} label={t("Sub Total")} value={d.total + (d.afterTaxDiscount ?? 0)} />
                <SumRow cols={colCount} label={t("Discount")} value={-(d.afterTaxDiscount ?? 0)} />
              </>
            )}
            {showTotal && (
              <tr className="border-t border-slate-300">
                <td colSpan={colCount - 1} className={`px-2 py-2 text-right ${taxCols ? "text-[30px] font-bold" : pkg ? "text-[24px]" : "text-[16px]"}`}>{t(taxCols ? "GRAND TOTAL" : (d.afterTaxDiscount ?? 0) > 0 ? "Grand Total" : "Total")}</td>
                <td className="px-2 py-2 text-right">
                  <span className={`${taxCols ? "text-[30px] font-bold" : "text-[22px]"} tabular-nums ${hl(L.highlightTotal)}`}>{inr2(d.total)}</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {commercial.length > 0 && (
          <div className="mt-10">
            <div className={`mb-2 text-[16px] uppercase ${pkg ? "underline" : ""}`}>{L.commercialTitle || t("Commercial Terms")}</div>
            <Terms lines={commercial} />
            {L.upgrades?.map((u, k) => (
              <ul key={k} className="ml-6 mt-1 list-disc">
                <li className="pl-1">
                  {u.style === "note" ? (
                    <span className="text-red-600">Note: Total Project Cost (including GST): Rs. {inr2(d.total + u.delta)}/- {u.label}</span>
                  ) : (
                    <span className="bg-[#ffff00]">
                      <b>Optional Upgrade:</b> {u.label} available at an additional cost of ₹{inr2(u.delta)}. Total: <span className="text-[1.25em]">Rs. {inr2(d.total + u.delta)}/-</span>
                    </span>
                  )}
                </li>
              </ul>
            ))}
          </div>
        )}
        {!!L.alternatives?.length && (
          <div className="mt-6">
            <div className="mb-1 text-[16px] uppercase">{t("Additional Alternative")}</div>
            <ol className="ml-6 list-decimal space-y-0.5">
              {L.alternatives.map((a, k) => (
                <li key={k} className="pl-1"><span className="bg-[#00ffff]">{a.text} <b className="text-[1.15em]">@{inr2(a.price)}</b> + {Math.round(a.gstRate * 100)}% GST Extra.</span></li>
              ))}
            </ol>
          </div>
        )}
        {pkg && terms.length > 0 && (
          <div className="mt-8">
            <div className="mb-2 text-[16px] uppercase underline">{L.termsTitle || "Commercial Terms"}</div>
            <Terms lines={terms} />
          </div>
        )}
      </Page>

      {!pkg && (
        <Page s={s} last={!L.bankOnOwnPage}>
          {terms.length > 0 && (
            <div>
              <div className="mb-2 text-[16px] uppercase">{L.termsTitle || t("Terms & Conditions")}</div>
              <Terms lines={terms} />
            </div>
          )}
          {/* Bank block and thank-you stay together so the closing never lands alone on a blank page (0126). */}
          {!L.bankOnOwnPage && <div className="mt-auto flex break-inside-avoid flex-col">{bank}{closing}</div>}
        </Page>
      )}
      {(pkg || L.bankOnOwnPage) && (
        <Page s={s} last>
          {bank}
          {closing}
        </Page>
      )}
      <DatasheetPages d={d} header={<Banner s={s} />} />
    </div>
  );
}

function SumRow({ cols, label, value }: { cols: number; label: string; value: number }) {
  return (
    <tr className="border-t border-slate-300 bg-[#f2f2f2]">
      <td colSpan={cols - 1} className="px-2 py-1 text-right">{label}</td>
      <td className="px-2 py-1 text-right tabular-nums">{value < 0 ? `-${inr2(-value)}` : inr2(value)}</td>
    </tr>
  );
}
