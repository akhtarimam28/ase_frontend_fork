// Instant, deterministic answers for obvious calculator questions — no LLM tokens spent.
import { gstCalc } from "../solar/calc";
import { CITIES, DEPOT, approxPoint, mapsDirections, optimiseRoute } from "../solar/routing";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const num = (s: string) => Number(s.replace(/,/g, ""));

export function fastAnswer(q: string): string | null {
  const t = q.toLowerCase();
  // Only short, single-intent questions; anything conversational goes to the AI.
  if (t.length > 160 || /\b(aur|and|then|phir|kyun|why|message|draft|quote|quotation)\b/.test(t)) return null;

  // "route bokaro ramgarh khunti" / "site visit route: X, Y"
  if (/\broute\b|rasta|visit order/.test(t)) {
    const names = Object.keys(CITIES).filter((c) => c !== DEPOT && t.includes(c.toLowerCase()));
    if (names.length >= 2) {
      const r = optimiseRoute(CITIES[DEPOT], names.map((n, i) => ({ id: String(i), name: n, pt: approxPoint(`${i}-${n}`, n)! })));
      return [
        `**Best route from ${DEPOT}** (${r.exact ? "exact optimum" : "heuristic"})`,
        "",
        `${DEPOT} → ${r.order.map((s) => s.name).join(" → ")} → ${DEPOT}`,
        "",
        `| Distance | Drive time | Fuel |`,
        `|---|---|---|`,
        `| ${r.km} km | ${r.hours} h | ${r.fuelLitres} L (~${inr(r.fuelLitres * 100)}) |`,
        "",
        `[Open in Google Maps](${mapsDirections(CITIES[DEPOT], r.order)})`,
        "",
        "_Town-centre estimates; save site GPS on leads for exact points._",
      ].join("\n");
    }
  }

  // "gst 105000 5% inclusive" / "1,00,000 pe 18% gst"
  const g = t.match(/(\d[\d,]*(?:\.\d+)?)\s*(?:rs|₹|rupees)?[^%\d]{0,20}?(5|12|18|28)\s*%/) ?? t.match(/(5|12|18|28)\s*%[^\d]{0,20}?(\d[\d,]*(?:\.\d+)?)/);
  if (/gst/.test(t) && g) {
    const [amt, rate] = /%[^\d]{0,20}?\d/.test(g[0]) && !g[0].trim().match(/^\d[\d,]*\s/) && g[1].length <= 2 ? [num(g[2]), Number(g[1])] : [num(g[1]), Number(g[2])];
    if (!amt || ![5, 12, 18, 28].includes(rate)) return null;
    const inclusive = /incl|inclusive|including|ke saath|sahit|with gst/.test(t);
    const inter = /igst|inter[- ]?state|out of state|bahar/.test(t);
    const r = gstCalc({ amount: amt, rate: rate / 100, inclusive, interState: inter });
    return [
      `**GST ${rate}% on ${inr(amt)}** (${inclusive ? "amount includes GST" : "GST extra"})`,
      "",
      "| Taxable | GST | Total |",
      "|---|---|---|",
      `| ${inr(r.taxable)} | ${inr(r.gst)} | ${inr(r.total)} |`,
      "",
      "igst" in r.split ? `IGST ${inr(r.split.igst!)}` : `CGST ${inr(r.split.cgst!)} + SGST ${inr(r.split.sgst!)}`,
    ].join("\n");
  }
  return null;
}
