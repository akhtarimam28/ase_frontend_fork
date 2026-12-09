// Prospect finder (ported from the Solar OS prototype): businesses near a place that are good solar candidates.
// Data: OpenStreetMap via Overpass/Nominatim (free, © OpenStreetMap contributors, ODbL). Estimates are rough and labelled.
/* eslint-disable */
export type TypeId = 'factory' | 'warehouse' | 'hospital' | 'hotel' | 'school' | 'mall' | 'fuel' | 'hall' | 'apartments' | 'pump'
export interface PType { id: TypeId; label: string; emoji: string; category: 'industrial' | 'commercial'; sel: string[]; demand: number; levels: number; intensity: number; fixedUnits: number; pitch: string }
export const PROSPECT_TYPES: PType[] = [
  { id: 'factory', label: 'Factory / workshop', emoji: '🏭', category: 'industrial', sel: ['["industrial"]', '["building"="industrial"]', '["man_made"="works"]'], demand: 40, levels: 1, intensity: 8, fixedUnits: 15000, pitch: 'daytime machine load + large flat roof' },
  { id: 'warehouse', label: 'Warehouse / cold storage', emoji: '📦', category: 'industrial', sel: ['["building"="warehouse"]', '["industrial"~"^(warehouse|cold_storage|depot)$"]', '["shop"="wholesale"]'], demand: 34, levels: 1, intensity: 2, fixedUnits: 4000, pitch: 'huge roof, refrigeration runs all day' },
  { id: 'hospital', label: 'Hospital / nursing home', emoji: '🏥', category: 'commercial', sel: ['["amenity"~"^(hospital|nursing_home)$"]', '["healthcare"="hospital"]'], demand: 34, levels: 3, intensity: 15, fixedUnits: 9000, pitch: '24×7 load, high bills, backup matters' },
  { id: 'hotel', label: 'Hotel / guest house', emoji: '🏨', category: 'commercial', sel: ['["tourism"~"^(hotel|guest_house|motel|hostel)$"]'], demand: 30, levels: 3, intensity: 12, fixedUnits: 6000, pitch: 'AC + geyser load, hot-water and daytime use' },
  { id: 'school', label: 'School / college', emoji: '🏫', category: 'commercial', sel: ['["amenity"~"^(school|college|university)$"]'], demand: 28, levels: 2, intensity: 3, fixedUnits: 3500, pitch: 'purely daytime load, big open roof' },
  { id: 'mall', label: 'Mall / supermarket', emoji: '🛍️', category: 'commercial', sel: ['["shop"~"^(mall|supermarket|department_store)$"]'], demand: 34, levels: 2, intensity: 14, fixedUnits: 12000, pitch: 'heavy AC and lighting in daytime' },
  { id: 'fuel', label: 'Petrol pump', emoji: '⛽', category: 'commercial', sel: ['["amenity"="fuel"]'], demand: 26, levels: 1, intensity: 6, fixedUnits: 2500, pitch: 'canopy roof, steady daytime pumps' },
  { id: 'hall', label: 'Marriage hall / banquet', emoji: '🎉', category: 'commercial', sel: ['["amenity"="events_venue"]', '["leisure"="banquet_hall"]'], demand: 24, levels: 1, intensity: 3, fixedUnits: 2500, pitch: 'large roof, high seasonal AC load' },
  { id: 'apartments', label: 'Apartment / housing society', emoji: '🏢', category: 'commercial', sel: ['["building"="apartments"]'], demand: 22, levels: 4, intensity: 4, fixedUnits: 3000, pitch: 'common-area load (lifts, pumps, lights)' },
  { id: 'pump', label: 'Water works / pumping', emoji: '💧', category: 'commercial', sel: ['["man_made"~"^(water_works|pumping_station|water_tower)$"]'], demand: 26, levels: 1, intensity: 6, fixedUnits: 3500, pitch: 'motor load — solar pump / net-metered plant' },
]
export const TYPE_BY_ID = Object.fromEntries(PROSPECT_TYPES.map(t => [t.id, t])) as Record<TypeId, PType>

export interface Prospect {
  id: string; name: string; type: TypeId; lat: number; lon: number; addr: string; city?: string; postcode?: string
  phone?: string; mobile?: string; website?: string; email?: string; hours?: string
  roofM2?: number; roofKind?: 'building' | 'site'; score: number; tier: 'Hot' | 'Warm' | 'Cold'; reasons: string[]; estKw?: number; demo?: boolean
}
export interface OsmEl { type: 'node' | 'way' | 'relation'; id: number; lat?: number; lon?: number; bounds?: { minlat: number; minlon: number; maxlat: number; maxlon: number }; geometry?: { lat: number; lon: number }[]; tags?: Record<string, string> }

/** Rough rooftop potential: 60% of footprint usable, ~9 m² per kW; capped by typical demand of that business. */
export function estKw(type: TypeId, roofM2?: number) {
  const t = TYPE_BY_ID[type]
  const demandKw = Math.round((t.fixedUnits / (4.2 * 30)) * 10) / 10
  if (!roofM2) return Math.min(demandKw, 25)
  return Math.max(1, Math.round(Math.min((roofM2 * 0.6) / 9, demandKw * 2.5) * 10) / 10)
}

export function overpassQuery(lat: number, lon: number, radiusM: number, types: TypeId[]): string {
  const dLat = radiusM / 110540, dLon = radiusM / (111320 * Math.cos((lat * Math.PI) / 180))
  const bb = `(${(lat - dLat).toFixed(5)},${(lon - dLon).toFixed(5)},${(lat + dLat).toFixed(5)},${(lon + dLon).toFixed(5)})`
  const blocks = types.map(id => {
    const t = TYPE_BY_ID[id]
    return `(\n${t.sel.map(x => `  nwr${x}["name"]${bb};`).join('\n')}\n);\nout tags geom ${t.demand >= 30 ? 60 : 40};`
  })
  return `[out:json][timeout:50];\n${blocks.join('\n')}`
}

export function polygonArea(g: { lat: number; lon: number }[]): number {
  if (g.length < 4) return 0
  const lat0 = g[0].lat * (Math.PI / 180), kx = 111320 * Math.cos(lat0), ky = 110540
  const pts = g.map(q => ({ x: (q.lon - g[0].lon) * kx, y: (q.lat - g[0].lat) * ky })) // relative to the first point: keeps numbers small
  let a = 0
  for (let i = 0; i < pts.length - 1; i++) a += pts[i].x * pts[i + 1].y - pts[i + 1].x * pts[i].y
  return Math.abs(a) / 2
}

export function parsePhone(raw?: string): { display?: string; mobile?: string } {
  if (!raw) return {}
  const list = raw.split(/[;,/]/).map(s => s.trim()).filter(Boolean)
  let mobile: string | undefined
  for (const r of list) {
    // "0651 2345678" / "0651-2345678" is an STD landline even though its digits could pass for a mobile
    if (/^\+?(?:91[\s-]?)?0?\d{2,4}[\s-]\d{5,8}$/.test(r)) continue
    let d = r.replace(/\D/g, '')
    if (d.startsWith('91') && d.length === 12) d = d.slice(2)
    else if (d.startsWith('0') && d.length === 11) d = d.slice(1)
    if (d.length === 10 && /^[6-9]/.test(d)) { mobile = d; break }
  }
  return { display: list[0], mobile }
}

const typeOf = (t: Record<string, string>): TypeId | null => {
  if (t.industrial && /warehouse|cold_storage|depot/.test(t.industrial)) return 'warehouse'
  if (t.building === 'warehouse' || t.shop === 'wholesale') return 'warehouse'
  if (t.industrial || t.building === 'industrial' || t.man_made === 'works') return 'factory'
  if (/^(hospital|nursing_home)$/.test(t.amenity ?? '') || t.healthcare === 'hospital') return 'hospital'
  if (/^(hotel|guest_house|motel|hostel)$/.test(t.tourism ?? '')) return 'hotel'
  if (/^(school|college|university)$/.test(t.amenity ?? '')) return 'school'
  if (/^(mall|supermarket|department_store)$/.test(t.shop ?? '')) return 'mall'
  if (t.amenity === 'fuel') return 'fuel'
  if (t.amenity === 'events_venue' || t.leisure === 'banquet_hall') return 'hall'
  if (t.building === 'apartments') return 'apartments'
  if (/^(water_works|pumping_station|water_tower)$/.test(t.man_made ?? '')) return 'pump'
  return null
}

/** Scores how promising a business is as a solar customer (0–100). Only uses what the map data says. */
export function scoreProspect(p: Omit<Prospect, 'score' | 'tier' | 'reasons' | 'estKw'>): Pick<Prospect, 'score' | 'tier' | 'reasons'> {
  const t = TYPE_BY_ID[p.type]
  const reasons: string[] = [`${t.label}: ${t.pitch}`]
  let s = t.demand
  const a = p.roofM2
  if (a === undefined) { s += 8; reasons.push('Roof size unknown (only a point on the map)') }
  else { const r = a >= 2000 ? 30 : a >= 800 ? 25 : a >= 300 ? 18 : a >= 120 ? 10 : a >= 40 ? 4 : 0; s += r; reasons.push(`Roof ≈ ${Math.round(a).toLocaleString('en-IN')} m²${p.roofKind === 'site' ? ' (from site outline)' : ''}`) }
  if (p.mobile) { s += 15; reasons.push('Mobile number listed') } else if (p.phone) { s += 10; reasons.push('Landline listed') } else if (p.website) { s += 6; reasons.push('Website listed') } else reasons.push('No contact listed — check Google listing')
  if (p.website || p.hours) s += 5
  if (/solar/i.test(p.name)) { s -= 30; reasons.push('Name mentions “solar” — may already have it') }
  s = Math.max(0, Math.min(100, Math.round(s)))
  return { score: s, tier: s >= 65 ? 'Hot' : s >= 45 ? 'Warm' : 'Cold', reasons }
}

export function parseElements(els: OsmEl[]): Prospect[] {
  const out: Prospect[] = []
  const seen = new Set<string>(), ids = new Set<string>()
  for (const e of els) {
    if (ids.has(`${e.type}/${e.id}`)) continue
    ids.add(`${e.type}/${e.id}`)
    const tg = e.tags ?? {}
    const name = tg.name?.trim()
    const type = typeOf(tg)
    if (!name || !type) continue
    const g = e.geometry?.length ? e.geometry : undefined
    const lat = e.lat ?? (e.bounds ? (e.bounds.minlat + e.bounds.maxlat) / 2 : g ? g.reduce((a, q) => a + q.lat, 0) / g.length : undefined)
    const lon = e.lon ?? (e.bounds ? (e.bounds.minlon + e.bounds.maxlon) / 2 : g ? g.reduce((a, q) => a + q.lon, 0) / g.length : undefined)
    if (lat === undefined || lon === undefined) continue
    // the same business is often mapped twice (a node and its building) — keep one per name+type near the same place
    const dupKey = `${name.toLowerCase()}|${type}|${lat.toFixed(3)}|${lon.toFixed(3)}`
    if (seen.has(dupKey)) continue
    seen.add(dupKey)
    let roofM2: number | undefined, roofKind: Prospect['roofKind']
    if (e.type === 'way' && e.geometry) {
      const area = polygonArea(e.geometry)
      if (area > 0) { if (tg.building) { roofM2 = Math.round(area); roofKind = 'building' } else { roofM2 = Math.round(area * 0.3); roofKind = 'site' } }
    }
    const ph = parsePhone(tg.phone ?? tg['contact:phone'] ?? tg['contact:mobile'] ?? tg.mobile)
    const addr = tg['addr:full'] ?? [tg['addr:housename'], tg['addr:street'], tg['addr:suburb'], tg['addr:city']].filter(Boolean).join(', ')
    const base = {
      id: `${e.type}/${e.id}`, name, type, lat, lon, addr, city: tg['addr:city'], postcode: tg['addr:postcode'],
      phone: ph.display, mobile: ph.mobile, website: tg.website ?? tg['contact:website'], email: tg.email ?? tg['contact:email'], hours: tg.opening_hours, roofM2, roofKind,
    }
    out.push({ ...base, ...scoreProspect(base), estKw: estKw(type, roofM2) })
  }
  return out.sort((a, b) => b.score - a.score)
}

export const distanceKm = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => {
  const R = 6371, rad = Math.PI / 180
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export const gmapsLink = (p: Pick<Prospect, 'name' | 'city' | 'addr'>, place?: { district?: string }) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name} ${p.city || place?.district || p.addr || ''}`.trim())}`
export const osmLink = (p: Pick<Prospect, 'id'>) => `https://www.openstreetmap.org/${p.id}`

