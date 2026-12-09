// Generic badge for any of the ERP status lists in lib/constants.ts.
export function Badge<T extends string>({ value, options }: { value: T; options: { value: T; label: string; color: string }[] }) {
  const o = options.find((x) => x.value === value);
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${o?.color ?? "bg-surface"}`}>{o?.label ?? value}</span>;
}

export function Th({ children, right }: { children?: React.ReactNode; right?: boolean }) {
  return <th className={`px-4 py-3 ${right ? "text-right" : ""}`}>{children}</th>;
}

export const theadRow = "border-b border-black/5 bg-surface text-xs font-medium uppercase tracking-[0.12em] text-muted";
export const td = "px-4 py-2.5";
export const rowLink = "cursor-pointer border-b border-black/5 hover:bg-surface";

export function Empty({ cols, children }: { cols: number; children: React.ReactNode }) {
  return (
    <tr>
      <td colSpan={cols} className="px-4 py-10 text-center text-muted/70">{children}</td>
    </tr>
  );
}

export function Stat({ label, value, sub, tone }: { label: string; value: React.ReactNode; sub?: React.ReactNode; tone?: "warn" | "bad" }) {
  const color = tone === "bad" ? "text-red-600" : tone === "warn" ? "text-amber-700" : "text-foreground";
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
      <div className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{label}</div>
      <div className={`mt-2 text-2xl font-bold tabular-nums ${color}`}>{value}</div>
      {sub && <div className="mt-1 text-xs text-muted">{sub}</div>}
    </div>
  );
}
