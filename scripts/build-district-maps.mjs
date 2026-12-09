// Generates app/lib/district-maps.ts — one SVG travel map per district: boundary path, HQ pin and a pin
// for every locality in locations-data.ts with straight-line + estimated road distance and drive time.
//
//   node scripts/build-district-maps.mjs
//
// Boundaries: Census 2011 via github.com/udit-001/india-maps-data (same source as jharkhand-map.ts).
// Locality coordinates: OpenStreetMap Nominatim (1 req/s), cached in scripts/.geocode-cache.json so
// re-runs only geocode new localities. Points that fall outside their district are dropped.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const CACHE_FILE = path.join(ROOT, "scripts/.geocode-cache.json");
const OUT_FILE = path.join(ROOT, "app/lib/district-maps.ts");
const GEOJSON_URL = "https://raw.githubusercontent.com/udit-001/india-maps-data/main/geojson/states/jharkhand.geojson";
// City-centre HQ points where Nominatim returns a block/district centroid instead of the town centre.
const HQ_OVERRIDE = { ranchi: [85.324, 23.37], bokaro: [86.151, 23.668] };
const W = 600, H = 480, PAD = 24;

// ---- read DISTRICTS out of locations-data.ts without a TS toolchain ----
const src = fs.readFileSync(path.join(ROOT, "app/lib/locations-data.ts"), "utf8");
const rowsSrc = src.slice(src.indexOf("const ROWS: Row[] = ["), src.indexOf("];", src.indexOf("const ROWS: Row[] = [")) + 2);
const ROWS = new Function(`return ${rowsSrc.replace(/^const ROWS: Row\[\] = /, "").replace(/;$/, "")}`)();
const slugify = (s) => s.toLowerCase().replace(/\(.*?\)/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const DISTRICTS = ROWS.map(([slug, label, city, , , localities]) => {
  const seen = new Set();
  return {
    slug, label, city,
    localities: localities.split(", ").map((l) => ({ slug: slugify(l), label: l })).filter((l) => !seen.has(l.slug) && seen.add(l.slug)),
  };
});

// ---- geometry helpers ----
const rings = (geom) => (geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates).flat();
const inRing = ([x, y], ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const inGeom = (pt, geom) => (geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates).some((poly) => inRing(pt, poly[0]));
const haversine = ([lon1, lat1], [lon2, lat2]) => {
  const r = Math.PI / 180, a = Math.sin(((lat2 - lat1) * r) / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lon2 - lon1) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
};

// ---- geocoding ----
const cache = fs.existsSync(CACHE_FILE) ? JSON.parse(fs.readFileSync(CACHE_FILE, "utf8")) : {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function nominatim(q, bbox) {
  if (q in cache) return cache[q];
  const [minX, minY, maxX, maxY] = bbox;
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=in&bounded=1&viewbox=${minX},${maxY},${maxX},${minY}&q=${encodeURIComponent(q)}`;
  await sleep(1100);
  const res = await fetch(url, { headers: { "User-Agent": "solarastral.com district-map builder" } });
  if (!res.ok) throw new Error(`Nominatim ${res.status} for ${q}`);
  const [hit] = await res.json();
  cache[q] = hit ? [+(+hit.lon).toFixed(5), +(+hit.lat).toFixed(5)] : null;
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 1));
  return cache[q];
}
async function locate(label, d, geom, bbox) {
  for (const q of [`${label}, ${d.city}`, `${label}, ${d.label.replace(/ \(.*\)$/, "")}`, label]) {
    const pt = await nominatim(q, bbox);
    if (pt && inGeom(pt, geom)) return pt;
  }
  return null;
}

// ---- main ----
const geo = await (await fetch(GEOJSON_URL)).json();
const feature = (slug) => geo.features.find((f) => slugify(f.properties.district) === slug);
const out = {};

for (const d of DISTRICTS) {
  const f = feature(d.slug);
  if (!f) { console.warn(`! no boundary for ${d.slug}`); continue; }
  const pts = rings(f.geometry).flat();
  const bbox = [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))];
  const cos = Math.cos((((bbox[1] + bbox[3]) / 2) * Math.PI) / 180);
  const k = Math.min((W - 2 * PAD) / ((bbox[2] - bbox[0]) * cos), (H - 2 * PAD) / (bbox[3] - bbox[1]));
  const offX = (W - (bbox[2] - bbox[0]) * cos * k) / 2, offY = (H - (bbox[3] - bbox[1]) * k) / 2;
  const proj = ([lon, lat]) => [+((lon - bbox[0]) * cos * k + offX).toFixed(1), +((bbox[3] - lat) * k + offY).toFixed(1)];

  // Leaflet wants [lat, lng]; drop vertices closer than ~200 m to keep the bundle small.
  const ll = ([lon, lat]) => [+lat.toFixed(4), +lon.toFixed(4)];
  const boundary = rings(f.geometry).map((ring) => {
    const kept = [];
    for (const p of ring) {
      const last = kept[kept.length - 1];
      if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) >= 0.002) kept.push(p);
    }
    return kept.map(ll);
  });

  const hqGeo = HQ_OVERRIDE[d.slug] ?? (await locate(d.city, d, f.geometry, bbox)) ?? [(bbox[0] + bbox[2]) / 2, (bbox[1] + bbox[3]) / 2];
  const [hx, hy] = proj(hqGeo);
  const [hlat, hlng] = ll(hqGeo);

  const points = [];
  const missed = [];
  for (const l of d.localities) {
    const pt = l.label === d.city ? hqGeo : await locate(l.label, d, f.geometry, bbox);
    if (!pt) { missed.push(l.label); continue; }
    // Generic hits often collapse onto the HQ or onto another locality — drop rather than mislabel.
    const [x, y] = proj(pt);
    if ((l.label !== d.city && x === hx && y === hy) || points.some((p) => p.x === x && p.y === y)) { missed.push(l.label); continue; }
    const km = haversine(hqGeo, pt);
    const road = km * 1.3;
    const min = Math.max(5, Math.round(((road / (road < 10 ? 20 : 35)) * 60) / 5) * 5);
    const [lat, lng] = ll(pt);
    points.push({ slug: l.slug, label: l.label, x, y, lat, lng, km: Math.round(road), min, tier: road < 10 ? "core" : road < 35 ? "town" : "outer" });
  }
  points.sort((a, b) => a.km - b.km);
  out[d.slug] = {
    bounds: [ll([bbox[0], bbox[1]]), ll([bbox[2], bbox[3]])],
    boundary,
    hq: { lat: hlat, lng: hlng, label: d.city },
    points: points.map(({ x, y, ...p }) => p),
  };
  console.log(`${d.slug}: ${points.length}/${d.localities.length} placed${missed.length ? ` — missed: ${missed.join(", ")}` : ""}`);
}

fs.writeFileSync(
  OUT_FILE,
  `// Generated by scripts/build-district-maps.mjs — do not edit by hand.
// Boundaries: Census 2011 (github.com/udit-001/india-maps-data). Locality positions: © OpenStreetMap contributors (Nominatim).
// km = estimated road distance from the district HQ (straight line × 1.3); min = approximate drive time.
export type Tier = "core" | "town" | "outer";
export type LatLng = [lat: number, lng: number];
export type MapPoint = { slug: string; label: string; lat: number; lng: number; km: number; min: number; tier: Tier };
export type DistrictMapData = { bounds: [LatLng, LatLng]; boundary: LatLng[][]; hq: { lat: number; lng: number; label: string }; points: MapPoint[] };

export const DISTRICT_MAPS: Record<string, DistrictMapData> = ${JSON.stringify(out)};
`,
);
console.log(`wrote ${path.relative(ROOT, OUT_FILE)}`);
