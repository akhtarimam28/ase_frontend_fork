"use client";

import { useId, useState } from "react";

/**
 * Dependency-free SVG charts for the admin panel.
 * Categorical order validated with the dataviz palette validator (light, all checks PASS):
 * coral → blue → teal → amber → violet. Colour follows the entity, never its rank.
 */
export const SERIES = ["#e94a27", "#2f6fd6", "#0f9488", "#b7791f", "#8b5cf6"];
const GRID = "rgba(11,11,12,0.07)";
const INK_MUTED = "#6b6b70";

const fmtCompact = (n: number) =>
  Math.abs(n) >= 1e7 ? `${+(n / 1e7).toFixed(1)}Cr` : Math.abs(n) >= 1e5 ? `${+(n / 1e5).toFixed(1)}L` : Math.abs(n) >= 1e3 ? `${+(n / 1e3).toFixed(1)}k` : `${+n.toFixed(1)}`;
export const inrCompact = (n: number) => `₹${fmtCompact(n)}`;

function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  return Math.ceil(v / p / 2) * 2 * p || p;
}

/* ---------- Sparkline ---------- */
export function Sparkline({ data, color = SERIES[0], width = 112, height = 32, area = true }: { data: number[]; color?: string; width?: number; height?: number; area?: boolean }) {
  const id = useId();
  // A flat all-zero line says nothing; leave the space empty.
  if (data.length < 2 || data.every((v) => v === 0)) return <svg width={width} height={height} aria-hidden />;
  const min = Math.min(...data), max = Math.max(...data);
  const x = (i: number) => 2 + (i / (data.length - 1)) * (width - 6);
  const y = (v: number) => height - 3 - ((v - min) / (max - min || 1)) * (height - 7);
  const d = data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Trend: ${data.join(", ")}`} className="overflow-visible">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {area && <path d={`${d}L${x(data.length - 1)},${height}L${x(0)},${height}Z`} fill={`url(#${id})`} />}
      <path d={d} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={x(data.length - 1)} cy={y(data[data.length - 1])} r={3} fill={color} stroke="#fff" strokeWidth={2} />
    </svg>
  );
}

/* ---------- Stat tile ---------- */
export function StatTile({
  label, value, prev, now, spark, color, hint, tone,
}: { label: string; value: React.ReactNode; prev?: number; now?: number; spark?: number[]; color?: string; hint?: string; tone?: "alert" }) {
  const delta = prev && now !== undefined ? Math.round(((now - prev) / prev) * 100) : null;
  return (
    <div className={`hero-rise flex h-full flex-col justify-between rounded-2xl border bg-white p-5 transition hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] ${tone === "alert" ? "border-red-200" : "border-black/5"}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm text-muted">{label}</span>
        {delta !== null && (
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${delta >= 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
            {delta >= 0 ? "▲" : "▼"} {Math.abs(delta)}%
          </span>
        )}
      </div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <span className={`font-display text-3xl font-medium tabular-nums ${tone === "alert" ? "text-red-600" : "text-foreground"}`}>{value}</span>
        {spark && <Sparkline data={spark} color={color} />}
      </div>
      {hint && <span className="mt-2 text-xs text-muted">{hint}</span>}
    </div>
  );
}

/* ---------- Chart card with table toggle ---------- */
export function ChartCard({ eyebrow, title, children, table, legend, action }: { eyebrow?: string; title: string; children: React.ReactNode; table?: { head: string[]; rows: (string | number)[][] }; legend?: { label: string; color: string }[]; action?: React.ReactNode }) {
  const [asTable, setAsTable] = useState(false);
  return (
    <section className="hero-rise rounded-2xl border border-black/5 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {eyebrow && <span className="text-sm text-muted">{eyebrow}</span>}
          <h3 className="font-display text-xl font-medium text-foreground">{title}</h3>
        </div>
        <div className="flex items-center gap-2">
          {action}
          {table && (
            <button type="button" onClick={() => setAsTable((t) => !t)} className="rounded-full border border-black/10 px-3 py-1 text-xs text-muted transition hover:border-brand-red hover:text-brand-red">
              {asTable ? "View chart" : "View table"}
            </button>
          )}
        </div>
      </div>
      {legend && legend.length > 1 && !asTable && (
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
          {legend.map((l) => (
            <span key={l.label} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.color }} /> {l.label}
            </span>
          ))}
        </div>
      )}
      <div className="mt-4">
        {asTable && table ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-black/5 text-xs text-muted">{table.head.map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {table.rows.map((r, i) => (
                  <tr key={i} className="border-b border-black/5 last:border-0">{r.map((c, j) => <td key={j} className="py-2 pr-4 tabular-nums">{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
}

/** Position in % of the chart box, so it tracks the responsive SVG. */
function Tooltip({ xPct, yPct, children }: { xPct: number; yPct: number; children: React.ReactNode }) {
  return (
    <div className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg bg-foreground px-3 py-2 text-xs text-white shadow-lg" style={{ left: `${Math.min(85, Math.max(15, xPct))}%`, top: `calc(${yPct}% - 10px)` }}>
      {children}
    </div>
  );
}

/* ---------- Line chart (one y-axis, crosshair + tooltip) ---------- */
export function LineChart({ labels, series, height = 220, format = fmtCompact }: { labels: string[]; series: { name: string; data: number[]; color?: string }[]; height?: number; format?: (n: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = height, L = 44, R = 12, T = 12, B = 28;
  const max = niceMax(Math.max(1, ...series.flatMap((s) => s.data)));
  const n = labels.length;
  const x = (i: number) => L + (n <= 1 ? 0 : (i / (n - 1)) * (W - L - R));
  const y = (v: number) => T + (1 - v / max) * (H - T - B);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max);
  const step = Math.ceil(n / 8);
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={series.map((s) => s.name).join(", ")}
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * W;
          setHover(Math.max(0, Math.min(n - 1, Math.round(((px - L) / (W - L - R)) * (n - 1)))));
        }}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={GRID} />
            <text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill={INK_MUTED}>{format(t)}</text>
          </g>
        ))}
        {labels.map((lb, i) => (i % step === 0 || i === n - 1) && <text key={lb + i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill={INK_MUTED}>{lb}</text>)}
        {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} stroke="rgba(11,11,12,0.25)" strokeDasharray="3 3" />}
        {series.map((s, si) => {
          const c = s.color ?? SERIES[si];
          const d = s.data.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join("");
          return (
            <g key={s.name}>
              <path d={d} fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
              {hover !== null && <circle cx={x(hover)} cy={y(s.data[hover] ?? 0)} r={4.5} fill={c} stroke="#fff" strokeWidth={2} />}
              {series.length <= 4 && <text x={x(n - 1) - 2} y={y(s.data[n - 1] ?? 0) - 8} textAnchor="end" fontSize="11" fill={INK_MUTED}>{format(s.data[n - 1] ?? 0)}</text>}
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <Tooltip xPct={(x(hover) / W) * 100} yPct={(Math.min(...series.map((s) => y(s.data[hover] ?? 0))) / H) * 100}>
          <div className="mb-1 font-medium">{labels[hover]}</div>
          {series.map((s, si) => (
            <div key={s.name} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: s.color ?? SERIES[si] }} />
              <span className="text-white/70">{s.name}</span>
              <span className="ml-auto pl-3 tabular-nums">{format(s.data[hover] ?? 0)}</span>
            </div>
          ))}
        </Tooltip>
      )}
    </div>
  );
}

/* ---------- Horizontal bars (rank, funnel, breakdown) ---------- */
export function HBarChart({ rows, format = fmtCompact, color = SERIES[0] }: { rows: { label: string; value: number; sub?: string; color?: string }[]; format?: (n: number) => string; color?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="space-y-2.5">
      {rows.map((r, i) => (
        <div key={r.label} className="group relative grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[minmax(0,12rem)_1fr_auto]" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
          <span className="truncate text-muted" title={r.label}>{r.label}</span>
          <div className="h-3 rounded-full bg-surface">
            <div className="h-3 rounded-full transition-all duration-700" style={{ width: `${Math.max(r.value ? 2 : 0, (r.value / max) * 100)}%`, background: r.color ?? color, opacity: hover === null || hover === i ? 1 : 0.45 }} />
          </div>
          <span className="min-w-[3.5rem] text-right font-medium tabular-nums text-foreground">{format(r.value)}</span>
          {hover === i && r.sub && <span className="pointer-events-none absolute -top-8 right-0 z-10 rounded-lg bg-foreground px-2.5 py-1 text-xs text-white shadow">{r.sub}</span>}
        </div>
      ))}
    </div>
  );
}

/* ---------- Vertical bars ---------- */
export function BarChart({ labels, data, height = 200, format = fmtCompact, color = SERIES[0] }: { labels: string[]; data: number[]; height?: number; format?: (n: number) => string; color?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = height, L = 44, R = 8, T = 12, B = 28;
  const max = niceMax(Math.max(1, ...data));
  const n = data.length;
  const slot = (W - L - R) / Math.max(1, n);
  const bw = Math.max(4, Math.min(36, slot - 2 - slot * 0.35));
  const y = (v: number) => T + (1 - v / max) * (H - T - B);
  const step = Math.ceil(n / 10);
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Bar chart">
        {[0, 0.5, 1].map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t * max)} y2={y(t * max)} stroke={GRID} />
            <text x={L - 8} y={y(t * max) + 4} textAnchor="end" fontSize="11" fill={INK_MUTED}>{format(t * max)}</text>
          </g>
        ))}
        {data.map((v, i) => {
          const cx = L + slot * i + slot / 2;
          const h = Math.max(0, H - B - y(v));
          return (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <rect x={L + slot * i} y={T} width={slot} height={H - T - B} fill="transparent" />
              <path
                d={h > 4 ? `M${cx - bw / 2},${H - B}V${y(v) + 4}q0,-4 4,-4h${bw - 8}q4,0 4,4V${H - B}Z` : `M${cx - bw / 2},${H - B}h${bw}v${-h}h${-bw}Z`}
                fill={color}
                opacity={hover === null || hover === i ? 1 : 0.45}
              />
              {(i % step === 0 || i === n - 1) && <text x={cx} y={H - 8} textAnchor="middle" fontSize="11" fill={INK_MUTED}>{labels[i]}</text>}
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <Tooltip xPct={((L + slot * hover + slot / 2) / W) * 100} yPct={(y(data[hover]) / H) * 100}>
          <span className="text-white/70">{labels[hover]}</span> <span className="pl-2 font-medium tabular-nums">{format(data[hover])}</span>
        </Tooltip>
      )}
    </div>
  );
}

/* ---------- Donut ---------- */
export function Donut({ parts, format = fmtCompact, center }: { parts: { label: string; value: number; color?: string }[]; format?: (n: number) => string; center?: React.ReactNode }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  const R = 54, r = 36, C = 64;
  const starts = parts.map((_, i) => -Math.PI / 2 + (parts.slice(0, i).reduce((a, q) => a + q.value, 0) / total) * Math.PI * 2);
  const arcs = parts.map((p, i) => {
    const a0 = starts[i];
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const gap = parts.filter((q) => q.value).length > 1 ? 0.02 : 0;
    const [s, e] = [a0 + gap, Math.max(a0 + gap, a1 - gap)];
    const big = e - s > Math.PI ? 1 : 0;
    const pt = (rad: number, a: number) => `${C + rad * Math.cos(a)},${C + rad * Math.sin(a)}`;
    const d = `M${pt(R, s)}A${R},${R} 0 ${big} 1 ${pt(R, e)}L${pt(r, e)}A${r},${r} 0 ${big} 0 ${pt(r, s)}Z`;
    return { d, color: p.color ?? SERIES[i % SERIES.length], i };
  });
  const h = hover !== null ? parts[hover] : null;
  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 128 128" className="h-36 w-36 shrink-0" role="img" aria-label={parts.map((p) => `${p.label} ${p.value}`).join(", ")}>
        {arcs.map((a) => parts[a.i].value > 0 && (
          <path key={a.i} d={a.d} fill={a.color} opacity={hover === null || hover === a.i ? 1 : 0.4} onMouseEnter={() => setHover(a.i)} onMouseLeave={() => setHover(null)} className="transition-opacity" />
        ))}
        <text x="64" y="62" textAnchor="middle" fontSize="15" fontWeight="500" fill="#0b0b0c">{h ? format(h.value) : center ?? format(total)}</text>
        <text x="64" y="78" textAnchor="middle" fontSize="9" fill={INK_MUTED}>{h ? `${Math.round((h.value / total) * 100)}%` : "total"}</text>
      </svg>
      <ul className="min-w-0 flex-1 space-y-2 text-sm">
        {parts.map((p, i) => (
          <li key={p.label} className="flex items-center gap-2" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.color ?? SERIES[i % SERIES.length] }} />
            <span className="truncate text-muted">{p.label}</span>
            <span className="ml-auto font-medium tabular-nums text-foreground">{format(p.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
