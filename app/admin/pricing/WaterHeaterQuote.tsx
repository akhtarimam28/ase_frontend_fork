"use client";

import { useState } from "react";
import {
  INSTALL_RATE_OUTSIDE,
  INSTALL_RATE_RANCHI,
  TRANSPORT_ORIGIN,
  TRANSPORT_RATE_PER_KM,
  computeClientPriceWithGst,
  computeTransport,
  parseLitres,
  type ProductPricing,
} from "./data";

function formatInr(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function WaterHeaterQuote({ product }: { product: ProductPricing }) {
  const [clientName, setClientName] = useState("");
  const [rowId, setRowId] = useState(product.rows[0]?.id ?? "");
  const [insideRanchi, setInsideRanchi] = useState(true);
  const [km, setKm] = useState(0);
  const [copied, setCopied] = useState(false);

  const row = product.rows.find((r) => r.id === rowId) ?? product.rows[0];
  if (!row) return null;

  const litres = parseLitres(row.inverterRating);
  const [rateMin, rateMax] = insideRanchi ? INSTALL_RATE_RANCHI : INSTALL_RATE_OUTSIDE;
  const locationLabel = insideRanchi ? "Inside Ranchi" : "Outside Ranchi";
  const price = computeClientPriceWithGst(row.distributorPrice);
  const installMin = litres * rateMin;
  const installMax = litres * rateMax;
  const transport = computeTransport(km);

  const message = [
    `Namaste${clientName.trim() ? ` ${clientName.trim()}` : ""} 🙏`,
    "",
    "*Supreme Solar ETC Glass Lined Solar Water Heater (Classic Plus)*",
    `Model: ${row.inverterRating} | ${row.modelNo}${row.dcInput && row.dcInput !== "-" ? ` | ${row.dcInput} users` : ""}`,
    "",
    `Price: ${formatInr(price)} (incl. 5% GST)`,
    `Installation (${locationLabel}): ${formatInr(installMin)} – ${formatInr(installMax)} (₹${rateMin}–${rateMax}/litre)`,
    `Transport (${TRANSPORT_ORIGIN} → site, ${km} km): ${formatInr(transport)}`,
    "",
    `*Approx. Total: ${formatInr(price + installMin + transport)} – ${formatInr(price + installMax + transport)}*`,
    "",
    "Note:",
    "• Installation mein sirf product assembly shamil hai. Plumbing ka kaam aapke plumber karenge.",
    "• 10 years guarantee | Water hardness up to 4000 PPM",
    "• 100% advance payment before delivery",
    "• Price valid for 7 days",
    "",
    "— Astral Solar and Engineering",
  ].join("\n");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked; user can still select the text manually
    }
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm focus:border-brand-red focus:outline-none";

  return (
    <div className="mt-10 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
      <h2 className="font-display text-xl font-medium text-foreground">WhatsApp Quote</h2>
      <p className="mt-1 text-sm text-muted">
        Client price = Below 1 Lakh price + 15% margin + 5% GST. Transport = km × 2 × ₹
        {TRANSPORT_RATE_PER_KM}.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="text-sm font-semibold text-foreground/80">Client Name</label>
          <input value={clientName} onChange={(e) => setClientName(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="text-sm font-semibold text-foreground/80">Model</label>
          <select value={row.id} onChange={(e) => setRowId(e.target.value)} className={inputClass}>
            {product.rows.map((r) => (
              <option key={r.id} value={r.id}>
                {r.inverterRating} ({r.modelNo})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold text-foreground/80">Location</label>
          <select
            value={insideRanchi ? "inside" : "outside"}
            onChange={(e) => setInsideRanchi(e.target.value === "inside")}
            className={inputClass}
          >
            <option value="inside">Inside Ranchi (₹{INSTALL_RATE_RANCHI.join("–")}/litre)</option>
            <option value="outside">Outside Ranchi (₹{INSTALL_RATE_OUTSIDE.join("–")}/litre)</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold text-foreground/80">Distance from {TRANSPORT_ORIGIN} (km)</label>
          <input
            type="number"
            min={0}
            value={km}
            onChange={(e) => setKm(Number(e.target.value) || 0)}
            className={inputClass}
          />
        </div>
      </div>

      <textarea readOnly value={message} rows={18} className={`${inputClass} font-mono`} />

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-muted hover:border-brand-red"
        >
          {copied ? "Copied ✓" : "Copy Message"}
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          Open WhatsApp
        </a>
      </div>
    </div>
  );
}
