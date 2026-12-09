"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RiDeleteBinLine, RiDownload2Line, RiFlashlightLine, RiPrinterLine, RiSave3Line } from "@remixicon/react";
import { toast } from "../../components/ui";
import { SYMBOLS, WIRE_COLOR, blankComp, generateSld, newWire, portPos, wirePath, type Comp, type CompType, type Row, type Scene, type WireKind } from "../../../lib/solar/sld";

const W = 1100, H = 700;
const PALETTE: CompType[] = ["pv", "dcdb", "inverter", "battery", "acdb", "mcb", "netmeter", "grid", "changeover", "load", "la", "earth", "text"];

/** Simple SVG symbols matching the legend on the company's standard SLD. */
function Symbol({ c }: { c: Comp }) {
  const s = SYMBOLS[c.type];
  const box = <rect width={s.w} height={s.h} rx={6} fill="#fff" stroke="#0b0b0c" strokeWidth={1.5} />;
  switch (c.type) {
    case "pv":
      return (
        <g>
          {box}
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={`translate(${12 + (i % 5) * 48},${10 + Math.floor(i / 5) * 58})`}>
              <rect width={40} height={50} fill="#eef4ff" stroke="#1f3b73" strokeWidth={1} />
              {[1, 2, 3].map((k) => <line key={k} x1={0} x2={40} y1={k * 12.5} y2={k * 12.5} stroke="#1f3b73" strokeWidth={0.5} />)}
              <line x1={20} x2={20} y1={0} y2={50} stroke="#1f3b73" strokeWidth={0.5} />
            </g>
          ))}
        </g>
      );
    case "inverter":
      return (<g>{box}<line x1={0} y1={s.h} x2={s.w} y2={0} stroke="#0b0b0c" strokeWidth={1.2} /><text x={24} y={34} fontSize={22}>⎓</text><path d={`M${s.w - 70},${s.h - 30} q10,-16 20,0 t20,0`} fill="none" stroke="#0b0b0c" strokeWidth={1.5} /></g>);
    case "battery":
      return (<g>{box}<rect x={40} y={-8} width={20} height={8} fill="#0b0b0c" /><rect x={100} y={-8} width={20} height={8} fill="#0b0b0c" /><text x={44} y={30} fontSize={20}>+</text><text x={106} y={30} fontSize={20}>−</text></g>);
    case "dcdb":
    case "acdb":
      return (<g>{box}{[0, 1, 2].map((i) => <rect key={i} x={18 + i * 42} y={22} width={28} height={s.h - 44} rx={3} fill="#f6f6f4" stroke="#0b0b0c" />)}</g>);
    case "netmeter":
      return (<g>{box}<rect x={20} y={22} width={60} height={20} rx={4} fill="#4b4b4f" /><text x={50} y={37} fontSize={11} textAnchor="middle" fill="#fff">0000</text></g>);
    case "grid":
      return (<g><circle cx={40} cy={40} r={38} fill="#fff" stroke="#0b0b0c" strokeWidth={1.5} /><path d="M16,40 q12,-22 24,0 t24,0" fill="none" stroke="#0b0b0c" strokeWidth={1.5} /></g>);
    case "changeover":
      return (<g>{box}<text x={s.w - 10} y={24} fontSize={11} textAnchor="end">Solar I</text><text x={s.w - 10} y={58} fontSize={11} textAnchor="end">Grid II</text></g>);
    case "load":
      return (<g>{box}<text x={s.w / 2} y={37} fontSize={16} fontWeight={600} textAnchor="middle">LOAD</text></g>);
    case "la":
      return (<g><line x1={20} y1={20} x2={20} y2={150} stroke="#0b0b0c" strokeWidth={2} />{[-12, -6, 0, 6, 12].map((d) => <line key={d} x1={20} y1={20} x2={20 + d} y2={2} stroke="#0b0b0c" strokeWidth={1.5} />)}<path d="M20,90 q-12,6 0,12 q12,6 0,12 q-12,6 0,12" fill="none" stroke="#16a34a" strokeWidth={2} /></g>);
    case "earth":
      return (<g><line x1={20} y1={0} x2={20} y2={16} stroke="#16a34a" strokeWidth={2} /><line x1={4} y1={16} x2={36} y2={16} stroke="#16a34a" strokeWidth={2} /><line x1={10} y1={23} x2={30} y2={23} stroke="#16a34a" strokeWidth={2} /><line x1={16} y1={30} x2={24} y2={30} stroke="#16a34a" strokeWidth={2} /></g>);
    case "mcb":
      return (<g>{box}<rect x={18} y={12} width={24} height={26} fill="#f6f6f4" stroke="#0b0b0c" /></g>);
    default:
      return <rect width={s.w} height={s.h} fill="transparent" stroke="#e94a27" strokeDasharray="4 3" />;
  }
}

export default function SldDesigner() {
  // Built after mount: the generator reads the clock and random ids, which must not run during prerender.
  const [scene, setSceneRaw] = useState<Scene | null>(null);
  const setScene = (fn: Scene | ((s: Scene) => Scene)) => setSceneRaw((s) => (typeof fn === "function" ? (s ? fn(s) : s) : fn));
  const [docId, setDocId] = useState<string | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [wireKind, setWireKind] = useState<WireKind>("dc_pos");
  const [pending, setPending] = useState<{ c: string; p: string } | null>(null);
  const [gen, setGen] = useState({ kw: 5, systemType: "hybrid" as Scene["meta"]["systemType"], phase: 1 as 1 | 3, batteryKwh: 5.12 });
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ id: string; dx: number; dy: number } | null>(null);

  // Load ?id=… (drawings created from the Copilot hold only inputs → generate the scene from them).
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("id");
    if (!id) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- first scene after mount
      setSceneRaw(generateSld({ kw: 5, systemType: "hybrid" }));
      return;
    }
    fetch(`/api/drawings/${id}`, { credentials: "same-origin" }).then((r) => r.json()).then((d) => {
      if (!d.drawing) return toast(d.error ?? "Drawing not found", "error");
      setDocId(d.drawing._id);
      const data = d.drawing.data ?? {};
      if (Array.isArray(data.components)) setScene(data as Scene);
      else setScene(generateSld({ kw: data.kw ?? 5, systemType: data.systemType ?? "hybrid", phase: data.phase, batteryKwh: data.batteryKwh, client: data.client?.name ?? d.drawing.lead?.name, address: data.client?.address ?? [d.drawing.lead?.address, d.drawing.lead?.city].filter(Boolean).join(", "), drawingNo: d.drawing.drawingNo }));
    }).catch(() => toast("Could not load drawing", "error"));
  }, []);

  const toSvg = (e: React.PointerEvent) => {
    const pt = svg.current!.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(svg.current!.getScreenCTM()!.inverse());
    return [p.x, p.y];
  };
  const snap = (v: number) => Math.round(v / 10) * 10;
  const update = (id: string, patch: Partial<Comp>) => setScene((s) => ({ ...s, components: s.components.map((c) => (c.id === id ? { ...c, ...patch } : c)) }));

  const remove = useCallback(() => {
    if (!sel) return;
    setScene((s) => ({ ...s, components: s.components.filter((c) => c.id !== sel), wires: s.wires.filter((w) => w.id !== sel && w.from.c !== sel && w.to.c !== sel) }));
    setSel(null);
  }, [sel]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.key === "Delete" || e.key === "Backspace") && sel && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) remove();
      if (e.key === "Escape") setPending(null);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [sel, remove]);

  function clickPort(c: string, p: string) {
    if (!pending) return setPending({ c, p });
    if (pending.c !== c) setScene((s) => ({ ...s, wires: [...s.wires, newWire(pending, { c, p }, wireKind)] }));
    setPending(null);
  }

  async function save() {
    if (!scene) return;
    const body = { title: scene.title.project || "SLD", data: scene };
    const r = await fetch(docId ? `/api/drawings/${docId}` : "/api/drawings", { method: docId ? "PATCH" : "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return toast(d.error ?? (r.status === 401 ? "Log in to the CRM to save" : "Save failed"), "error");
    if (!docId) {
      setDocId(d.drawing._id);
      setScene((s) => ({ ...s, title: { ...s.title, drawingNo: s.title.drawingNo || d.drawing.drawingNo } }));
      window.history.replaceState(null, "", `?id=${d.drawing._id}`);
    }
    toast(`Saved ${d.drawing.drawingNo ?? ""}`);
  }

  function exportSvg() {
    if (!scene) return;
    const blob = new Blob([`<?xml version="1.0"?>\n${svg.current!.outerHTML}`], { type: "image/svg+xml" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${(scene.title.drawingNo || "SLD").replace(/\//g, "-")}.svg`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  if (!scene) return <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-muted">Preparing drawing…</div>;
  const selected = scene.components.find((c) => c.id === sel);
  const byId = (id: string) => scene.components.find((c) => c.id === id);
  const setRows = (key: keyof Scene["schedules"], rows: Row[]) => setScene((s) => ({ ...s, schedules: { ...s.schedules, [key]: rows } }));
  const field = "w-full rounded-lg border border-black/10 px-2.5 py-1.5 text-sm outline-none focus:border-brand-red";

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6">
      <style>{`@media print { @page { size: A3 landscape; margin: 8mm } header, .no-print { display: none !important } .print-area { box-shadow: none !important; border: 0 !important } }`}</style>
      <div className="no-print mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-muted">Tools · SLD designer</p>
          <h1 className="font-display text-3xl font-medium text-foreground">SLD & wiring diagram</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={save} className="flex items-center gap-1.5 rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white"><RiSave3Line className="h-4 w-4" /> Save</button>
          <button type="button" onClick={() => window.print()} className="flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-4 py-2 text-sm"><RiPrinterLine className="h-4 w-4" /> Print / PDF (A3)</button>
          <button type="button" onClick={exportSvg} className="flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-4 py-2 text-sm"><RiDownload2Line className="h-4 w-4" /> SVG</button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[15rem_minmax(0,1fr)_19rem]">
        <aside className="no-print space-y-4">
          <section className="rounded-2xl border border-black/5 bg-white p-4">
            <p className="flex items-center gap-1.5 font-display text-lg font-medium"><RiFlashlightLine className="h-4 w-4 text-brand-red" /> Auto-generate</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-muted">
              <label>kW<input type="number" value={gen.kw} onChange={(e) => setGen({ ...gen, kw: Number(e.target.value) })} className={field} /></label>
              <label>Phase<select value={gen.phase} onChange={(e) => setGen({ ...gen, phase: Number(e.target.value) as 1 | 3 })} className={field}><option value={1}>1</option><option value={3}>3</option></select></label>
              <label className="col-span-2">System<select value={gen.systemType} onChange={(e) => setGen({ ...gen, systemType: e.target.value as Scene["meta"]["systemType"] })} className={field}><option value="ongrid">On-grid</option><option value="hybrid">Hybrid</option><option value="offgrid">Off-grid</option></select></label>
              {gen.systemType !== "ongrid" && <label className="col-span-2">Battery kWh<input type="number" step="any" value={gen.batteryKwh} onChange={(e) => setGen({ ...gen, batteryKwh: Number(e.target.value) })} className={field} /></label>}
            </div>
            <button type="button" onClick={() => setScene((s) => ({ ...generateSld({ ...gen, client: s.title.client, address: s.title.address, drawingNo: s.title.drawingNo, drawnBy: s.title.drawnBy }) }))} className="mt-3 w-full rounded-lg bg-foreground px-3 py-2 text-sm font-medium text-white">Generate drawing</button>
          </section>
          <section className="rounded-2xl border border-black/5 bg-white p-4">
            <p className="font-display text-lg font-medium">Components</p>
            <p className="text-xs text-muted">Click to add, then drag on the canvas.</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {PALETTE.map((t) => <button key={t} type="button" onClick={() => { const c = blankComp(t, 480, 280); setScene((s) => ({ ...s, components: [...s.components, c] })); setSel(c.id); }} className="rounded-lg bg-surface px-2 py-1.5 text-left text-xs hover:bg-brand-red/10 hover:text-brand-red">+ {SYMBOLS[t].name}</button>)}
            </div>
          </section>
          <section className="rounded-2xl border border-black/5 bg-white p-4">
            <p className="font-display text-lg font-medium">Wire</p>
            <p className="text-xs text-muted">Pick type, click a port (●), then another port. Esc cancels.</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {(Object.keys(WIRE_COLOR) as WireKind[]).map((k) => <button key={k} type="button" onClick={() => setWireKind(k)} className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs ${wireKind === k ? "bg-foreground text-white" : "bg-surface"}`}><span className="h-2 w-4 rounded" style={{ background: WIRE_COLOR[k] }} />{k.replace("_", " ").replace("pos", "+").replace("neg", "−")}</button>)}
            </div>
            {pending && <p className="mt-2 text-xs text-brand-red">Now click the second port…</p>}
          </section>
        </aside>

        <div className="print-area min-w-0 overflow-x-auto rounded-2xl border border-black/5 bg-white p-2 shadow-sm">
          <svg ref={svg} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H + 150}`} className="h-auto w-full min-w-[720px] select-none" fontFamily="Inter, Arial, sans-serif"
            onPointerMove={(e) => { if (!drag.current) return; const [x, y] = toSvg(e); update(drag.current.id, { x: snap(x - drag.current.dx), y: snap(y - drag.current.dy) }); }}
            onPointerUp={() => (drag.current = null)} onPointerLeave={() => (drag.current = null)} onPointerDown={(e) => e.target === svg.current && setSel(null)}>
            <defs><pattern id="g" width={20} height={20} patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#000" strokeOpacity={0.04} /></pattern></defs>
            <rect width={W} height={H} fill="url(#g)" className="no-print" />
            <rect x={1} y={1} width={W - 2} height={H + 148} fill="none" stroke="#0b0b0c" strokeWidth={1.5} />
            {scene.wires.map((w) => {
              const a = byId(w.from.c), b = byId(w.to.c);
              if (!a || !b) return null;
              const pa = portPos(a, w.from.p), pb = portPos(b, w.to.p);
              const d = wirePath(pa, pb);
              return (
                <g key={w.id} onPointerDown={(e) => { e.stopPropagation(); setSel(w.id); }} className="cursor-pointer">
                  <path d={d} fill="none" stroke="transparent" strokeWidth={10} />
                  <path d={d} fill="none" stroke={WIRE_COLOR[w.kind]} strokeWidth={sel === w.id ? 3.5 : 2} />
                  {w.label && <text x={(pa[0] + pb[0]) / 2 + 4} y={Math.min(pa[1], pb[1]) - 4} fontSize={10} fill="#52514e">{w.label}</text>}
                </g>
              );
            })}
            {scene.components.map((c) => {
              const s = SYMBOLS[c.type];
              return (
                <g key={c.id} transform={`translate(${c.x},${c.y})`} className="cursor-move"
                  onPointerDown={(e) => { e.stopPropagation(); setSel(c.id); const [x, y] = toSvg(e); drag.current = { id: c.id, dx: x - c.x, dy: y - c.y }; }}>
                  <Symbol c={c} />
                  {sel === c.id && <rect x={-5} y={-5} width={s.w + 10} height={s.h + 10} fill="none" stroke="#e94a27" strokeDasharray="5 3" className="no-print" />}
                  <text x={c.type === "earth" || c.type === "la" ? s.w / 2 : 0} y={c.type === "text" ? 20 : -10} fontSize={c.type === "text" ? 14 : 12} fontWeight={600} textAnchor={c.type === "earth" || c.type === "la" ? "middle" : "start"} fill="#0b0b0c">{c.label}</text>
                  {c.sub && <text x={c.type === "earth" ? s.w / 2 : 0} y={s.h + 14} fontSize={10} textAnchor={c.type === "earth" ? "middle" : "start"} fill="#52514e">{c.sub}</text>}
                  {Object.entries(s.ports).map(([p, [px, py]]) => (
                    <circle key={p} cx={px} cy={py} r={pending?.c === c.id && pending.p === p ? 7 : 5} fill={pending?.c === c.id && pending.p === p ? "#e94a27" : "#fff"} stroke="#e94a27" strokeWidth={1.5} className="no-print cursor-crosshair"
                      onPointerDown={(e) => { e.stopPropagation(); clickPort(c.id, p); }}><title>{p}</title></circle>
                  ))}
                </g>
              );
            })}
            {/* Title block (as on the company drawing) */}
            <g transform={`translate(0,${H})`} fontSize={11}>
              <rect width={W} height={148} fill="#fff" stroke="#0b0b0c" />
              {[["Drawn by:", scene.title.drawnBy], ["Check by:", scene.title.checkedBy], ["Drawing no.:", scene.title.drawingNo], ["Date:", scene.title.date]].map(([k, v], i) => (
                <g key={k} transform={`translate(0,${i * 37})`}><rect width={300} height={37} fill="none" stroke="#0b0b0c" strokeWidth={0.6} /><text x={8} y={23}>{k}</text><text x={95} y={23} fontWeight={600}>{v}</text></g>
              ))}
              <image href="/logo/rectangle_transparent.png" x={330} y={14} width={190} height={50} />
              <text x={425} y={88} textAnchor="middle" fontSize={10}>Near K K Sinha, Bariatu, Road No. 3, Baragain Road, Ranchi, Jharkhand 834009</text>
              <text x={425} y={104} textAnchor="middle" fontSize={10}>solarastral.com</text>
              <rect x={540} width={560} height={148} fill="none" stroke="#0b0b0c" strokeWidth={0.6} />
              <text x={552} y={30} fontSize={14} fontWeight={700}>Project Title: {scene.title.project}</text>
              <text x={552} y={70}><tspan fontWeight={700}>Client Name:</tspan> {scene.title.client}</text>
              <text x={552} y={108}><tspan fontWeight={700}>Address:</tspan> {scene.title.address}</text>
              <text x={1088} y={136} textAnchor="end" fontSize={10}>Scale 1:1 NTS</text>
            </g>
          </svg>
        </div>

        <aside className="no-print space-y-4">
          {selected ? (
            <section className="rounded-2xl border border-brand-red/30 bg-white p-4">
              <div className="flex items-center justify-between"><p className="font-display text-lg font-medium">{SYMBOLS[selected.type].name}</p><button type="button" onClick={remove} aria-label="Delete" className="text-muted hover:text-red-600"><RiDeleteBinLine className="h-4 w-4" /></button></div>
              <label className="mt-2 block text-xs text-muted">Label<input value={selected.label} onChange={(e) => update(selected.id, { label: e.target.value })} className={field} /></label>
              <label className="mt-2 block text-xs text-muted">Details<input value={selected.sub ?? ""} onChange={(e) => update(selected.id, { sub: e.target.value })} className={field} /></label>
            </section>
          ) : sel ? (
            <section className="rounded-2xl border border-brand-red/30 bg-white p-4">
              <p className="font-display text-lg font-medium">Wire</p>
              <label className="mt-2 block text-xs text-muted">Cable label<input value={scene.wires.find((w) => w.id === sel)?.label ?? ""} onChange={(e) => setScene((s) => ({ ...s, wires: s.wires.map((w) => (w.id === sel ? { ...w, label: e.target.value } : w)) }))} className={field} /></label>
              <button type="button" onClick={remove} className="mt-3 flex items-center gap-1 text-xs text-red-600"><RiDeleteBinLine className="h-3.5 w-3.5" /> Delete wire</button>
            </section>
          ) : null}
          <section className="rounded-2xl border border-black/5 bg-white p-4">
            <p className="font-display text-lg font-medium">Title block</p>
            {(["project", "client", "address", "drawnBy", "checkedBy", "drawingNo", "date"] as const).map((k) => (
              <label key={k} className="mt-2 block text-xs capitalize text-muted">{k.replace(/([A-Z])/g, " $1")}<input value={scene.title[k]} onChange={(e) => setScene((s) => ({ ...s, title: { ...s.title, [k]: e.target.value } }))} className={field} /></label>
            ))}
          </section>
        </aside>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {([["bom", "Equipment list (BOM)", ["Equipment", "Name", "Qty"]], ["cable", "Cable schedule", ["Schedule", "Cable size"]], ["earthing", "Earthing schedule", ["Item", "Cable"]], ["protection", "Protection devices", ["Device", "Rating"]]] as const).map(([key, title, head]) => (
          <section key={key} className="rounded-2xl border border-black/5 bg-white p-4">
            <p className="font-display text-lg font-medium">{title}</p>
            <table className="mt-2 w-full text-xs">
              <thead><tr className="text-muted">{head.map((h) => <th key={h} className="pb-1 text-left font-medium">{h}</th>)}</tr></thead>
              <tbody>
                {scene.schedules[key].map((row, ri) => (
                  <tr key={ri} className="border-t border-black/5">
                    {row.map((cell, ci) => <td key={ci} className="py-0.5 pr-1"><input value={cell} onChange={(e) => setRows(key, scene.schedules[key].map((r, i) => (i === ri ? r.map((x, j) => (j === ci ? e.target.value : x)) : r)))} className="w-full rounded border border-transparent px-1 py-0.5 hover:border-black/10 focus:border-brand-red focus:outline-none" /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <button type="button" onClick={() => setRows(key, [...scene.schedules[key], head.map(() => "")])} className="no-print mt-1 text-xs text-brand-red">+ row</button>
          </section>
        ))}
      </div>
    </div>
  );
}
