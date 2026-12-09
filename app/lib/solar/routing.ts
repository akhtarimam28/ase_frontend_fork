// Free offline routing (ported from the Solar OS prototype): approximate city coordinates, no map API.
export type Pt = [number, number];
export const CITIES: Record<string, Pt> = {
  Ranchi: [23.3441, 85.3096], Jamshedpur: [22.8046, 86.2029], Bokaro: [23.6693, 86.1511], Dhanbad: [23.7957, 86.4304],
  Hazaribagh: [23.9966, 85.3691], Gumla: [23.0441, 84.5381], Chaibasa: [22.5544, 85.802], Ramgarh: [23.63, 85.56],
  Lohardaga: [23.435, 84.683], Deoghar: [24.4764, 86.6946], Giridih: [24.1913, 86.3], Dumka: [24.2676, 87.2498],
  Simdega: [22.6174, 84.5105], Khunti: [23.0717, 85.2782], Latehar: [23.7442, 84.4996], Palamu: [24.0349, 84.0661], Daltonganj: [24.0349, 84.0661],
  Garhwa: [24.1592, 83.807], Chatra: [24.2064, 84.8704], Koderma: [24.4677, 85.5947], Jamtara: [23.9622, 86.8041], Pakur: [24.6337, 87.849],
  Sahibganj: [25.2381, 87.6458], Godda: [24.8269, 87.2125], Seraikela: [22.7031, 85.9311], Saraikela: [22.7031, 85.9311], Kanke: [23.4344, 85.3202],
  Namkum: [23.3374, 85.3794], Bariatu: [23.3901, 85.3504], Doranda: [23.3341, 85.3191], Jaldega: [22.5167, 84.3833], Tatanagar: [22.7766, 86.2042],
};
export const DEPOT = "Ranchi";

export function cityOf(text = ""): string | null {
  const l = text.toLowerCase();
  return Object.keys(CITIES).find((c) => l.includes(c.toLowerCase())) ?? null;
}

const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
/** City coordinate with a small deterministic offset so two sites in one city differ. */
export function approxPoint(id: string, text: string): Pt | null {
  const c = cityOf(text);
  if (!c) return null;
  const [lat, lng] = CITIES[c];
  const h = hash(id);
  return [lat + ((h % 61) - 30) / 1000, lng + (((h >> 6) % 61) - 30) / 1000];
}

export function km(a: Pt, b: Pt): number {
  const R = 6371, rad = (x: number) => (x * Math.PI) / 180;
  const dLat = rad(b[0] - a[0]), dLng = rad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h)) * 1.3; // road ≈ 1.3 × straight line
}

export type Stop = { id: string; name: string; pt: Pt; note?: string };
const tourKm = (depot: Pt, order: Stop[], back = true) => {
  let t = 0, cur = depot;
  for (const s of order) { t += km(cur, s.pt); cur = s.pt; }
  return t + (back ? km(cur, depot) : 0);
};

/** Nearest-neighbour start, then 2-opt improvement. Fine for a day's worth of stops. */
export function optimiseRoute(depot: Pt, stops: Stop[], returnToDepot = true) {
  // Up to 8 stops an exact search is instant (≤ 40,320 orders), so use it; beyond that, heuristic.
  if (stops.length <= 8) {
    let bestOrder = stops, best = Infinity;
    const perm = (arr: Stop[], acc: Stop[]) => {
      if (!arr.length) {
        const t = tourKm(depot, acc, returnToDepot);
        if (t < best) (best = t), (bestOrder = acc);
        return;
      }
      arr.forEach((x, i) => perm([...arr.slice(0, i), ...arr.slice(i + 1)], [...acc, x]));
    };
    perm(stops, []);
    return { order: bestOrder, km: Math.round(best === Infinity ? 0 : best), asListedKm: Math.round(tourKm(depot, stops, returnToDepot)), hours: Math.round(((best === Infinity ? 0 : best) / 40) * 10) / 10, fuelLitres: Math.round(((best === Infinity ? 0 : best) / 15) * 10) / 10, exact: true };
  }
  const left = [...stops];
  let order: Stop[] = [];
  let cur = depot;
  while (left.length) {
    let bi = 0;
    left.forEach((s, i) => { if (km(cur, s.pt) < km(cur, left[bi].pt)) bi = i; });
    const [n] = left.splice(bi, 1);
    order.push(n);
    cur = n.pt;
  }
  let improved = true;
  while (improved) {
    improved = false;
    for (let i = 0; i < order.length - 1; i++)
      for (let j = i + 1; j < order.length; j++) {
        const cand = [...order.slice(0, i), ...order.slice(i, j + 1).reverse(), ...order.slice(j + 1)];
        if (tourKm(depot, cand, returnToDepot) < tourKm(depot, order, returnToDepot) - 0.01) { order = cand; improved = true; }
      }
  }
  const total = tourKm(depot, order, returnToDepot);
  return { order, km: Math.round(total), asListedKm: Math.round(tourKm(depot, stops, returnToDepot)), hours: Math.round((total / 40) * 10) / 10, fuelLitres: Math.round((total / 15) * 10) / 10, exact: false };
}

/** Brute-force optimum, for verifying the heuristic on small inputs. */
export function bruteForce(depot: Pt, stops: Stop[]) {
  let best = Infinity;
  const perm = (arr: Stop[], acc: Stop[]) => {
    if (!arr.length) { best = Math.min(best, tourKm(depot, acc)); return; }
    arr.forEach((s, i) => perm([...arr.slice(0, i), ...arr.slice(i + 1)], [...acc, s]));
  };
  perm(stops, []);
  return Math.round(best);
}

export const mapsDirections = (depot: Pt, order: Stop[]) =>
  `https://www.google.com/maps/dir/${[depot, ...order.map((s) => s.pt), depot].map((p) => `${p[0]},${p[1]}`).join("/")}`;
