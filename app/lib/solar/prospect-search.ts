// Server-only OpenStreetMap search (Nominatim + Overpass), shared by the admin page route and the Copilot.
import { distanceKm, overpassQuery, parseElements, type OsmEl, type Prospect, type TypeId } from "./prospects";

const UA = "AstralSolarAdmin/1.0 (+https://www.solarastral.com)";
const MIRRORS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://overpass.private.coffee/api/interpreter"];

async function fetchJson(url: string, init: RequestInit = {}, ms = 30000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, { ...init, signal: ctrl.signal, headers: { "User-Agent": UA, Accept: "application/json", ...(init.headers ?? {}) } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  } finally {
    clearTimeout(t);
  }
}

async function geocode(q: string) {
  const ll = q.match(/^(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)$/);
  if (ll) return { lat: +ll[1], lon: +ll[2], label: q };
  const params = new URLSearchParams({ format: "json", limit: "1", countrycodes: "in", ...(/^\d{6}$/.test(q) ? { postalcode: q } : { q }) });
  const hits = (await fetchJson(`https://nominatim.openstreetmap.org/search?${params}`)) as { lat: string; lon: string; display_name: string }[];
  if (!hits[0]) throw new Error(`"${q}" not found — try a city, area or 6-digit pincode.`);
  return { lat: +hits[0].lat, lon: +hits[0].lon, label: hits[0].display_name.split(",").slice(0, 3).join(",").trim() };
}


const cache = new Map<string, { at: number; data: { place: { lat: number; lon: number; label: string }; prospects: Prospect[]; at: number } }>();
let lastCall = 0;

export async function searchProspects(q: string, radiusKm: number, types: TypeId[]) {
  const key = `${q.toLowerCase()}|${radiusKm}|${[...types].sort().join("+")}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < 24 * 3600e3) return { ...hit.data, source: "cache" as const };
  if (Date.now() - lastCall < 3000) throw new Error("One search at a time — wait a few seconds.");
  lastCall = Date.now();
  const place = await geocode(q);
  const query = overpassQuery(place.lat, place.lon, radiusKm * 1000, types);
  let els: OsmEl[] | null = null;
  let last = "no server answered";
  for (const url of MIRRORS) {
    try {
      const j = (await fetchJson(url, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: `data=${encodeURIComponent(query)}` }, 45000)) as { elements?: OsmEl[]; remark?: string };
      if (j.remark && /error|timed out|out of memory/i.test(j.remark)) { last = j.remark.slice(0, 80); continue; }
      els = j.elements ?? [];
      break;
    } catch (e) {
      last = e instanceof Error ? (e.name === "AbortError" ? "timeout" : e.message) : String(e);
    }
  }
  if (!els) throw new Error(`OpenStreetMap is busy (${last}). Try again shortly or use a smaller radius.`);
  const prospects = parseElements(els).filter((p) => distanceKm(place, p) <= radiusKm * 1.03);
  const data = { place, prospects, at: Date.now() };
  cache.set(key, { at: Date.now(), data });
  return { ...data, source: "live" as const };
}
