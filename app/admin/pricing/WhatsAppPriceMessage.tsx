"use client";

import { useMemo, useState } from "react";
import { toast } from "../components/ui";
import { GST_RATE, effectivePrices, type InverterRow, type ProductPricing } from "./data";

type Basis = "client" | "distributor" | "dealer" | "our";
type GstStyle = "incl" | "extra" | "excl";
type Transport = "included" | "actual" | "exact";

const CLOSINGS = [
  'Reply "Book" to confirm your order — we\'ll lock this price for you and arrange dispatch right away.',
  "This rate is reserved for you for the validity period — confirm today to secure it and get priority dispatch.",
  'Just reply "Yes" and we\'ll process your order immediately.',
];

/** "6.5KW || 2MPPT" → { kw: "6.5", mppt: "2" } */
function parseDc(dc: string) {
  const kw = dc.match(/(\d+(?:\.\d+)?)\s*kw/i)?.[1];
  const mppt = dc.match(/(\d+)\s*mppt/i)?.[1];
  return { kw, mppt };
}

/** "5 KW/ 48V/ 1-Phase" → 5 */
const inverterKw = (rating: string) => Number(rating.match(/(\d+(?:\.\d+)?)\s*kw/i)?.[1] ?? 0);
/** "51.2V 100Ah · 5.12 kWh" → 5.12 */
const batteryKwh = (spec: string) => Number(spec.match(/(\d+(?:\.\d+)?)\s*kwh/i)?.[1] ?? 0);
const isDeyeBattery = (type: string, r: InverterRow) => type === "deye-battery" && /\b(LV|HV)\b/.test(r.extraColumn);

const formatInr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/**
 * Neutral WhatsApp price message. It deliberately carries no company, supplier,
 * address or contact details, because recipients sometimes forward these prices.
 */
const scrub = (s: string) => s.replace(/astral(\s+solar)?(\s*(and|&)\s*engineering)?/gi, "").replace(/\s{2,}/g, " ").trim();

type Item = { key: string; row: InverterRow; line: ProductPricing };

export default function WhatsAppPriceMessage({ product, products }: { product: ProductPricing; products: ProductPricing[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [basis, setBasis] = useState<Basis>(product.clientFromDistGst || product.clientExGst ? "client" : product.ourDiscount !== undefined ? "our" : "dealer");
  const [markup, setMarkup] = useState(0);
  const [gstStyle, setGstStyle] = useState<GstStyle>("excl");
  const [validity, setValidity] = useState("7 days");
  const [copied, setCopied] = useState(false);
  const [showTransport, setShowTransport] = useState(true);
  const [transport, setTransport] = useState<Transport>("included");
  const [transportAmt, setTransportAmt] = useState(0);
  const [showWarranty, setShowWarranty] = useState(true);
  const [showCombo, setShowCombo] = useState(true);
  // Rows still waiting for a price can't go into a message.
  const priced = (r: InverterRow) => r.distributorPrice > 0 || r.clientPrice !== undefined || r.ourPrice !== undefined;
  const itemsOf = (line?: ProductPricing): Item[] => (line ? line.rows.filter(priced).map((row) => ({ key: `${line.type}:${row.id}`, row, line })) : []);
  const pricedRows = itemsOf(product);
  // Deye inverter and battery lines are linked, so one message can quote both (combo warranty).
  const comboAvailable = product.type === "hybrid" || product.type === "deye-battery";
  const partner = comboAvailable ? products.find((p) => p.type === (product.type === "hybrid" ? "deye-battery" : "hybrid")) : undefined;
  const partnerRows = itemsOf(partner).filter((i) => i.line.type === "hybrid" || isDeyeBattery(i.line.type, i.row));
  const [intro, setIntro] = useState("Please find our best price below:");
  const [closing, setClosing] = useState(CLOSINGS[0]);

  const gst = product.gstRate ?? GST_RATE;
  const bases: { id: Basis; label: string }[] = [
    ...(product.clientFromDistGst || product.clientExGst ? [{ id: "client" as const, label: product.clientExGst ? "Client price" : "Client price (Dist + GST)" }] : []),
    ...(product.ourDiscount !== undefined ? [{ id: "our" as const, label: "Our price" }] : []),
    { id: "distributor", label: product.columnLabels?.distributorPrice ?? "Distributor price" },
    { id: "dealer", label: product.columnLabels?.dealerPrice ?? "Dealer price" },
  ];
  const rows = [...pricedRows, ...partnerRows].filter((i) => selected.includes(i.key));
  // Combo: Deye inverter + Deye battery whose capacity is at least the inverter's → 10 years on both.
  const invKw = rows.filter((i) => i.line.type === "hybrid").reduce((a, i) => a + inverterKw(i.row.inverterRating), 0);
  const batKwh = rows.filter((i) => isDeyeBattery(i.line.type, i.row)).reduce((a, i) => a + batteryKwh(i.row.dcInput), 0);
  const comboEligible = invKw > 0 && batKwh > 0 && batKwh >= invKw;
  const comboHint =
    invKw > 0 && batKwh === 0
      ? `Add a Deye battery of ${invKw} kWh or more to offer 10-year warranty on inverter + battery.`
      : invKw > 0 && batKwh < invKw
        ? `Battery ${batKwh} kWh is below inverter ${invKw} kW — choose ${invKw} kWh or more for the 10-year combo warranty.`
        : batKwh > 0 && invKw === 0
          ? `Add a Deye hybrid inverter up to ${batKwh} kW to offer 10-year warranty on inverter + battery.`
          : "";
  const suggestions = !comboHint
    ? []
    : invKw > 0
      ? partnerRows.concat(pricedRows).filter((i) => isDeyeBattery(i.line.type, i.row) && batKwh + batteryKwh(i.row.dcInput) >= invKw && !selected.includes(i.key)).slice(0, 3)
      : partnerRows.concat(pricedRows).filter((i) => i.line.type === "hybrid" && inverterKw(i.row.inverterRating) <= batKwh && !selected.includes(i.key)).slice(-3);

  const message = useMemo(() => {
    // Client price may include GST (inverters: Dist + GST), so its ex-GST base is client ÷ (1 + GST).
    const base = (r: InverterRow, line: ProductPricing) => {
      const e = effectivePrices(r, line);
      const g = line.gstRate ?? GST_RATE;
      if (basis === "client" && e.client !== undefined) return e.client / (line.clientExGst ? 1 : 1 + g);
      if (basis === "our" && e.our !== undefined) return e.our;
      if (basis === "distributor" && r.distributorPrice) return r.distributorPrice;
      if (basis === "dealer" && r.dealerPrice) return r.dealerPrice;
      return e.client !== undefined ? e.client / (line.clientExGst ? 1 : 1 + g) : r.dealerPrice || e.our || r.distributorPrice;
    };
    const blocks = rows.map(({ row: r, line }) => {
      const gst = line.gstRate ?? GST_RATE;
      const pct = Math.round(gst * 100);
      const ex = base(r, line) * (1 + markup / 100);
      const tax = ex * gst;
      const { kw, mppt } = parseDc(r.dcInput);
      const price =
        gstStyle === "incl"
          ? `*${formatInr(ex + tax)}* (incl. ${pct}% GST)`
          : gstStyle === "extra"
            ? `*${formatInr(ex)}* + ${pct}% GST ${formatInr(tax)} = *${formatInr(ex + tax)}*`
            : `*${formatInr(ex)}* + ${pct}% GST extra`;
      if (isDeyeBattery(line.type, r))
        return [
          `*Deye Lithium Battery — ${scrub(r.inverterRating)}*${r.modelNo ? ` (${scrub(r.modelNo)})` : ""}`,
          `${r.dcInput} · LiFePO4`,
          "6000+ charging cycles",
          `Price: ${price}`,
        ].join("\n");
      if (line.type === "volta-battery")
        return [
          `*Volta Lithium Battery — ${scrub(r.inverterRating)} ${scrub(r.modelNo)}*`,
          ["LiFePO4", /master/i.test(r.dcInput) && "Master–Slave (parallel expandable)"].filter(Boolean).join(" · "),
          "4500 charging cycles at 80% DoD",
          `Price: ${price}`,
        ].join("\n");
      const spec = line.clientExGst ? r.dcInput : [mppt && `${mppt} MPPT`, kw && `supports up to ${kw} kW panels`].filter(Boolean).join(" · ");
      const title = line.type === "hybrid" && rows.some((i) => i.line.type !== "hybrid") ? `Deye Hybrid Inverter — ${scrub(r.inverterRating)}` : scrub(r.inverterRating);
      return [`*${title}*${r.modelNo ? ` — ${scrub(r.modelNo)}` : ""}`, spec, `Price: ${price}`].filter(Boolean).join("\n");
    });
    const warrantyText = scrub(product.terms.warranty.split(".")[0] || "");
    const warrantyYears = warrantyText.match(/(\d+)\s*years?/i)?.[1];
    const transportLine =
      transport === "included"
        ? "• Free transportation (no extra cost)"
        : transport === "actual"
          ? "• Transportation: extra, as per actual"
          : `• Transportation: ${formatInr(transportAmt)} extra`;
    const points = [
      comboEligible && showCombo
        ? "• 10-year warranty on both inverter and battery (Deye inverter + battery combo)"
        : showWarranty && warrantyText && `• Genuine product with ${warrantyYears ? `${warrantyYears}-year${/manufactur/i.test(warrantyText) ? " manufacturer" : ""} warranty` : `warranty: ${warrantyText}`}`,
      showTransport && transportLine,
      `• Price valid for ${validity || "7 days"}, subject to stock availability`,
    ].filter(Boolean) as string[];
    return [
      `Namaste${name.trim() ? ` ${name.trim()}` : ""} 🙏`,
      ...(intro.trim() ? ["", scrub(intro.trim())] : []),
      "",
      ...(blocks.length ? blocks.flatMap((b, i) => (i ? ["", b] : [b])) : ["(select models above)"]),
      "",
      ...points,
      ...(closing.trim() ? ["", scrub(closing.trim())] : []),
    ].join("\n");
  }, [rows, basis, markup, gstStyle, product, name, validity, showTransport, transport, transportAmt, showWarranty, showCombo, comboEligible, intro, closing]);

  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      toast("Message copied — paste it in WhatsApp");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast("Copy blocked by the browser — select the text and copy", "error");
    }
  }

  return (
    <div className="mt-8 rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
      <h2 className="font-display text-xl font-medium text-foreground">WhatsApp Price Message</h2>
      <p className="mt-1 text-sm text-muted">Pick models and send instantly. The message has no company, supplier or contact details.</p>

      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground/80">Models ({rows.length} selected)</span>
              <span className="space-x-3 text-xs">
                <button type="button" onClick={() => setSelected((s) => [...new Set([...s, ...pricedRows.map((i) => i.key)])])} className="font-semibold text-brand-red hover:underline">All</button>
                <button type="button" onClick={() => setSelected([])} className="font-semibold text-muted hover:underline">None</button>
              </span>
            </div>
            <div className="mt-2 max-h-64 space-y-1 overflow-y-auto rounded-lg border border-black/5 p-2">
              {pricedRows.map(({ key, row: r }) => (
                <label key={key} className="flex cursor-pointer items-center gap-2 rounded px-2 py-1 text-sm hover:bg-surface">
                  <input type="checkbox" checked={selected.includes(key)} onChange={() => toggle(key)} />
                  <span>{r.inverterRating} <span className="text-muted/70">{r.modelNo}</span></span>
                </label>
              ))}
              {partner && partnerRows.length > 0 && (
                <>
                  <p className="mt-2 border-t border-black/5 px-2 pt-2 text-xs font-medium uppercase tracking-[0.12em] text-muted/70">
                    Add from {partner.type === "hybrid" ? "Deye Hybrid Inverters" : "Deye Lithium Batteries"} (combo)
                  </p>
                  {partnerRows.map(({ key, row: r }) => (
                    <label key={key} className="flex cursor-pointer items-center gap-2 rounded px-2 py-1 text-sm hover:bg-surface">
                      <input type="checkbox" checked={selected.includes(key)} onChange={() => toggle(key)} />
                      <span>{r.inverterRating} <span className="text-muted/70">{r.modelNo}</span></span>
                    </label>
                  ))}
                </>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-foreground/80">
              Recipient name (optional)
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rahul ji" className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm font-normal focus:border-brand-red focus:outline-none" />
            </label>
            <label className="text-sm font-semibold text-foreground/80">
              Price basis
              <select value={basis} onChange={(e) => setBasis(e.target.value as Basis)} className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm font-normal focus:border-brand-red focus:outline-none">
                {bases.map((b) => (
                  <option key={b.id} value={b.id}>{b.label}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-semibold text-foreground/80">
              Markup %
              <input type="number" min={0} step={0.5} value={markup} onChange={(e) => setMarkup(Number(e.target.value) || 0)} className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm font-normal focus:border-brand-red focus:outline-none" />
            </label>
            <label className="text-sm font-semibold text-foreground/80">
              Valid for
              <input value={validity} onChange={(e) => setValidity(e.target.value)} className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm font-normal focus:border-brand-red focus:outline-none" />
            </label>
          </div>
          <fieldset>
            <legend className="text-sm font-semibold text-foreground/80">GST in message</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {([
                ["incl", `Including ${Math.round(gst * 100)}% GST`],
                ["extra", "GST shown separately"],
                ["excl", "Without GST (+ GST extra)"],
              ] as [GstStyle, string][]).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setGstStyle(id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${gstStyle === id ? "bg-green-600 text-white" : "border border-black/10 text-muted hover:border-green-500"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground/80">
              <input type="checkbox" checked={showTransport} onChange={(e) => setShowTransport(e.target.checked)} />
              Transportation line
            </label>
            {showTransport && (
              <div className="flex flex-wrap items-center gap-2 pl-6">
                {([
                  ["included", "Free (included)"],
                  ["actual", "Extra as per actual"],
                  ["exact", "Exact amount"],
                ] as [Transport, string][]).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTransport(id)}
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${transport === id ? "bg-green-600 text-white" : "border border-black/10 text-muted hover:border-green-500"}`}
                  >
                    {label}
                  </button>
                ))}
                {transport === "exact" && (
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={transportAmt}
                    onChange={(e) => setTransportAmt(Number(e.target.value) || 0)}
                    aria-label="Transportation amount"
                    className="w-32 rounded-lg border border-black/10 px-3 py-1.5 text-sm focus:border-brand-red focus:outline-none"
                  />
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/80">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={showWarranty} onChange={(e) => setShowWarranty(e.target.checked)} />
              Warranty line
            </label>
            {comboEligible && (
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={showCombo} onChange={(e) => setShowCombo(e.target.checked)} />
                10-year combo warranty line
              </label>
            )}
          </div>
          {comboEligible && (
            <p className="rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-800">
              ✓ Combo eligible: battery {batKwh} kWh ≥ inverter {invKw} kW → 10-year warranty on both is added to the message.
            </p>
          )}
          {comboHint && (
            <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
              <p className="font-semibold">💡 {comboHint}</p>
              {suggestions.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {suggestions.map(({ key, row: r }) => (
                    <button key={key} type="button" onClick={() => toggle(key)} className="rounded-full border border-amber-400 bg-white px-3 py-1 font-semibold hover:bg-amber-100">
                      + {r.inverterRating} {r.modelNo}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          <div className="hidden">
          </div>

          <label className="block text-sm font-semibold text-foreground/80">
            Opening line
            <input value={intro} onChange={(e) => setIntro(e.target.value)} className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm font-normal focus:border-brand-red focus:outline-none" />
          </label>
          <label className="block text-sm font-semibold text-foreground/80">
            Closing line
            <input value={closing} onChange={(e) => setClosing(e.target.value)} className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm font-normal focus:border-brand-red focus:outline-none" />
          </label>
          <div className="-mt-2 flex flex-wrap gap-2">
            {CLOSINGS.map((c, i) => (
              <button
                key={c}
                type="button"
                onClick={() => setClosing(c)}
                title={c}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${closing === c ? "bg-green-600 text-white" : "border border-black/10 text-muted hover:border-green-500"}`}
              >
                {["Book & lock price", "Reserved rate", "Quick yes"][i]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="text-sm font-semibold text-foreground/80">Preview</span>
          <pre data-testid="wa-preview" className="mt-2 min-h-64 whitespace-pre-wrap rounded-lg bg-[#e7ffdb] p-4 font-sans text-sm leading-relaxed text-foreground">{message}</pre>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" onClick={copy} disabled={!rows.length} className="rounded-full border border-black/10 px-5 py-2.5 text-sm font-semibold text-foreground/80 hover:border-green-500 disabled:opacity-40">
              {copied ? "Copied ✓" : "Copy message"}
            </button>
            <a
              href={rows.length ? `https://wa.me/?text=${encodeURIComponent(message)}` : undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!rows.length}
              className={`rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1ebe5a] ${rows.length ? "" : "pointer-events-none opacity-40"}`}
            >
              Open in WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
