"use client";

import Link from "next/link";
import { notFound, useParams, useRouter, useSearchParams } from "next/navigation";
import { Fragment, useEffect, useMemo, useState } from "react";
import { api, compact } from "../../../crm/lib/api";
import { btnPrimary, btnSecondary, card, inputCls, inr, labelCls } from "../../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../../crm/components/ui";
import type { Product, Warehouse } from "../../lib/types";
import { calcDoc } from "../../lib/taxCalc";
import { DOC_META, GST_RATES, docHref, pct, typeFromSlug, type CompanySettings, type Customer, type DocItem, type QuoteLayout, type SalesDoc, type SolarSpec } from "../../lib/sales";
import { autoSubtitle, defaultLayout, gstinProblem } from "../../lib/quote";
import QuoteLayoutPanel from "./QuoteLayoutPanel";
import PremiumSetupPanel from "./PremiumSetupPanel";
import QuotePrintPremium from "./QuotePrintPremium";
import QuotePrintClassic from "./QuotePrintClassic";
import QuotePrintTeal from "./QuotePrintTeal";
import { rupeesInWords } from "../../lib/amountWords";
import CustomerForm from "./CustomerForm";
import SolarWizard from "./SolarWizard";

const dateInput = (d?: string | null) => (d ? new Date(d).toISOString().slice(0, 10) : "");
const plusDays = (n: number) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const blankItem = (): DocItem => ({ description: "", qty: 1, unit: "nos", rate: 0, discountPct: 0, gstRate: 0.05 });
const productId = (p: DocItem["product"]) => (p && typeof p === "object" ? p._id : p) || "";

export default function DocEditor() {
  const { type: slug, id } = useParams<{ type: string; id?: string }>();
  const type = typeFromSlug(slug);
  const search = useSearchParams();
  const router = useRouter();

  const [settings, setSettings] = useState<CompanySettings | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [newCustomer, setNewCustomer] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [kind, setKind] = useState<"product" | "solar">(search.get("kind") === "solar" ? "solar" : "product");
  const [customerRef, setCustomerRef] = useState("");
  const lead = search.get("lead");
  const [items, setItems] = useState<DocItem[]>([blankItem()]);
  const [solarSpec, setSolarSpec] = useState<SolarSpec | undefined>();
  const [form, setForm] = useState({
    date: dateInput(new Date().toISOString()),
    validTill: type === "quotation" ? plusDays(7) : type === "proforma" ? plusDays(15) : "",
    dueDate: type === "invoice" ? plusDays(7) : "",
    discountPct: "0",
    notes: "",
    terms: "",
    warehouse: "",
    reason: "",
  });
  const [transport, setTransport] = useState({ vehicleNo: "", transporter: "", ewayBillNo: "", driverName: "", driverPhone: "" });
  const [showPrices, setShowPrices] = useState(false);
  const [proposal, setProposal] = useState({ coverNote: "", siteDetails: "", roofType: "", shadowFreeArea: "" });
  // Quotation presentation (QuotePrintClassic).
  const [layout, setLayout] = useState<QuoteLayout>(() => defaultLayout(search.get("kind") === "solar" ? "package" : "product"));
  const [quoteCode, setQuoteCode] = useState("");
  const [afterTax, setAfterTax] = useState("0");
  const [custExtra, setCustExtra] = useState({ company: "", contactPerson: "" });
  const [preview, setPreview] = useState(false);
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());
  const toggleItem = (n: number) => setOpenItems((s) => { const x = new Set(s); if (x.has(n)) x.delete(n); else x.add(n); return x; });

  useEffect(() => {
    if (!type) return;
    (async () => {
      try {
        const [s, p, c, w] = await Promise.all([
          api<{ settings: CompanySettings }>("/settings"),
          api<{ products: Product[] }>("/products"),
          api<{ customers: Customer[] }>("/customers"),
          type === "delivery_challan" ? api<{ warehouses: Warehouse[] }>("/warehouses") : Promise.resolve({ warehouses: [] as Warehouse[] }),
        ]);
        setSettings(s.settings);
        setProducts(p.products);
        setWarehouses(w.warehouses);
        let list = c.customers;
        if (id) {
          const { doc } = await api<{ doc: SalesDoc }>(`/sales-docs/${id}`);
          if (doc.status !== "draft") return router.replace(docHref(doc));
          setKind(doc.kind);
          setCustomerRef(doc.customerRef ?? "");
          setItems(doc.items.map((i) => ({ ...i, product: productId(i.product) || undefined })));
          setSolarSpec(doc.solarSpec);
          setForm({
            date: dateInput(doc.date),
            validTill: dateInput(doc.validTill),
            dueDate: dateInput(doc.dueDate),
            discountPct: String(doc.discountPct ?? 0),
            notes: doc.notes ?? "",
            terms: doc.terms ?? "",
            warehouse: typeof doc.warehouse === "object" ? doc.warehouse?._id ?? "" : doc.warehouse ?? "",
            reason: doc.reason ?? "",
          });
          setTransport({ vehicleNo: "", transporter: "", ewayBillNo: "", driverName: "", driverPhone: "", ...doc.transport });
          setShowPrices(Boolean(doc.showPrices));
          setProposal({ coverNote: "", siteDetails: "", roofType: "", shadowFreeArea: "", ...doc.proposal });
          setLayout(doc.quoteLayout ?? defaultLayout(doc.kind === "solar" ? "package" : "product"));
          setQuoteCode(doc.quoteCode ?? "");
          setAfterTax(String(doc.afterTaxDiscount ?? 0));
          setCustExtra({ company: doc.customer?.company ?? "", contactPerson: doc.customer?.contactPerson ?? "" });
        } else {
          setForm((f) => ({ ...f, terms: s.settings.terms?.[type] ?? "", warehouse: w.warehouses[0]?._id ?? "" }));
          const leadId = search.get("lead");
          if (leadId) {
            const r = await api<{ customer: Customer }>(`/customers/from-lead/${leadId}`, { method: "POST" });
            if (!list.some((x) => x._id === r.customer._id)) list = [r.customer, ...list];
            setCustomerRef(r.customer._id);
          } else if (search.get("customer")) setCustomerRef(search.get("customer")!);
        }
        setCustomers(list);
        setLoaded(true);
      } catch (e) {
        setError((e as Error).message);
      }
    })();
  }, [type, id, search, router]);

  const customer = customers.find((c) => c._id === customerRef);
  const interState = Boolean(settings?.stateCode && customer?.stateCode && settings.stateCode !== customer.stateCode);
  const calc = useMemo(
    () => calcDoc({ items: items.map((i, n) => ({ ...i, qtyDisplayOnly: type === "quotation" && layout.pricingMode === "bundle" && n > 0 })), discountPct: Number(form.discountPct) || 0, interState, serviceGstRate: settings?.solar?.serviceGstRate ?? 0.18, afterTaxDiscount: type === "quotation" ? Number(afterTax) || 0 : 0 }),
    [items, form.discountPct, interState, settings, afterTax, type, layout.pricingMode]
  );

  if (!type) notFound();
  const meta = DOC_META[type];
  const isChallan = type === "delivery_challan";

  const setItem = (n: number, patch: Partial<DocItem>) => setItems((list) => list.map((it, i) => (i === n ? { ...it, ...patch } : it)));
  function pickProduct(n: number, pid: string) {
    const p = products.find((x) => x._id === pid);
    if (!p) return setItem(n, { product: undefined });
    setItem(n, {
      product: p._id,
      description: [p.name, p.brand, p.modelNo].filter(Boolean).join(" · "),
      hsn: p.hsn,
      unit: p.unit,
      rate: p.salePrice,
      gstRate: p.gstRate,
    });
  }

  async function save() {
    setSaving(true);
    const body = {
      ...(id ? {} : { type }),
      ...compact({ date: form.date, notes: form.notes, terms: form.terms, reason: form.reason }),
      validTill: form.validTill || null,
      dueDate: form.dueDate || null,
      discountPct: Number(form.discountPct) || 0,
      customerRef: customerRef || null,
      ...(!id && lead && { lead }),
      kind,
      items: items
        .filter((i) => i.description.trim())
        .map((i, n) => ({
          product: productId(i.product) || null,
          description: i.description,
          hsn: i.hsn || undefined,
          qty: Number(i.qty),
          unit: i.unit || undefined,
          rate: Number(i.rate),
          discountPct: Number(i.discountPct) || 0,
          gstRate: i.gstRate,
          composite: Boolean(i.composite),
          title: i.title || undefined,
          specLines: i.specLines?.filter((l) => l.trim()),
          warranty: i.warranty || undefined,
          mrp: i.mrp ? Number(i.mrp) : undefined,
          discountAmt: Number(i.discountAmt) || 0,
          optionGroup: i.optionGroup || "",
          // Bundle layout: the first row carries the set price, the rest only show their qty.
          qtyDisplayOnly: type === "quotation" && layout.pricingMode === "bundle" && n > 0,
          subLines: i.subLines?.filter((l) => l.text.trim()),
          highlight: i.highlight || undefined,
        })),
      ...(type === "quotation" && {
        quoteCode: quoteCode || undefined,
        quoteLayout: layout,
        afterTaxDiscount: Number(afterTax) || 0,
        ...(customer && {
          customer: compact({
            name: customer.name,
            company: custExtra.company,
            contactPerson: custExtra.contactPerson,
            phone: customer.phone,
            email: customer.email,
            gstin: customer.gstin,
            billingAddress: [customer.billingAddress, customer.city, customer.pincode].filter(Boolean).join(", "),
            shippingAddress: customer.shippingAddress,
            state: customer.state,
            stateCode: customer.stateCode,
          }),
        }),
      }),
      ...(kind === "solar" && { solarSpec: solarSpec ? compact(solarSpec as Record<string, unknown>) : undefined, proposal: compact(proposal) }),
      ...(isChallan && { warehouse: form.warehouse || null, transport: compact(transport), showPrices }),
    };
    try {
      const r = await api<{ doc: SalesDoc }>(id ? `/sales-docs/${id}` : "/sales-docs", { method: id ? "PATCH" : "POST", body });
      router.push(docHref(r.doc));
    } catch (e) {
      setError((e as Error).message);
      setSaving(false);
    }
  }

  if (error && !loaded) return <ErrorText error={error} />;
  if (!loaded || !settings) return <p className="text-sm text-muted">Loading…</p>;

  const f = (k: keyof typeof form, label: string, inputType = "text") => (
    <div><label className={labelCls}>{label}</label><input type={inputType} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={inputCls} /></div>
  );
  const cellIn = "w-full rounded border border-black/5 px-2 py-1 text-sm focus:border-brand-red focus:outline-none";

  return (
    <>
      <div className="mb-3"><Link href={`/admin/erp/sales/${meta.slug}`} className="text-sm text-brand-red">← {meta.plural}</Link></div>
      <PageHeader
        title={`${id ? "Edit" : "New"} ${kind === "solar" ? "Solar " : ""}${meta.label}`}
        subtitle={interState ? "Inter-state supply → IGST" : "Intra-state supply → CGST + SGST"}
      />

      {type === "quotation" && !id && (
        <div className="mb-4 inline-flex rounded-lg border border-black/10 bg-white p-1 text-sm">
          {(["solar", "product"] as const).map((k) => (
            <button key={k} type="button" onClick={() => { setKind(k); setLayout(defaultLayout(k === "solar" ? "package" : "product")); }} className={`rounded-lg px-4 py-1.5 font-semibold ${kind === k ? "bg-brand-red text-white" : "text-muted"}`}>
              {k === "solar" ? "Solar System" : "Products"}
            </button>
          ))}
        </div>
      )}

      {kind === "solar" && (
        <SolarWizard
          products={products}
          initial={solarSpec}
          defaultTariff={settings.solar?.defaultTariff}
          onGenerated={(r) => {
            setItems(r.items);
            setSolarSpec(r.solarSpec);
          }}
        />
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className={`${card} p-5 lg:col-span-2`}>
          <div className="grid gap-4 sm:grid-cols-3">
            {f("date", "Date", "date")}
            {(type === "quotation" || type === "proforma") && f("validTill", "Valid Till", "date")}
            {type === "invoice" && f("dueDate", "Due Date", "date")}
          </div>
        </div>
        <div className={`${card} p-5`}>
          <div className="mb-1 flex items-center justify-between">
            <label className={labelCls}>Customer</label>
            <button type="button" onClick={() => setNewCustomer(true)} className="text-xs font-semibold text-brand-red">+ New</button>
          </div>
          <select value={customerRef} onChange={(e) => setCustomerRef(e.target.value)} className={inputCls}>
            <option value="">— select customer —</option>
            {customers.map((c) => <option key={c._id} value={c._id}>{c.name}{c.phone ? ` · ${c.phone}` : ""}</option>)}
          </select>
          {customer && (
            <div className="mt-2 text-xs text-muted">
              {customer.billingAddress && <div>{customer.billingAddress}</div>}
              {customer.gstin && <div>GSTIN: {customer.gstin}</div>}
              <div>Place of supply: {customer.state ?? "— (set state on the customer)"}</div>
              {customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) && (
                <div className="mt-1 rounded bg-amber-100 px-2 py-1 font-semibold text-amber-800">⚠ Email “{customer.email}” doesn&apos;t look like an email address — fix it on the customer.</div>
              )}
              {gstinProblem(customer.gstin, customer.state, customer.billingAddress) && (
                <div className="mt-1 rounded bg-amber-100 px-2 py-1 font-semibold text-amber-800">⚠ {gstinProblem(customer.gstin, customer.state, customer.billingAddress)}</div>
              )}
            </div>
          )}
          {type === "quotation" && (
            <div className="mt-3 grid gap-2">
              <div><label className={labelCls}>Company (printed)</label><input value={custExtra.company} onChange={(e) => setCustExtra({ ...custExtra, company: e.target.value })} className={inputCls} /></div>
              <div><label className={labelCls}>Contact person (printed)</label><input value={custExtra.contactPerson} onChange={(e) => setCustExtra({ ...custExtra, contactPerson: e.target.value })} className={inputCls} /></div>
            </div>
          )}
        </div>
      </div>

      <div className={`${card} mt-6 overflow-x-auto`}>
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead>
            <tr className="border-b border-black/5 bg-surface text-xs font-medium uppercase tracking-[0.12em] text-muted">
              <th className="w-8 px-2 py-2">#</th>
              <th className="w-48 px-2 py-2">Product</th>
              <th className="px-2 py-2">Description</th>
              <th className="w-20 px-2 py-2">HSN</th>
              <th className="w-20 px-2 py-2">Qty</th>
              <th className="w-16 px-2 py-2">Unit</th>
              <th className="w-28 px-2 py-2">Rate</th>
              <th className="w-16 px-2 py-2">Disc%</th>
              <th className="w-24 px-2 py-2">GST</th>
              {kind === "solar" && <th className="w-14 px-2 py-2" title="Works contract: 70% goods / 30% service at 18%">70/30</th>}
              <th className="w-28 px-2 py-2 text-right">Amount</th>
              <th className="w-8" />
            </tr>
          </thead>
          <tbody>
            {items.map((it, n) => (
              <Fragment key={n}>
              <tr className="border-b border-black/5 align-top">
                <td className="px-2 py-2 text-muted/70">
                  {n + 1}
                  {type === "quotation" && <button type="button" onClick={() => toggleItem(n)} className="block text-[10px] font-semibold text-brand-red" title="Title, specs, warranty, flat discount, option group">{openItems.has(n) ? "▾" : "▸"} more</button>}
                </td>
                <td className="px-2 py-2">
                  <select value={productId(it.product)} onChange={(e) => pickProduct(n, e.target.value)} className={cellIn}>
                    <option value="">— custom —</option>
                    {products.map((p) => <option key={p._id} value={p._id}>{p.sku} · {p.name}</option>)}
                  </select>
                </td>
                <td className="px-2 py-2"><textarea rows={1} value={it.description} onChange={(e) => setItem(n, { description: e.target.value })} className={cellIn} /></td>
                <td className="px-2 py-2"><input value={it.hsn ?? ""} onChange={(e) => setItem(n, { hsn: e.target.value })} className={cellIn} /></td>
                <td className="px-2 py-2"><input type="number" step="any" value={it.qty} onChange={(e) => setItem(n, { qty: e.target.value as unknown as number })} className={cellIn} /></td>
                <td className="px-2 py-2"><input value={it.unit ?? ""} onChange={(e) => setItem(n, { unit: e.target.value })} className={cellIn} /></td>
                <td className="px-2 py-2"><input type="number" step="any" value={it.rate} onChange={(e) => setItem(n, { rate: e.target.value as unknown as number })} className={cellIn} /></td>
                <td className="px-2 py-2"><input type="number" step="any" value={it.discountPct} onChange={(e) => setItem(n, { discountPct: e.target.value as unknown as number })} className={cellIn} /></td>
                <td className="px-2 py-2">
                  <select value={it.gstRate} onChange={(e) => setItem(n, { gstRate: Number(e.target.value) })} className={cellIn}>
                    {[...new Set([...GST_RATES, it.gstRate])].map((r) => <option key={r} value={r}>{pct(r)}</option>)}
                  </select>
                </td>
                {kind === "solar" && <td className="px-2 py-2 text-center"><input type="checkbox" checked={Boolean(it.composite)} onChange={(e) => setItem(n, { composite: e.target.checked })} /></td>}
                <td className="px-2 py-2 text-right tabular-nums">{inr(calc.items[n]?.amount)}</td>
                <td className="px-2 py-2"><button type="button" onClick={() => setItems(items.filter((_, i) => i !== n))} className="text-lg leading-none text-muted/70 hover:text-red-600" aria-label="Remove line">×</button></td>
              </tr>
              {type === "quotation" && openItems.has(n) && (
                <tr className="border-b border-black/5 bg-surface/60">
                  <td />
                  <td colSpan={kind === "solar" ? 11 : 10} className="px-2 py-3">
                    <div className="grid gap-3 sm:grid-cols-4">
                      <div className="sm:col-span-2"><label className={labelCls}>Bold title</label><input value={it.title ?? ""} onChange={(e) => setItem(n, { title: e.target.value })} placeholder="Deye 5KW/48V Hybrid Solar Inverter" className={cellIn} /></div>
                      <div><label className={labelCls}>MRP ₹ (optional)</label><input type="number" step="any" value={it.mrp ?? ""} onChange={(e) => setItem(n, { mrp: e.target.value === "" ? undefined : Number(e.target.value) })} className={cellIn} /></div>
                      <div><label className={labelCls}>Warranty</label><input value={it.warranty ?? ""} onChange={(e) => setItem(n, { warranty: e.target.value })} placeholder="5 Years" className={cellIn} /></div>
                      <div className="grid grid-cols-2 gap-2">
                        <div><label className={labelCls}>Discount ₹/unit</label><input type="number" step="any" value={it.discountAmt ?? 0} onChange={(e) => setItem(n, { discountAmt: e.target.value as unknown as number })} className={cellIn} /></div>
                        <div>
                          <label className={labelCls}>Option</label>
                          <select value={it.optionGroup ?? ""} onChange={(e) => setItem(n, { optionGroup: e.target.value })} className={cellIn}>
                            <option value="">Common</option>
                            {["A", "B", "C", "D"].map((g) => <option key={g} value={g}>Option {g}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className={labelCls}>Amount highlight</label>
                          <select value={it.highlight ?? ""} onChange={(e) => setItem(n, { highlight: e.target.value as DocItem["highlight"] })} className={cellIn}>
                            {["", "yellow", "green", "grey"].map((h) => <option key={h} value={h}>{h || "none"}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>Spec lines (one per line)</label>
                        <textarea rows={4} value={(it.specLines ?? []).join("\n")} onChange={(e) => setItem(n, { specLines: e.target.value.split("\n") })} placeholder={"Single Phase • Dual MPPT\nMake: Deye\nWarranty: 5 Years"} className={cellIn} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>BOS sub-lines: Group | item | qty (one per line)</label>
                        <textarea
                          rows={4}
                          value={(it.subLines ?? []).map((l) => [l.group, l.text, l.qty].map((x) => x ?? "").join(" | ")).join("\n")}
                          onChange={(e) => setItem(n, { subLines: e.target.value.split("\n").map((row) => { const [group, text, qty] = row.split("|").map((x) => x.trim()); return { group, text: text ?? "", qty }; }) })}
                          placeholder={"Cable | 4sq mm Copper Solar DC Cable (Make: Polycab) | 60-Mtr.\nEarthing | 17mm 2mtr Copper Bonded Electrode | 3-Nos."}
                          className={`${cellIn} font-mono text-xs`}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              )}
              </Fragment>
            ))}
          </tbody>
        </table>
        <div className="p-3"><button type="button" onClick={() => setItems([...items, blankItem()])} className={btnSecondary}>+ Add Line</button></div>
      </div>

      {type === "quotation" && form.validTill && form.date && form.validTill < form.date && (
        <div className="mt-4 rounded-lg bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-800">⚠ Valid Till ({form.validTill}) is before the quotation date ({form.date}).</div>
      )}
      {type === "quotation" && (
        <PremiumSetupPanel
          layout={layout}
          onChange={setLayout}
          onAllComposite={(on) => setItems((list) => list.map((i) => ({ ...i, composite: on })))}
        />
      )}

      {type === "quotation" && settings && (
        <div className="mt-4">
          <button type="button" className={btnSecondary} onClick={() => setPreview((v) => !v)}>{preview ? "Hide preview" : "Show live preview"}</button>
          {preview && (
            <div className="mt-3 max-h-[85vh] overflow-auto rounded-xl bg-slate-200 p-4">
              {(() => {
                const P = layout.template === "premium" ? QuotePrintPremium : layout.template === "teal" ? QuotePrintTeal : QuotePrintClassic;
                return <P
                s={settings}
                d={{
                  ...calc,
                  _id: id ?? "new",
                  type: "quotation",
                  docNo: "ASE/PREVIEW",
                  date: form.date || new Date().toISOString(),
                  validTill: form.validTill || null,
                  customer: customer ? { ...customer, company: custExtra.company || undefined, contactPerson: custExtra.contactPerson || undefined } : {},
                  interState,
                  discountPct: Number(form.discountPct) || 0,
                  amountInWords: rupeesInWords(calc.total),
                  afterTaxDiscount: Number(afterTax) || 0,
                  quoteCode: quoteCode || undefined,
                  amountPaid: 0,
                  amountCredited: 0,
                  status: "draft",
                  kind,
                  quoteLayout: layout,
                  createdAt: new Date().toISOString(),
                } as SalesDoc}
              />;
              })()}
            </div>
          )}
        </div>
      )}

      {type === "quotation" && (
        <QuoteLayoutPanel
          layout={layout}
          onChange={setLayout}
          quoteCode={quoteCode}
          onQuoteCode={setQuoteCode}
          afterTaxDiscount={afterTax}
          onAfterTaxDiscount={setAfterTax}
          autoSubtitle={autoSubtitle({ items, quoteLayout: layout })}
          hasOptions={items.some((i) => i.optionGroup)}
          items={items}
        />
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className={`${card} space-y-4 p-5 lg:col-span-2`}>
          {isChallan && (
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className={labelCls}>Dispatch from Warehouse</label>
                <select value={form.warehouse} onChange={(e) => setForm({ ...form, warehouse: e.target.value })} className={inputCls}>
                  <option value="">— don&apos;t post stock —</option>
                  {warehouses.map((w) => <option key={w._id} value={w._id}>{w.name}</option>)}
                </select>
              </div>
              {(Object.keys(transport) as (keyof typeof transport)[]).map((k) => (
                <div key={k}>
                  <label className={labelCls}>{{ vehicleNo: "Vehicle No", transporter: "Transporter", ewayBillNo: "E-way Bill No", driverName: "Driver Name", driverPhone: "Driver Phone" }[k]}</label>
                  <input value={transport[k]} onChange={(e) => setTransport({ ...transport, [k]: e.target.value })} className={inputCls} />
                </div>
              ))}
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showPrices} onChange={(e) => setShowPrices(e.target.checked)} /> Show prices on challan</label>
            </div>
          )}
          {type === "credit_note" && (
            <div><label className={labelCls}>Reason</label><input value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className={inputCls} /></div>
          )}
          {kind === "solar" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><label className={labelCls}>Proposal Cover Note</label><textarea rows={2} value={proposal.coverNote} onChange={(e) => setProposal({ ...proposal, coverNote: e.target.value })} className={inputCls} placeholder="Dear Sir/Madam, thank you for considering solar…" /></div>
              <div><label className={labelCls}>Roof Type</label><input value={proposal.roofType} onChange={(e) => setProposal({ ...proposal, roofType: e.target.value })} className={inputCls} /></div>
              <div><label className={labelCls}>Shadow-free Area</label><input value={proposal.shadowFreeArea} onChange={(e) => setProposal({ ...proposal, shadowFreeArea: e.target.value })} className={inputCls} placeholder="e.g. 400 sq ft" /></div>
              <div className="sm:col-span-2"><label className={labelCls}>Site Details</label><textarea rows={2} value={proposal.siteDetails} onChange={(e) => setProposal({ ...proposal, siteDetails: e.target.value })} className={inputCls} /></div>
            </div>
          )}
          <div><label className={labelCls}>Notes</label><textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={inputCls} /></div>
          <div><label className={labelCls}>Terms & Conditions</label><textarea rows={4} value={form.terms} onChange={(e) => setForm({ ...form, terms: e.target.value })} className={inputCls} /></div>
        </div>

        <div className={`${card} space-y-1 p-5 text-sm`}>
          <div className="mb-2 flex items-center justify-between gap-2">
            <label className={labelCls}>Overall Discount %</label>
            <input type="number" step="any" value={form.discountPct} onChange={(e) => setForm({ ...form, discountPct: e.target.value })} className={`${inputCls} w-24`} />
          </div>
          <Row label="Gross" value={calc.subtotal} />
          <Row label="Taxable value" value={calc.taxableTotal} />
          {interState ? <Row label="IGST" value={calc.igst} /> : (<><Row label="CGST" value={calc.cgst} /><Row label="SGST" value={calc.sgst} /></>)}
          {calc.roundOff !== 0 && <Row label="Round off" value={calc.roundOff} />}
          {type === "quotation" && Number(afterTax) > 0 && <Row label="Discount after GST" value={-Number(afterTax)} />}
          <div className="flex justify-between border-t border-black/5 pt-2 text-base font-bold"><span>Total</span><span className="tabular-nums">{inr(calc.total)}</span></div>
          {calc.optionTotals.map((o) => <Row key={o.group} label={`Option ${o.group} total`} value={o.total} />)}
          {kind === "solar" && solarSpec?.subsidy ? (
            <>
              <Row label="PM Surya Ghar subsidy" value={-solarSpec.subsidy} />
              <div className="flex justify-between font-semibold text-emerald-700"><span>Net cost after subsidy</span><span className="tabular-nums">{inr(calc.total - solarSpec.subsidy)}</span></div>
            </>
          ) : null}
          {kind === "solar" && solarSpec?.annualSavings ? (
            <p className="pt-2 text-xs text-muted">
              ~{solarSpec.annualUnits?.toLocaleString("en-IN")} units/yr · saves ~{inr(solarSpec.annualSavings)}/yr · payback ~
              {Math.round(((calc.total - (solarSpec.subsidy ?? 0)) / solarSpec.annualSavings) * 10) / 10} yrs
            </p>
          ) : null}
          <div className="pt-3"><ErrorText error={error} /></div>
          <button type="button" onClick={save} disabled={saving || !customerRef || !items.some((i) => i.description.trim())} className={`${btnPrimary} mt-2 w-full`}>
            {saving ? "Saving…" : id ? "Save Changes" : `Create ${meta.label}`}
          </button>
          {!customerRef && <p className="text-xs text-muted/70">Select a customer to save.</p>}
        </div>
      </div>

      {newCustomer && (
        <CustomerForm
          customer={null}
          onClose={() => setNewCustomer(false)}
          onSaved={(c) => {
            setCustomers([c, ...customers]);
            setCustomerRef(c._id);
            setNewCustomer(false);
          }}
        />
      )}
    </>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted">{label}</span>
      <span className="tabular-nums">{value < 0 ? `−${inr(-value)}` : inr(value)}</span>
    </div>
  );
}
